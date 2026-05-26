# backend/app/routers/analytics.py
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app import crud, schemas
from app.database import get_db

router = APIRouter(prefix="/api/analytics", tags=["analytics"])

@router.get("/dashboard", response_model=schemas.AnalyticsResponse)
def get_dashboard_analytics(db: Session = Depends(get_db)):
    return crud.get_analytics(db)