# backend/app/models.py
from sqlalchemy import Column, Integer, String, Float, DateTime, Text, Index, Boolean
from sqlalchemy.sql import func
from app.database import Base

class Job(Base):
    __tablename__ = "jobs"
    
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(500), nullable=False)
    company = Column(String(300))
    location = Column(String(200))
    city = Column(String(100))
    salary = Column(String(200))
    salary_min = Column(Float)
    salary_max = Column(Float)
    source = Column(String(50))
    category = Column(String(100))
    description = Column(Text)
    url = Column(String(500))
    scraped_at = Column(DateTime(timezone=True), server_default=func.now())
    
    __table_args__ = (
        Index('idx_category_source', 'category', 'source'),
        Index('idx_scraped_at', 'scraped_at'),
        Index('idx_city', 'city'),
    )

class ScrapeLog(Base):
    __tablename__ = "scrape_logs"
    
    id = Column(Integer, primary_key=True, index=True)
    source = Column(String(50))
    category = Column(String(100))
    jobs_found = Column(Integer)
    status = Column(String(20))
    error_message = Column(Text)
    started_at = Column(DateTime(timezone=True), server_default=func.now())
    completed_at = Column(DateTime(timezone=True))