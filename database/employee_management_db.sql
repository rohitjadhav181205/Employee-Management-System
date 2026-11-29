CREATE DATABASE IF NOT EXISTS employee_management_db;
USE employee_management_db;

CREATE TABLE IF NOT EXISTS Employee (
    Empno INT PRIMARY KEY AUTO_INCREMENT,
    EmpName VARCHAR(100) NOT NULL,
    DoJ DATE NOT NULL,
    Gender VARCHAR(10) NOT NULL,
    Bsalary DECIMAL(10,2) NOT NULL
);
