-- Query 1: Identify students with low quiz scores and low time spent.
-- Finds students who might be struggling across courses.
SELECT 
    s.first_name || ' ' || s.last_name AS student_name,
    c.course_name,
    AVG(p.percentage) AS avg_score,
    SUM(e.time_spent_minutes) AS total_study_minutes
FROM Fact_Student_Performance p
JOIN Dim_Students s ON p.student_sk = s.student_sk
JOIN Dim_Courses c ON p.course_sk = c.course_sk
JOIN Fact_Engagement e ON s.student_sk = e.student_sk AND c.course_sk = e.course_sk
GROUP BY s.student_sk, c.course_sk
HAVING avg_score < 70 AND total_study_minutes < 120
ORDER BY avg_score ASC;

-- Query 2: Calculate course completion rates and average study hours.
-- Aggregates engagement time to see which courses demand the most time.
SELECT 
    c.course_name,
    COUNT(DISTINCT e.student_sk) as students_engaged,
    ROUND(AVG(e.time_spent_minutes) / 60.0, 2) AS avg_study_hours_per_student
FROM Fact_Engagement e
JOIN Dim_Courses c ON e.course_sk = c.course_sk
GROUP BY c.course_name
ORDER BY avg_study_hours_per_student DESC;

-- Query 3: Show peak student activity hours and days.
-- Looks at when lessons are being completed based on the Date dimension.
SELECT 
    d.year,
    d.month,
    CASE d.is_weekend WHEN 1 THEN 'Weekend' ELSE 'Weekday' END AS day_type,
    COUNT(e.engagement_id) as lessons_completed,
    SUM(e.time_spent_minutes) as total_minutes_spent
FROM Fact_Engagement e
JOIN Dim_Date d ON e.date_sk = d.date_sk
GROUP BY d.year, d.month, day_type
ORDER BY d.year, d.month, lessons_completed DESC;

-- Query 4: Display grade distribution per course.
-- Uses the ETL-generated performance categories to see class distributions.
SELECT 
    c.course_name,
    p.performance_category,
    COUNT(p.performance_id) AS attempt_count,
    ROUND(AVG(p.percentage), 1) AS avg_percentage
FROM Fact_Student_Performance p
JOIN Dim_Courses c ON p.course_sk = c.course_sk
GROUP BY c.course_name, p.performance_category
ORDER BY c.course_name, avg_percentage DESC;

-- Query 5: Track monthly enrollment numbers.
-- Analyzes the student dimension to see when students are joining.
SELECT 
    strftime('%Y-%m', s.enrollment_date) as enrollment_month,
    COUNT(s.student_id) as new_students
FROM Dim_Students s
GROUP BY enrollment_month
ORDER BY enrollment_month ASC;
