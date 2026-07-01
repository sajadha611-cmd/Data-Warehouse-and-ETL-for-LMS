CREATE TABLE Dim_Students (
    student_sk INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id INTEGER,
    first_name TEXT,
    last_name TEXT,
    email TEXT,
    enrollment_date DATE
);

CREATE TABLE Dim_Courses (
    course_sk INTEGER PRIMARY KEY AUTOINCREMENT,
    course_id INTEGER,
    course_name TEXT,
    instructor TEXT,
    credits INTEGER
);

CREATE TABLE Dim_Assessment (
    assessment_sk INTEGER PRIMARY KEY AUTOINCREMENT,
    quiz_id INTEGER,
    course_id INTEGER,
    title TEXT,
    max_score INTEGER
);

CREATE TABLE Dim_Date (
    date_sk INTEGER PRIMARY KEY,
    full_date DATE,
    year INTEGER,
    month INTEGER,
    day INTEGER,
    quarter INTEGER,
    is_weekend BOOLEAN
);

CREATE TABLE Fact_Student_Performance (
    performance_id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_sk INTEGER,
    course_sk INTEGER,
    assessment_sk INTEGER,
    date_sk INTEGER,
    score INTEGER,
    percentage REAL,
    performance_category TEXT,
    FOREIGN KEY(student_sk) REFERENCES Dim_Students(student_sk),
    FOREIGN KEY(course_sk) REFERENCES Dim_Courses(course_sk),
    FOREIGN KEY(assessment_sk) REFERENCES Dim_Assessment(assessment_sk),
    FOREIGN KEY(date_sk) REFERENCES Dim_Date(date_sk)
);

CREATE TABLE Fact_Engagement (
    engagement_id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_sk INTEGER,
    course_sk INTEGER,
    date_sk INTEGER,
    lesson_name TEXT,
    time_spent_minutes INTEGER,
    FOREIGN KEY(student_sk) REFERENCES Dim_Students(student_sk),
    FOREIGN KEY(course_sk) REFERENCES Dim_Courses(course_sk),
    FOREIGN KEY(date_sk) REFERENCES Dim_Date(date_sk)
);

CREATE INDEX idx_fact_perf_student ON Fact_Student_Performance(student_sk);
CREATE INDEX idx_fact_perf_course ON Fact_Student_Performance(course_sk);
CREATE INDEX idx_fact_eng_student ON Fact_Engagement(student_sk);
CREATE INDEX idx_fact_eng_course ON Fact_Engagement(course_sk);
