import pandas as pd
import json
import os

# ==========================================
# 1. CONFIGURATION: YOUR EXACT FILE NAMES
# ==========================================
# Note: Ensure these file names match exactly what is in your folder
# ==========================================
# 1. CONFIGURATION: YOUR EXACT FILE NAMES
# ==========================================
# We match the new simple names you just gave the files
FILE_AR = "ar.xlsx"
FILE_EN = "en.xlsx"
OUTPUT_FILE = "medical_data.js"

def process_medical_data():
    print("⏳ Loading files...")
    
    try:
        # ==========================================
        # FIX APPLIED HERE: Using read_excel
        # ==========================================
        # We use read_excel because your previous error suggested these are 
        # actually Excel files, even though they are named .csv
        df_ar = pd.read_excel(FILE_AR)
        df_en = pd.read_excel(FILE_EN)
        
    except ValueError:
        # If read_excel fails because of the extension, we try a robust CSV read
        print("⚠️ Excel read failed, trying robust CSV read...")
        df_ar = pd.read_csv(FILE_AR, sep=None, engine='python', encoding='utf-8')
        df_en = pd.read_csv(FILE_EN, sep=None, engine='python', encoding='utf-8')

    except FileNotFoundError as e:
        print(f"\n❌ Error: Could not find the file: {e.filename}")
        print("Please make sure the file is in the same folder as this script.")
        return

    # ==========================================
    # 2. DATA CLEANING & RENAMING
    # ==========================================
    
    # Rename Arabic Columns
    df_ar = df_ar.rename(columns={
        'المرض': 'name_ar',
        'الأعراض الشائعة': 'keywords_ar',
        'أمثلة أدوية مصرية (للمعرفة فقط)': 'med_ar',
        'موانع الاستعمال / ملاحظات': 'note_ar'
    })

    # Rename English Columns
    df_en = df_en.rename(columns={
        'Disease': 'name_en',
        'Common Symptoms': 'keywords_en',
        'Example Egyptian Medications (Info Only)': 'med_en',
        'Contraindications / Notes': 'note_en'
    })

    print("✅ Files loaded. Merging data...")

    # ==========================================
    # 3. MERGING & JSON CREATION
    # ==========================================
    
    # Merge the two dataframes side-by-side
    combined_df = pd.concat([df_en, df_ar], axis=1)

    medical_db = []

    for index, row in combined_df.iterrows():
        # Helper function to clean and split text
        def clean_keywords(text):
            if pd.isna(text): return []
            text = str(text).replace('،', ',') # Replace Arabic comma
            return [k.strip().lower() for k in text.split(',') if k.strip()]

        # 1. Get keywords from symptoms
        kw_en = clean_keywords(row.get('keywords_en', ''))
        kw_ar = clean_keywords(row.get('keywords_ar', ''))
        
        # 2. Also add the Disease Name itself as a searchable keyword
        name_en_kw = clean_keywords(row.get('name_en', ''))
        name_ar_kw = clean_keywords(row.get('name_ar', ''))

        # 3. Combine all into one unique list
        all_keywords = list(set(kw_en + kw_ar + name_en_kw + name_ar_kw))

        # 4. Create the dictionary entry
        entry = {
            'keywords': all_keywords,
            'name_en': str(row.get('name_en', '')),
            'name_ar': str(row.get('name_ar', '')),
            'med_en': str(row.get('med_en', '')),
            'med_ar': str(row.get('med_ar', '')),
            'note_en': str(row.get('note_en', '')),
            'note_ar': str(row.get('note_ar', ''))
        }
        medical_db.append(entry)

    # ==========================================
    # 4. EXPORT TO JAVASCRIPT FILE
    # ==========================================
    
    json_data = json.dumps(medical_db, indent=4, ensure_ascii=False)
    js_content = f"const medicalDB = {json_data};"

    with open(OUTPUT_FILE, 'w', encoding='utf-8') as f:
        f.write(js_content)

    print(f"🎉 Success! Database saved to '{OUTPUT_FILE}'.")

if __name__ == "__main__":
    process_medical_data()