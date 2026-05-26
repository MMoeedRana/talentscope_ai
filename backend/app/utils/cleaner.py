# backend/app/utils/cleaner.py
import pandas as pd
import re

def clean_data(df):
    if df.empty:
        return df
    
    # Remove duplicates based on title + company
    df = df.drop_duplicates(subset=['title', 'company'], keep='first')
    
    # Clean titles
    df['title'] = df['title'].str.strip()
    
    # Extract city from location if not present
    if 'city' not in df.columns and 'location' in df.columns:
        df['city'] = df['location'].apply(lambda x: str(x).split(',')[0].strip() if pd.notna(x) else "Unknown")
    
    # Remove rows with missing critical data
    df = df[df['title'].notna() & (df['title'] != '')]
    
    return df