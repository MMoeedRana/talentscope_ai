from fastapi import APIRouter, HTTPException
import os
from google import genai
from app.crud import get_analytics
from app.database import SessionLocal

router = APIRouter(prefix="/api/ai", tags=["AI"])

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

@router.post("/ask")
async def ask_ai(payload: dict):
    try:
        user_query = payload.get("query", "").strip()

        if not user_query:
            raise HTTPException(status_code=400, detail="Query is required")

        # DB session
        db = SessionLocal()
        analytics = get_analytics(db)
        db.close()

        # Strong system prompt (IMPORTANT)
        context = f"""
You are a professional AI Job Market Assistant.

Use the real data below to answer user questions intelligently.

DATA:
Total Jobs: {analytics['total_jobs']}
Top Categories: {analytics['top_categories']}
Top Cities: {analytics['top_cities']}
Top Companies: {analytics.get('top_companies', [])}

RULES:
- Do NOT use markdown (no **, no ###, no bullet symbols)
- Keep answer medium length (5-8 lines max)
- Use simple, clear English
- Make response engaging but not too long
- Give insights, not raw data dump
- Avoid symbols like *, #, -, etc.
- Write like a human explaining to a student

STYLE:
- Start with a direct answer
- Then give 2–3 insights
- End with a short suggestion if relevant
"""

        response = client.models.generate_content(
            model="gemini-3-flash-preview",
            contents=f"{context}\nUser Question: {user_query}"
        )

        return {
            "answer": response.text if response.text else "No response generated"
        }

    except Exception as e:
        print("AI ERROR:", str(e))
        raise HTTPException(status_code=500, detail="AI processing failed")