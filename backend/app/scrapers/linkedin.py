# backend/app/scrapers/linkedin.py
from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import time

def scrape_linkedin(job_title, location="Pakistan"):
    options = Options()
    options.add_argument("--headless=new")
    options.add_argument("--no-sandbox")
    options.add_argument("--disable-dev-shm-usage")
    options.add_argument("--disable-blink-features=AutomationControlled")
    options.add_argument("user-agent=Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36")
    
    driver = webdriver.Chrome(options=options)
    url = f"https://www.linkedin.com/jobs/search?keywords={job_title.replace(' ', '%20')}&location={location}"
    
    jobs = []
    try:
        driver.get(url)
        wait = WebDriverWait(driver, 15)
        
        # Wait for job cards
        wait.until(EC.presence_of_element_located((By.CSS_SELECTOR, ".job-card-container, ul.jobs-search__results-list li, div[data-job-id]")))
        time.sleep(4)
        
        # Scroll to load more jobs
        for _ in range(3):
            driver.execute_script("window.scrollTo(0, document.body.scrollHeight);")
            time.sleep(2)
        
        # Multiple selector strategies
        cards = driver.find_elements(By.CSS_SELECTOR, 
            ".job-card-container, "
            "ul.jobs-search__results-list > li, "
            "div[data-job-id], "
            ".base-card, "
            ".job-card-list__title"
        )
        
        for card in cards[:20]:
            try:
                # TITLE
                title = ""
                try:
                    title_elem = card.find_element(By.CSS_SELECTOR, 
                        "h3.base-search-card__title, "
                        ".job-card-list__title, "
                        "a.job-card-container__link, "
                        ".base-card__full-link"
                    )
                    title = title_elem.text.strip()
                except:
                    continue
                
                if not title:
                    continue
                
                # COMPANY
                company = ""
                try:
                    company_elem = card.find_element(By.CSS_SELECTOR, 
                        "h4.base-search-card__subtitle, "
                        ".job-card-container__company-name, "
                        ".job-card-list__company-name"
                    )
                    company = company_elem.text.strip()
                except:
                    company = "N/A"
                
                # LOCATION
                location_text = ""
                try:
                    loc_elem = card.find_element(By.CSS_SELECTOR, 
                        "span.job-search-card__location, "
                        ".job-card-container__metadata-item, "
                        ".job-card-list__location"
                    )
                    location_text = loc_elem.text.strip()
                except:
                    location_text = location
                
                city = location_text.split(',')[0].strip() if location_text else "Unknown"
                
                jobs.append({
                    "title": title,
                    "company": company,
                    "location": location_text,
                    "city": city,
                    "salary": "N/A",
                    "salary_min": None,
                    "salary_max": None,
                    "source": "LinkedIn",
                    "category": job_title,
                    "description": "",
                    "url": ""
                })
                print(f"  LinkedIn: Found {title} at {company}")
                
            except Exception as e:
                continue
        
        driver.quit()
        print(f"LinkedIn total for {job_title}: {len(jobs)} jobs")
        return jobs
        
    except Exception as e:
        print(f"LinkedIn Error: {e}")
        driver.quit()
        return jobs