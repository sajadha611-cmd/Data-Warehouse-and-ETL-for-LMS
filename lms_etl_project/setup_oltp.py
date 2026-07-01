import sqlite3
import os

DB_FILE = 'lms_operational.db'

def setup_db():
    if os.path.exists(DB_FILE):
        os.remove(DB_FILE)
        
    conn = sqlite3.connect(DB_FILE)
    cursor = conn.cursor()

    cursor.executescript('''
        CREATE TABLE students (
            student_id INTEGER PRIMARY KEY AUTOINCREMENT,
            first_name TEXT NOT NULL,
            last_name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            enrollment_date DATE NOT NULL
        );

        CREATE TABLE courses (
            course_id INTEGER PRIMARY KEY AUTOINCREMENT,
            course_name TEXT NOT NULL,
            instructor TEXT NOT NULL,
            credits INTEGER NOT NULL
        );

        CREATE TABLE enrollments (
            enrollment_id INTEGER PRIMARY KEY AUTOINCREMENT,
            student_id INTEGER,
            course_id INTEGER,
            status TEXT,
            FOREIGN KEY(student_id) REFERENCES students(student_id),
            FOREIGN KEY(course_id) REFERENCES courses(course_id)
        );

        CREATE TABLE quizzes (
            quiz_id INTEGER PRIMARY KEY AUTOINCREMENT,
            course_id INTEGER,
            title TEXT,
            max_score INTEGER,
            FOREIGN KEY(course_id) REFERENCES courses(course_id)
        );

        CREATE TABLE quiz_attempts (
            attempt_id INTEGER PRIMARY KEY AUTOINCREMENT,
            student_id INTEGER,
            quiz_id INTEGER,
            score INTEGER,
            attempt_date DATETIME,
            FOREIGN KEY(student_id) REFERENCES students(student_id),
            FOREIGN KEY(quiz_id) REFERENCES quizzes(quiz_id)
        );

        CREATE TABLE lesson_progress (
            progress_id INTEGER PRIMARY KEY AUTOINCREMENT,
            student_id INTEGER,
            course_id INTEGER,
            lesson_name TEXT,
            time_spent_minutes INTEGER,
            completion_date DATETIME,
            FOREIGN KEY(student_id) REFERENCES students(student_id),
            FOREIGN KEY(course_id) REFERENCES courses(course_id)
        );
    ''')
    
    conn.commit()
    conn.close()
    print(f"Operational database {DB_FILE} initialized.")

if __name__ == '__main__':
    setup_db()
