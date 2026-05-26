# backend/app/crud.py
from sqlalchemy.orm import Session
from sqlalchemy import func, desc, and_
from app import models, schemas
from datetime import datetime, timedelta
import logging

logger = logging.getLogger(__name__)

def create_job(db: Session, job: schemas.JobCreate):
    db_job = models.Job(**job.model_dump())
    db.add(db_job)
    return db_job

def create_jobs_bulk(db: Session, jobs: list):
    db_jobs = [models.Job(**job) for job in jobs]
    db.bulk_save_objects(db_jobs)
    db.commit()
    return len(db_jobs)

def get_jobs(db: Session, skip: int = 0, limit: int = 100, 
             category: str = None, city: str = None, source: str = None,
             search: str = None):
    query = db.query(models.Job)
    
    if category:
        query = query.filter(models.Job.category == category)
    if city:
        query = query.filter(models.Job.city == city)
    if source:
        query = query.filter(models.Job.source == source)
    if search:
        query = query.filter(
            models.Job.title.ilike(f"%{search}%") | 
            models.Job.company.ilike(f"%{search}%")
        )
    
    total = query.count()
    jobs = query.order_by(desc(models.Job.scraped_at)).offset(skip).limit(limit).all()
    
    return total, jobs

def get_analytics(db: Session):
    total_jobs = db.query(func.count(models.Job.id)).scalar()
    
    # Top categories
    top_categories = db.query(
        models.Job.category, 
        func.count(models.Job.id).label('count')
    ).group_by(models.Job.category).order_by(desc('count')).limit(10).all()
    
    # Top cities
    top_cities = db.query(
        models.Job.city, 
        func.count(models.Job.id).label('count')
    ).filter(models.Job.city.isnot(None)).group_by(models.Job.city).order_by(desc('count')).limit(10).all()

    # 🔥 NEW: TOP COMPANIES (CORE FEATURE)
    top_companies = db.query(
        models.Job.company,
        func.count(models.Job.id).label('count')
    ).filter(models.Job.company.isnot(None)) \
     .group_by(models.Job.company) \
     .order_by(desc('count')) \
     .limit(10).all()

    # 🔥 NEW: COMPANY HIRING TREND (last 7 days)
    last_week = datetime.utcnow() - timedelta(days=7)

    company_trends = db.query(
        models.Job.company,
        func.count(models.Job.id).label('count')
    ).filter(
        models.Job.scraped_at >= last_week,
        models.Job.company.isnot(None)
    ).group_by(models.Job.company) \
     .order_by(desc('count')) \
     .limit(10).all()
    
    # Source distribution
    source_dist = db.query(
        models.Job.source, 
        func.count(models.Job.id).label('count')
    ).group_by(models.Job.source).all()
    
    # Average salary by category
    salary_trends = db.query(
        models.Job.category,
        func.avg(models.Job.salary_min).label('avg_salary')
    ).filter(models.Job.salary_min.isnot(None)).group_by(models.Job.category).limit(10).all()
    
    # Source comparison (which source gives most jobs per category)
    source_comparison = db.query(
        models.Job.source,
        models.Job.category,
        func.count(models.Job.id).label('count')
    ).group_by(models.Job.source, models.Job.category).all()
    
    # City trends
    city_trends = db.query(
        models.Job.city,
        func.count(models.Job.id).label('count'),
        func.avg(models.Job.salary_min).label('avg_salary')
    ).filter(models.Job.city.isnot(None)).group_by(models.Job.city).order_by(desc('count')).limit(10).all()
    
    avg_salary = db.query(func.avg(models.Job.salary_min)).filter(
        models.Job.salary_min.isnot(None)
    ).scalar() or 0
    
    return {
        "total_jobs": total_jobs,
        "avg_salary": float(avg_salary),
        "top_categories": [{"name": c[0], "count": c[1]} for c in top_categories],
        "top_cities": [{"name": c[0], "count": c[1]} for c in top_cities],
        "top_companies": [{"name": c[0], "count": c[1]} for c in top_companies],
        "company_trends": [{"name": c[0], "count": c[1]} for c in company_trends],
        "source_distribution": [{"source": s[0], "count": s[1]} for s in source_dist],
        "salary_trends": [{"category": s[0], "avg_salary": float(s[1])} for s in salary_trends if s[1]],
        "source_comparison": [{"source": s[0], "category": s[1], "count": s[2]} for s in source_comparison],
        "city_trends": [{"city": c[0], "count": c[1], "avg_salary": float(c[2]) if c[2] else 0} for c in city_trends]
    }