INSERT INTO courses (title, instructor, level, credits)
VALUES
('Web Technologies', 'Abzal Gabdullin', 'intermediate', 5),
('Python Basics', 'John Smith', 'beginner', 3),
('Advanced Databases', 'Anna Brown', 'advanced', 5),
('Mobile Development', 'David Lee', 'intermediate', 5),
('Introduction to Java', 'Emma Wilson', 'beginner', 4);

INSERT INTO lessons (course_id, title, duration_min)
SELECT c.id, l.title, l.duration_min
FROM courses c
JOIN (VALUES
    ('Web Technologies', 'HTTP Basics', 45),
    ('Web Technologies', 'Node.js', 60),
    ('Web Technologies', 'Express.js', 50),
    ('Web Technologies', 'REST API', 45),
    ('Python Basics', 'Variables', 30),
    ('Python Basics', 'Loops', 40),
    ('Python Basics', 'Functions', 45),
    ('Advanced Databases', 'SQL Basics', 40),
    ('Advanced Databases', 'Relationships', 50),
    ('Advanced Databases', 'Indexes', 60)
) AS l(course_title, title, duration_min)
ON c.title = l.course_title;