CREATE DATABASE University_DS;
USE University_DS;

--  Drop database University_DS

CREATE TABLE Teachers (
    ID INT PRIMARY KEY ,
    FullName VARCHAR(120) NOT NULL,
    Age INT NOT NULL,
    Email VARCHAR(120) NOT NULL,
    Salary Float Not NUll
);

CREATE TABLE Students (
    ID INT PRIMARY KEY ,
    FullName VARCHAR(120) NOT NULL,
    Age INT NOT NULL,
    Major VARCHAR(60) NOT NULL,
    Year INT NOT NULL
);

CREATE TABLE Schedules (
    ID INT PRIMARY KEY ,
    TeacherID INT NOT NULL,
    WeekDay VARCHAR(20) NOT NULL,
    From_Time varchar(200) NOT NULL,
    To_Time varchar(200) NOT NULL,
    Subject VARCHAR(200) NOT NULL,
    FOREIGN KEY (TeacherID) REFERENCES Teachers(ID) on delete cascade
);

CREATE TABLE Feedbacks (
    ID INT PRIMARY KEY AUTO_INCREMENT,
    TeacherID INT NOT NULL,
    Rating FLOAT NOT NULL,
    Notes VARCHAR(200) NOT NULL,
    FOREIGN KEY (TeacherID) REFERENCES Teachers(ID) on delete cascade
);
