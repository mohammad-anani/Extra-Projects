USE University_DS;

-- -------------------------------
-- Sample Teachers
-- -------------------------------
INSERT INTO Teachers (ID,FullName, Age, Email, Salary) VALUES
(1,'John Smith', 45, 'john.smith@university.edu', 75000),
(2,'Emily Johnson', 38, 'emily.johnson@university.edu', 68000),
(3,'Michael Brown', 50, 'michael.brown@university.edu', 80000),
(4,'Sarah Davis', 33, 'sarah.davis@university.edu', 62000),
(5,'David Wilson', 42, 'david.wilson@university.edu', 72000);

-- -------------------------------
-- Sample Students
-- -------------------------------
INSERT INTO Students (ID, FullName, Age, Major, Year) VALUES
(1,'Henry Lewis', 20, 'Computer Science', 2),
(2,'Emma Robinson', 22, 'Mathematics', 3),
(3,'Jack Hall', 19, 'Physics', 1),
(4,'Grace Clark', 21, 'Computer Science', 3),
(5,'Frank Harris', 20, 'Biology', 2),
(6,'Alice Thompson', 23, 'Mathematics', 4),
(7,'Catherine Lee', 18, 'Computer Science', 1),
(8,'Isabella Walker', 21, 'Physics', 3),
(9,'Daniel Garcia', 22, 'Biology', 4),
(10,'Brian Martinez', 20, 'Mathematics', 2);


-- -------------------------------
-- Sample Schedules
-- -------------------------------
INSERT INTO Schedules (ID,TeacherID, WeekDay, From_Time, To_Time, Subject) VALUES
(1,1, 'Monday', '09:00:00', '11:00:00', 'Data Structures'),
(2,1, 'Wednesday', '09:00:00', '11:00:00', 'Data Structures'),
(3,2, 'Tuesday', '10:00:00', '12:00:00', 'Calculus II'),
(4,2, 'Thursday', '10:00:00', '12:00:00', 'Linear Algebra'),
(5,3, 'Monday', '13:00:00', '15:00:00', 'Quantum Physics'),
(6,3, 'Wednesday', '13:00:00', '15:00:00', 'Electromagnetism'),
(7,4, 'Tuesday', '09:00:00', '11:00:00', 'Genetics'),
(8,4, 'Thursday', '09:00:00', '11:00:00', 'Microbiology'),
(9,5, 'Friday', '10:00:00', '12:00:00', 'Algorithms'),
(10,5, 'Wednesday', '15:00:00', '17:00:00', 'Software Engineering');

-- -------------------------------
-- Sample Feedbacks
-- -------------------------------
INSERT INTO Feedbacks (TeacherID, Rating, Notes) VALUES
(1, 4.5, 'Very clear explanations and helpful.'),
(1, 4.0, 'Good lectures but sometimes fast-paced.'),
(2, 5.0, 'Excellent teacher, highly recommended.'),
(2, 4.2, 'Good, but sometimes hard to follow examples.'),
(3, 4.8, 'Very knowledgeable and engaging.'),
(3,  4.3, 'Enjoyable lectures and clear explanations.'),
(4,  4.0, 'Helpful, but could provide more examples.'),
(4,  4.5, 'Great interaction with students.'),
(5,  4.7, 'Very practical and understandable.'),
(5,  4.6, 'Good real-world examples.');
