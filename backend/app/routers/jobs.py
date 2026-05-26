# backend/app/routers/jobs.py
from fastapi import APIRouter, Depends, Query, HTTPException, Body
from sqlalchemy.orm import Session
from typing import Optional, List
from app import crud, schemas
from app.database import get_db
from app.scrapers import scrape_indeed, scrape_linkedin, scrape_rozee
from app.models import Job
import logging

router = APIRouter(prefix="/api/jobs", tags=["jobs"])
logger = logging.getLogger(__name__)

JOB_CATEGORIES = [
    "Python Developer", "Java Developer", "C++ Developer", "Dotnet Developer",
    "ReactJS Developer", "NextJS Developer", "PHP Developer", "Full Stack Developer",
    "Frontend Developer", "Backend Developer"
]

# ADD THIS AT TOP (global state)
SCRAPE_STATUS = {
    "running": False,
    "category": None,
    "total_found": 0,
    "saved": 0
}

# --- 1. GET JOBS (Frontend & Pagination Fix) ---
@router.get("/", response_model=schemas.PaginatedResponse)
def get_jobs(
    page: int = Query(1, ge=1),
    per_page: int = Query(20, ge=1),
    category: Optional[str] = None,
    city: Optional[str] = None,
    source: Optional[str] = None,
    search: Optional[str] = None,
    db: Session = Depends(get_db)
):
    try:
        skip = (page - 1) * per_page
        
        total, jobs = crud.get_jobs(
            db, skip=skip, limit=per_page, 
            category=category, city=city, 
            source=source, search=search
        )
        
        return {
            "total": total,
            "page": page,
            "per_page": per_page,
            "jobs": jobs
        }
    except Exception as e:
        logger.error(f"Error in get_jobs: {str(e)}")
        # Fallback agar database mein sorting ya column ka issue ho
        raise HTTPException(status_code=500, detail=f"Database Fetch Error: {str(e)}")

# --- 2. SCRAPE JOBS (n8n & Body/Query Compatibility Fix) ---
@router.post("/scrape")
def scrape_jobs(
    categories: Optional[List[str]] = Query(None),
    body_data: Optional[dict] = Body(None), 
    db: Session = Depends(get_db)
):
    try:
        global SCRAPE_STATUS

        # ✅ START STATUS
        SCRAPE_STATUS["running"] = True
        SCRAPE_STATUS["total_found"] = 0
        SCRAPE_STATUS["saved"] = 0

        target_categories = categories
        if not target_categories and body_data:
            target_categories = body_data.get("categories") or [body_data.get("category")]

        categories_to_scrape = target_categories if target_categories and target_categories != [None] else JOB_CATEGORIES
        categories_to_scrape = [cat for cat in categories_to_scrape if cat and str(cat).strip()]

        SCRAPE_STATUS["category"] = categories_to_scrape

        all_jobs = []

        for category in categories_to_scrape:
            logger.info(f"Scraping: {category}")
            try:
                all_jobs.extend(scrape_indeed(category))
                all_jobs.extend(scrape_linkedin(category))
                all_jobs.extend(scrape_rozee(category))
            except Exception as e:
                logger.error(f"Scraper Error for {category}: {e}")

        if all_jobs:
            saved = crud.create_jobs_bulk(db, all_jobs)

            # ✅ UPDATE STATUS
            SCRAPE_STATUS["total_found"] = len(all_jobs)
            SCRAPE_STATUS["saved"] = saved
            SCRAPE_STATUS["running"] = False

            return {
                "status": "success",
                "message": f"Scraped {len(all_jobs)} jobs",
                "total_found": len(all_jobs),
                "saved_to_db": saved
            }

        SCRAPE_STATUS["running"] = False

        return {"status": "empty"}

    except Exception as e:
        SCRAPE_STATUS["running"] = False
        logger.error(f"Scrape route crashed: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))
    
@router.get("/scrape-status")
def get_scrape_status():
    return SCRAPE_STATUS

# --- 3. HELPER ROUTES ---
@router.get("/categories")
def get_categories():
    return JOB_CATEGORIES

@router.get("/sources")
def get_sources():
    return ["Indeed", "LinkedIn", "Rozee"]

@router.get("/cities")
def get_cities(db: Session = Depends(get_db)):
    try:
        cities = db.query(Job.city).filter(Job.city.isnot(None)).distinct().all()
        return [c[0] for c in cities if c[0]]
    except Exception as e:
        logger.error(f"Error fetching cities: {e}")
        return []

@router.delete("/{job_id}")
def delete_job(job_id: int, db: Session = Depends(get_db)):
    """
    Ek single job ko uski ID ke zariye delete karne ke liye endpoint
    """
    try:
        # Pehle check karein ke job exist karti hai ya nahi
        job = db.query(Job).filter(Job.id == job_id).first()
        if not job:
            raise HTTPException(status_code=404, detail=f"Job with ID {job_id} not found")
        
        # Database se remove karein
        db.delete(job)
        db.commit()
        
        logger.info(f"Job ID {job_id} successfully deleted.")
        return {"status": "success", "message": f"Job {job_id} deleted successfully"}
        
    except HTTPException as he:
        raise he
    except Exception as e:
        db.rollback()
        logger.error(f"Error deleting job {job_id}: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Internal Server Error: {str(e)}")