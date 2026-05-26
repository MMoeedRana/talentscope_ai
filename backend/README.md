# ⚡ TalentScope AI — Core Engine & Data Pipeline

The high-concurrency analytical backend infrastructure for **TalentScope AI**. It handles automated extraction sequences, multi-node data normalization routines, and manages structural relational indexes for job intelligence indicators.

## 🛠️ Core Engineering Stack

- **Gateway Framework:** FastAPI (Asynchronous, high-performance Python API gateway)
- **Orchestration Matrix:** n8n Workflow Automation (Cron-scheduled recurring pipeline tasks)
- **Relational Storage:** PostgreSQL Database Engine
- **Data Engineering Toolkit:** Pandas & NumPy (Data cleansing, geographic parsing, schema formatting)
- **Statistical Rendering:** Matplotlib & Seaborn (Backend telemetry generation charts)
- **Generative AI Integration:** Gemini API (Context-aware Large Language Model engine)

## 💎 Endpoint Portals Implemented

- `GET  /api/jobs/categories` : Synchronizes active system-wide filtering classifications.
- `POST /api/jobs/scrape`     : Triggers an isolated scraping pipeline sequence target.
- `GET  /api/jobs/scrape-status`: Live polling engine tracking runtime analytics and document counters.
- `POST /api/chat/query`       : Powers the conversational AI helper utilizing the localized database matrix.

## 🏁 Setting Up the Core Cluster

1. **Instantiate Your Python Environment:**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows use: venv\Scripts\activate

2. **Install Engineering Packages:**
   pip install -r requirements.txt

3. **Configure the Proxy Credentials:**
   DATABASE_URL=postgresql://user:password@localhost:5432/talentscope_db
   GEMINI_API_KEY=your_secured_gemini_token_here
   NGROK_URL=  your_local_ngrok_url

4. **n8n Workflow Automation Setup (Cloud / Local):**
   Our data extraction pipeline and scheduled cron-jobs are fully orchestrated using n8n. To successfully bind the automated workflow with the FastAPI engine, configure the following components within your n8n instance:

*  **Active Webhook Trigger Node:** Create a new workflow inside your n8n workspace to handle external pipeline events.
*  **Webhook URL Configuration:** Add a Webhook node configured to the `POST` method. Structure your production webhook endpoint using the following mapping pattern:
  `https://your-n8n-domain.actions/webhook/trigger-scraper`
*  **Proxy Response Routing:** Synchronize your target workflow parameters to route payload data back to your local environment variables (`NGROK_URL/api/jobs/scrape`). This ensures cloud-triggered automation processes can securely bridge and execute tasks on your local development server in real time.

5. **Fire Up the FastAPI Cluster Node:**
   python run.py