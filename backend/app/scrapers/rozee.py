# backend/app/scrapers/indeed.py
from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import re
import time

def extract_salary_rozee(text):
    if not text or text == "N/A":
        return None, None
    numbers = re.findall(r'[\d,]+', text)
    if numbers:
        clean_nums = [int(n.replace(',', '')) for n in numbers]
        return min(clean_nums), max(clean_nums)
    return None, None

def scrape_rozee(job_title):
    options = Options()
    options.add_argument("--headless=new")
    options.add_argument("--no-sandbox")
    options.add_argument("--disable-dev-shm-usage")
    options.add_argument("--disable-blink-features=AutomationControlled")
    options.add_argument("user-agent=Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36")
    
    driver = webdriver.Chrome(options=options)
    url = f"https://www.rozee.pk/job/jsearch/q/{job_title.replace(' ', '+')}"
    
    jobs = []
    try:
        driver.get(url)
        wait = WebDriverWait(driver, 20)
        
        # Wait for job cards - using class from your screenshot
        wait.until(EC.presence_of_element_located((By.CSS_SELECTOR, "div.job.float-left, div.jobt")))
        time.sleep(3)
        
        # Multiple selector options for robustness
        cards = driver.find_elements(By.CSS_SELECTOR, "div.job.float-left, div.jobt")
        
        if not cards:
            cards = driver.find_elements(By.CSS_SELECTOR, "div[class*='job']")
        
        for card in cards[:20]:
            try:
                # TITLE: h3.s-18 or h3 a bdi (from your screenshot)
                title = ""
                try:
                    title_elem = card.find_element(By.CSS_SELECTOR, "h3.s-18 bdi, h3 a bdi, h3.s-18 a bdi")
                    title = title_elem.text.strip()
                except:
                    try:
                        title_elem = card.find_element(By.TAG_NAME, "h3")
                        title = title_elem.text.strip()
                    except:
                        continue
                
                if not title:
                    continue
                
                # COMPANY: .cname or div.name (from your screenshot)
                company = ""
                try:
                    company_elem = card.find_element(By.CSS_SELECTOR, "div.cname bdi, div.cname, div.name bdi")
                    company = company_elem.text.strip()
                except:
                    company = "N/A"
                
                # LOCATION: .jloc or location anchors (from your screenshot)
                location = ""
                try:
                    loc_elements = card.find_elements(By.CSS_SELECTOR, "div.jloc a, bdi.float-left a, div.location a")
                    if loc_elements:
                        location = loc_elements[0].text.strip()
                    else:
                        location = "Pakistan"
                except:
                    location = "Pakistan"
                
                city = location.split(',')[0].strip() if location else "Unknown"
                
                # SALARY
                salary_text = "N/A"
                try:
                    salary_elem = card.find_element(By.CLASS_NAME, "sal")
                    salary_text = salary_elem.text.strip()
                except:
                    pass
                
                salary_min, salary_max = extract_salary_rozee(salary_text)
                
                jobs.append({
                    "title": title,
                    "company": company,
                    "location": location,
                    "city": city,
                    "salary": salary_text,
                    "salary_min": salary_min,
                    "salary_max": salary_max,
                    "source": "Rozee",
                    "category": job_title,
                    "description": "",
                    "url": ""
                })
                print(f"  Rozee: Found {title} at {company}")
                
            except Exception as e:
                continue
        
        driver.quit()
        print(f"Rozee total for {job_title}: {len(jobs)} jobs")
        return jobs
        
    except Exception as e:
        print(f"Rozee Error: {e}")
        driver.quit()
        return jobs