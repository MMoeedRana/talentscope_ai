# backend/app/schemas.py
from pydantic import BaseModel
from datetime import datetime
from typing import Optional, List

class JobBase(BaseModel):
    title: str
    company: Optional[str] = None
    location: Optional[str] = None
    city: Optional[str] = None
    salary: Optional[str] = None
    salary_min: Optional[float] = None
    salary_max: Optional[float] = None
    source: str
    category: str
    description: Optional[str] = None
    url: Optional[str] = None

class JobCreate(JobBase):
    pass

class JobResponse(JobBase):
    id: int
    scraped_at: datetime
    
    class Config:
        from_attributes = True

class AnalyticsResponse(BaseModel):
    total_jobs: int
    avg_salary: float
    top_categories: List[dict]
    top_cities: List[dict]
    top_companies: List[dict]
    company_trends: List[dict]
    source_distribution: List[dict]
    salary_trends: List[dict]
    source_comparison: List[dict]
    city_trends: List[dict]

class PaginatedResponse(BaseModel):
    total: int
    page: int
    per_page: int
    jobs: List[JobResponse]