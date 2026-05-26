# backend/app/utils/email_service.py
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import os
from dotenv import load_dotenv
import logging

load_dotenv()

logger = logging.getLogger(__name__)

SMTP_HOST = os.getenv("EMAIL_HOST", "smtp.gmail.com")
SMTP_PORT = int(os.getenv("EMAIL_PORT", 587))
SMTP_USER = os.getenv("EMAIL_USER")
SMTP_PASSWORD = os.getenv("EMAIL_PASSWORD")
FROM_EMAIL = os.getenv("EMAIL_FROM", SMTP_USER)

def generate_html_content(jobs, category):
    jobs_html = ""
    for job in jobs[:20]:
        jobs_html += f"""
        <div style="border:1px solid #ddd; padding:15px; margin-bottom:15px; border-radius:8px;">
            <h3 style="margin:0 0 10px 0; color:#2563eb;">{job.title}</h3>
            <p style="margin:5px 0;"><strong>🏢 Company:</strong> {job.company or 'N/A'}</p>
            <p style="margin:5px 0;"><strong>📍 Location:</strong> {job.location or 'N/A'}</p>
            <p style="margin:5px 0;"><strong>💰 Salary:</strong> {job.salary or 'Not specified'}</p>
            <p style="margin:5px 0;"><strong>📅 Posted:</strong> {job.scraped_at.strftime('%Y-%m-%d')}</p>
        </div>
        """
    
    return f"""
    <!DOCTYPE html>
    <html>
    <head>
        <style>
            body {{ font-family: Arial, sans-serif; line-height: 1.6; color: #333; }}
            .container {{ max-width: 600px; margin: 0 auto; padding: 20px; }}
            .header {{ background: linear-gradient(135deg, #2563eb, #1e40af); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }}
            .content {{ padding: 20px; background: #f8fafc; }}
            .footer {{ text-align: center; padding: 20px; font-size: 12px; color: #666; }}
            .badge {{ display: inline-block; background: #22c55e; color: white; padding: 5px 10px; border-radius: 20px; font-size: 12px; }}
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>🎯 Job Market Alert</h1>
                <p>New jobs in <span class="badge">{category or 'All Categories'}</span></p>
            </div>
            <div class="content">
                <p>Hello! Here are the latest job opportunities from Pakistan's job market:</p>
                {jobs_html}
                <p style="margin-top: 20px;">
                    <a href="http://localhost:3000/dashboard" style="background:#2563eb; color:white; padding:10px 20px; text-decoration:none; border-radius:5px;">
                        View More Jobs →
                    </a>
                </p>
            </div>
            <div class="footer">
                <p>You're receiving this email because you subscribed to job alerts.</p>
                <p>© 2024 Job Market Intelligence Platform</p>
            </div>
        </div>
    </body>
    </html>
    """

def send_job_alert(to_email, jobs, category=None):
    try:
        subject = f"🎯 Job Alert: {len(jobs)} new jobs found"
        if category and category != "all":
            subject = f"🎯 Job Alert: {len(jobs)} new {category} jobs"
        
        html_content = generate_html_content(jobs, category)
        
        msg = MIMEMultipart()
        msg['From'] = FROM_EMAIL
        msg['To'] = to_email
        msg['Subject'] = subject
        msg.attach(MIMEText(html_content, 'html'))
        
        with smtplib.SMTP(SMTP_HOST, SMTP_PORT) as server:
            server.starttls()
            server.login(SMTP_USER, SMTP_PASSWORD)
            server.send_message(msg)
        
        logger.info(f"Email sent successfully to {to_email}")
        return True
        
    except Exception as e:
        logger.error(f"Failed to send email: {e}")
        return False