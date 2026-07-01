import sqlite3
import pandas as pd
import os

OLTP_DB = 'lms_operational.db'
OLAP_DB = 'lms_analytics.db'
SCHEMA_FILE = 'dw_schema.sql'

def setup_dw():
    if os.path.exists(OLAP_DB):
        os.remove(OLAP_DB)
    
    conn = sqlite3.connect(OLAP_DB)
    with open(SCHEMA_FILE, 'r') as f:
        conn.executescript(f.read())
    conn.close()

def extract_data():
    conn = sqlite3.connect(OLTP_DB)
    
    data = {
        'students': pd.read_sql('SELECT * FROM students', conn),
        'courses': pd.read_sql('SELECT * FROM courses', conn),
        'quizzes': pd.read_sql('SELECT * FROM quizzes', conn),
        'attempts': pd.read_sql('SELECT * FROM quiz_attempts', conn),
        'progress': pd.read_sql('SELECT * FROM lesson_progress', conn)
    }
    conn.close()
    return data

def categorize_performance(percentage):
    if percentage >= 90:
        return 'Excellent'
    elif percentage >= 75:
        return 'On-Track'
    elif percentage >= 60:
        return 'Needs Improvement'
    else:
        return 'At-Risk'

def load_dimensions(data, conn_olap):
    df_students = data['students'].copy()
    df_students.to_sql('Dim_Students', conn_olap, if_exists='append', index=False)
    
    df_courses = data['courses'].copy()
    df_courses.to_sql('Dim_Courses', conn_olap, if_exists='append', index=False)
    
    df_quizzes = data['quizzes'].copy()
    df_quizzes.to_sql('Dim_Assessment', conn_olap, if_exists='append', index=False)
    
    # Generate the Date dimension based on the unique dates in our fact tables
    all_dates = pd.concat([
        pd.to_datetime(data['attempts']['attempt_date']).dt.date,
        pd.to_datetime(data['progress']['completion_date']).dt.date
    ]).dropna().unique()
    
    df_dates = pd.DataFrame({'full_date': all_dates})
    df_dates['full_date'] = pd.to_datetime(df_dates['full_date'])
    df_dates['date_sk'] = df_dates['full_date'].dt.strftime('%Y%m%d').astype(int)
    df_dates['year'] = df_dates['full_date'].dt.year
    df_dates['month'] = df_dates['full_date'].dt.month
    df_dates['day'] = df_dates['full_date'].dt.day
    df_dates['quarter'] = df_dates['full_date'].dt.quarter
    df_dates['is_weekend'] = df_dates['full_date'].dt.dayofweek.isin([5, 6])
    
    # Store as string for SQLite compatibility 
    df_dates['full_date'] = df_dates['full_date'].astype(str)
    
    df_dates.to_sql('Dim_Date', conn_olap, if_exists='append', index=False)
    return df_dates

def load_facts(data, df_dates, conn_olap):
    # Direct mappings work here because we loaded dimensions 1-to-1 without SCD logic,
    # so the natural ID implicitly matches the generated SK in SQLite.
    
    # Process Fact_Student_Performance
    df_attempts = data['attempts'].copy()
    df_quizzes = data['quizzes'].copy()
    
    perf_merged = df_attempts.merge(df_quizzes, on='quiz_id', how='inner')
    
    perf_merged['attempt_date'] = pd.to_datetime(perf_merged['attempt_date'])
    perf_merged['date_sk'] = perf_merged['attempt_date'].dt.strftime('%Y%m%d').astype(int)
    perf_merged['percentage'] = (perf_merged['score'] / perf_merged['max_score']) * 100
    perf_merged['performance_category'] = perf_merged['percentage'].apply(categorize_performance)
    
    fact_perf = perf_merged[['student_id', 'course_id', 'quiz_id', 'date_sk', 'score', 'percentage', 'performance_category']].copy()
    fact_perf.rename(columns={'student_id': 'student_sk', 'course_id': 'course_sk', 'quiz_id': 'assessment_sk'}, inplace=True)
    
    fact_perf.to_sql('Fact_Student_Performance', conn_olap, if_exists='append', index=False)
    
    # Process Fact_Engagement
    df_prog = data['progress'].copy()
    df_prog['completion_date'] = pd.to_datetime(df_prog['completion_date'])
    df_prog['date_sk'] = df_prog['completion_date'].dt.strftime('%Y%m%d').astype(int)
    
    fact_eng = df_prog[['student_id', 'course_id', 'date_sk', 'lesson_name', 'time_spent_minutes']].copy()
    fact_eng.rename(columns={'student_id': 'student_sk', 'course_id': 'course_sk'}, inplace=True)
    
    fact_eng.to_sql('Fact_Engagement', conn_olap, if_exists='append', index=False)

def run_etl():
    print("Starting ETL Process...")
    setup_dw()
    
    data = extract_data()
    print("Data extracted from operational system.")
    
    conn_olap = sqlite3.connect(OLAP_DB)
    
    df_dates = load_dimensions(data, conn_olap)
    print("Dimensions loaded into DW.")
    
    load_facts(data, df_dates, conn_olap)
    print("Fact tables loaded into DW.")
    
    conn_olap.close()
    print("ETL Process completed successfully.")

if __name__ == '__main__':
    run_etl()
