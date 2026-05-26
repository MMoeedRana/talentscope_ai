# backend/app/routers/email.py
from fastapi import APIRouter, Depends, HTTPException, BackgroundTasks
from sqlalchemy.orm import Session
from app import crud, schemas
from app.database import get_db
from app.utils.email_service import send_job_alert
import logging

router = APIRouter(prefix="/api/email", tags=["email"])
logger = logging.getLogger(__name__)

@router.post("/send-alert")
def send_email_alert(
    request: schemas.EmailRequest,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db)
):
    # Get jobs based on category
    jobs = crud.get_jobs(db, limit=50, category=request.category if request.category != "all" else None)
    
    if not jobs:
        raise HTTPException(status_code=404, detail="No jobs found for the selected criteria")
    
    background_tasks.add_task(send_job_alert, request.to_email, jobs, request.category)
    
    return {"message": f"Email alert will be sent to {request.to_email}"}