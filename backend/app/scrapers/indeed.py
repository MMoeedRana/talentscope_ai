# backend/app/scrapers/indeed.py
from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import time
import re

def extract_salary(text):
    if not text or text == "N/A":
        return None, None
    numbers = re.findall(r'[\d,]+', text)
    if numbers:
        clean_nums = [int(n.replace(',', '')) for n in numbers]
        return min(clean_nums), max(clean_nums)
    return None, None

def scrape_indeed(job_title, location="Pakistan"):
    options = Options()
    options.add_argument("--headless=new")
    options.add_argument("--no-sandbox")
    options.add_argument("--disable-dev-shm-usage")
    options.add_argument("--disable-blink-features=AutomationControlled")
    options.add_argument("user-agent=Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36")
    
    driver = webdriver.Chrome(options=options)
    url = f"https://pk.indeed.com/jobs?q={job_title.replace(' ', '+')}&l={location}"
    
    jobs = []
    try:
        driver.get(url)
        wait = WebDriverWait(driver, 15)
        
        # Wait for job cards
        wait.until(EC.presence_of_element_located((By.CSS_SELECTOR, "div.job_seen_beacon, div[class*='job'], div.css-1afmp40")))
        time.sleep(3)
        
        # Multiple selector strategies
        cards = driver.find_elements(By.CSS_SELECTOR, "div.job_seen_beacon, div[data-testid='job-card'], div.css-1afmp40")
        
        if not cards:
            cards = driver.find_elements(By.CSS_SELECTOR, "div[class*='jobCard']")
        
        for card in cards[:20]:
            try:
                # TITLE: h2.jobTitle span[id^="jobTitle-"] (from your screenshot)
                title = ""
                try:
                    title_elem = card.find_element(By.CSS_SELECTOR, "h2.jobTitle span[id^='jobTitle-'], h2.jobTitle a span, a.jcs-JobTitle span")
                    title = title_elem.text.strip()
                except:
                    try:
                        title_elem = card.find_element(By.CSS_SELECTOR, "h2 a span")
                        title = title_elem.text.strip()
                    except:
                        continue
                
                if not title:
                    continue
                
                # COMPANY
                company = ""
                try:
                    company_elem = card.find_element(By.CSS_SELECTOR, "span[data-testid='company-name'], span.companyName, div.companyInfo span")
                    company = company_elem.text.strip()
                except:
                    company = "N/A"
                
                # LOCATION
                location_text = ""
                try:
                    loc_elem = card.find_element(By.CSS_SELECTOR, "div[data-testid='text-location'], div.companyLocation, span.location")
                    location_text = loc_elem.text.strip()
                except:
                    location_text = location
                
                city = location_text.split(',')[0].strip() if location_text else "Unknown"
                
                # SALARY
                salary_text = "N/A"
                try:
                    salary_elem = card.find_element(By.CSS_SELECTOR, "div.salary-snippet-container, div.salary-snippet, span.salary")
                    salary_text = salary_elem.text.strip()
                except:
                    pass
                
                salary_min, salary_max = extract_salary(salary_text)
                
                jobs.append({
                    "title": title,
                    "company": company,
                    "location": location_text,
                    "city": city,
                    "salary": salary_text,
                    "salary_min": salary_min,
                    "salary_max": salary_max,
                    "source": "Indeed",
                    "category": job_title,
                    "description": "",
                    "url": ""
                })
                print(f"  Indeed: Found {title} at {company}")
                
            except Exception as e:
                continue
        
        driver.quit()
        print(f"Indeed total for {job_title}: {len(jobs)} jobs")
        return jobs
        
    except Exception as e:
        print(f"Indeed Error: {e}")
        driver.quit()
        return jobs