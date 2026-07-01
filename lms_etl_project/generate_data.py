import sqlite3
import random
from datetime import datetime, timedelta

DB_FILE = 'lms_operational.db'

first_names = ['Alex', 'Jordan', 'Taylor', 'Morgan', 'Casey', 'Riley', 'Jamie', 'Quinn', 'Avery', 'Skyler']
last_names = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez']
course_names = ['Intro to Python', 'Data Structures', 'Database Systems', 'Machine Learning 101', 'Web Development']

def generate_mock_data():
    conn = sqlite3.connect(DB_FILE)
    cursor = conn.cursor()

    students = []
    base_date = datetime(2023, 8, 15)
    
    for i in range(120):
        fname = random.choice(first_names)
        lname = random.choice(last_names)
        email = f"{fname.lower()}.{lname.lower()}{i}@example.edu"
        enroll_date = (base_date + timedelta(days=random.randint(0, 30))).strftime('%Y-%m-%d')
        students.append((fname, lname, email, enroll_date))
        
    cursor.executemany("INSERT INTO students (first_name, last_name, email, enrollment_date) VALUES (?, ?, ?, ?)", students)
    
    courses = []
    for i, name in enumerate(course_names):
        courses.append((name, f"Prof. {random.choice(last_names)}", random.choice([3, 4])))
        
    cursor.executemany("INSERT INTO courses (course_name, instructor, credits) VALUES (?, ?, ?)", courses)

    # We need to fetch the generated IDs to create realistic relationships
    cursor.execute("SELECT student_id FROM students")
    student_ids = [row[0] for row in cursor.fetchall()]
    
    cursor.execute("SELECT course_id FROM courses")
    course_ids = [row[0] for row in cursor.fetchall()]

    quizzes = []
    for cid in course_ids:
        quizzes.append((cid, "Midterm", 100))
        quizzes.append((cid, "Final", 100))
        
    cursor.executemany("INSERT INTO quizzes (course_id, title, max_score) VALUES (?, ?, ?)", quizzes)
    
    cursor.execute("SELECT quiz_id, course_id FROM quizzes")
    quiz_data = cursor.fetchall()
    
    enrollments = []
    attempts = []
    progress = []
    
    for sid in student_ids:
        enrolled_courses = random.sample(course_ids, k=random.randint(2, 4))
        for cid in enrolled_courses:
            status = random.choice(['Active', 'Active', 'Active', 'Dropped', 'Completed'])
            enrollments.append((sid, cid, status))
            
            if status != 'Dropped':
                course_quizzes = [q[0] for q in quiz_data if q[1] == cid]
                for qid in course_quizzes:
                    # Assume most students take the quiz
                    if random.random() > 0.1: 
                        score = random.randint(40, 100)
                        attempt_date = base_date + timedelta(days=random.randint(30, 120), hours=random.randint(8, 22))
                        attempts.append((sid, qid, score, attempt_date.strftime('%Y-%m-%d %H:%M:%S')))
                
                for lesson in ['Lesson 1', 'Lesson 2', 'Lesson 3', 'Lesson 4', 'Lesson 5']:
                    if random.random() > 0.2:
                        time_spent = random.randint(15, 120)
                        comp_date = base_date + timedelta(days=random.randint(10, 100))
                        progress.append((sid, cid, lesson, time_spent, comp_date.strftime('%Y-%m-%d %H:%M:%S')))

    cursor.executemany("INSERT INTO enrollments (student_id, course_id, status) VALUES (?, ?, ?)", enrollments)
    cursor.executemany("INSERT INTO quiz_attempts (student_id, quiz_id, score, attempt_date) VALUES (?, ?, ?, ?)", attempts)
    cursor.executemany("INSERT INTO lesson_progress (student_id, course_id, lesson_name, time_spent_minutes, completion_date) VALUES (?, ?, ?, ?, ?)", progress)

    conn.commit()
    conn.close()
    print("Mock data generated successfully.")

if __name__ == '__main__':
    generate_mock_data()
