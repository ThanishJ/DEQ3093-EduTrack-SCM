-- EduTrack: Student Portfolio & Assessment Management System
-- Database schema based on the group's current ERD.
-- DBMS: MySQL 8.0+
--
-- This file defines the proposed database structure only.
-- Review and approve it against the final requirements and ERD before use.

CREATE DATABASE IF NOT EXISTS edutrack;
USE edutrack;

-- 1. Users
CREATE TABLE Users (
    UserID INT AUTO_INCREMENT PRIMARY KEY,
    FullName VARCHAR(100) NOT NULL,
    Email VARCHAR(150) NOT NULL UNIQUE,
    PasswordHash VARCHAR(255) NOT NULL,
    Role ENUM('Student', 'Lecturer', 'Admin') NOT NULL
) ENGINE=InnoDB;

-- 2. Portfolio
-- StudentID is UNIQUE because the current ERD models zero or one portfolio
-- for each student.
CREATE TABLE Portfolio (
    PortfolioID INT AUTO_INCREMENT PRIMARY KEY,
    StudentID INT NOT NULL UNIQUE,
    Title VARCHAR(150) NOT NULL,
    Description TEXT,
    CreatedDate DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_portfolio_student
        FOREIGN KEY (StudentID)
        REFERENCES Users(UserID)
        ON DELETE CASCADE
) ENGINE=InnoDB;

-- 3. Portfolio items
CREATE TABLE PortfolioItem (
    ItemID INT AUTO_INCREMENT PRIMARY KEY,
    PortfolioID INT NOT NULL,
    ItemTitle VARCHAR(150) NOT NULL,
    Description TEXT,
    UploadDate DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_portfolioitem_portfolio
        FOREIGN KEY (PortfolioID)
        REFERENCES Portfolio(PortfolioID)
        ON DELETE CASCADE
) ENGINE=InnoDB;

-- 4. Assessments
CREATE TABLE Assessment (
    AssessmentID INT AUTO_INCREMENT PRIMARY KEY,
    LecturerID INT NOT NULL,
    Title VARCHAR(150) NOT NULL,
    Description TEXT,
    DueDate DATE,

    CONSTRAINT fk_assessment_lecturer
        FOREIGN KEY (LecturerID)
        REFERENCES Users(UserID)
) ENGINE=InnoDB;

-- 5. Submissions
CREATE TABLE Submission (
    SubmissionID INT AUTO_INCREMENT PRIMARY KEY,
    AssessmentID INT NOT NULL,
    StudentID INT NOT NULL,
    SubmissionDate DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    Mark DECIMAL(5,2),
    Feedback TEXT,

    CONSTRAINT fk_submission_assessment
        FOREIGN KEY (AssessmentID)
        REFERENCES Assessment(AssessmentID)
        ON DELETE CASCADE,

    CONSTRAINT fk_submission_student
        FOREIGN KEY (StudentID)
        REFERENCES Users(UserID)
        ON DELETE CASCADE
) ENGINE=InnoDB;
