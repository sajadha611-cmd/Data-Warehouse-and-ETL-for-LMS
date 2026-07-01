# Data Warehouse & ETL Pipeline for LMS

This project simulates an operational database (OLTP) for a Learning Management System (LMS) and builds an ETL pipeline to populate an analytical Data Warehouse (OLAP) using a Star Schema. 

## Architecture Overview
- **OLTP System (`lms_operational.db`)**: Normalized SQLite database tracking students, courses, enrollments, quizzes, and lesson progress.
- **Data Warehouse (`lms_analytics.db`)**: Denormalized SQLite database using a Star Schema for reporting. Contains dimension tables (Students, Courses, Date, Assessment) and fact tables (Performance, Engagement).
- **ETL Pipeline**: Python scripts using `pandas` and `sqlite3` to extract operational data, transform it (calculating metrics, generating date dimensions, categorizing performance), and load it into the analytics database.

## Folder Structure
- `setup_oltp.py`: Initializes the OLTP database schema.
- `generate_data.py`: Populates the OLTP database with realistic mock data.
- `dw_schema.sql`: DDL for the Data Warehouse Star Schema.
- `etl_process.py`: The core ETL pipeline extracting from OLTP and loading into OLAP.
- `analytics_reports.sql`: Example analytical queries to run against the Data Warehouse.

## Setup & Execution
1. **Install Requirements**: Ensure you have Python 3 installed along with `pandas`.
   ```bash
   pip install pandas
   ```
2. **Initialize OLTP**: Create and setup the operational database.
   ```bash
   python setup_oltp.py
   ```
3. **Generate Data**: Populate the operational database.
   ```bash
   python generate_data.py
   ```
4. **Run ETL**: This will automatically create `lms_analytics.db`, apply `dw_schema.sql`, and run the data pipeline.
   ```bash
   python etl_process.py
   ```
5. **Analyze**: Run the queries in `analytics_reports.sql` against `lms_analytics.db` to see the results.
