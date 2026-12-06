# Employee Management System REST API

The **Employee Management System** is a web-based application developed using Java, Spring Boot, MySQL, HTML5, CSS3, Bootstrap 5, and JavaScript.

It provides an easy-to-use interface to manage employee information. Users can add, view, update, delete, and search employee records. The application also provides REST API endpoints to generate employee reports based on name prefix, experience, and minimum salary.

**Live Project:** [Employee Management System](https://employee-management-system-production-2f83f6c2.up.railway.app/)

---

## Features

### Employee Management

- Add new employee records.
- Automatically generate employee numbers.
- View all employee records.
- Search employees using employee ID.
- Update existing employee details.
- Delete employee records.
- Store employee name and date of joining.
- Manually enter employee experience.
- Store employee gender and basic salary.

### Employee Reports and Search

- Search employees by name prefix.
- Search employees based on minimum experience.
- Search employees based on minimum salary.
- Retrieve employee details using employee ID.
- Display employee records in a structured table.

### Validation and Error Handling

- Employee name validation (letters and spaces only).
- Validate employee details before saving.
- Validate date of joining.
- Validate salary and experience inputs.
- Display success and error notifications.
- Handle invalid requests and application exceptions.

### User Interface

- Responsive and user-friendly interface.
- Bootstrap-based design.
- Employee registration form.
- Employee records table.
- Edit and delete operations.
- Search and report functionalities.
- Mobile-friendly layout.

---

## Technologies Used

### Frontend

- HTML5
- CSS3
- Bootstrap 5
- JavaScript
- Fetch API

### Backend

- Java
- Spring Boot 3.5.16
- Spring Web
- Spring Data JPA
- Hibernate ORM
- RESTful APIs
- Jakarta Validation

### Database

- MySQL
- MySQL Workbench

### Development and Deployment Tools

- Spring Tools Suite (STS) / Eclipse
- Maven
- Postman
- Git and GitHub
- Railway

---

## Project Architecture

The Employee Management System follows a layered architecture using Spring Boot. Each layer performs a specific responsibility, making the application easier to maintain and understand.

### Project Structure

```text
EmployeeManagementSystem/
│
├── database/
│   └── employee_management_db.sql
│
├── docs/
│
├── screenshorts/
│   └── ui/
│       ├── add.png
│       ├── edit.png
│       └── delete.png
│
├── src/
│   └── main/
│       ├── java/
│       │   └── com/example/employee/
│       │       ├── controller/
│       │       │   └── EmployeeController.java
│       │       │
│       │       ├── service/
│       │       │   └── EmployeeService.java
│       │       │
│       │       ├── repository/
│       │       │   └── EmployeeRepository.java
│       │       │
│       │       ├── entity/
│       │       │   └── Employee.java
│       │       │
│       │       ├── exception/
│       │       │   └── GlobalExceptionHandler.java
│       │       │
│       │       └── EmployeeManagementSystemApplication.java
│       │
│       └── resources/
│           ├── static/
│           │   ├── css/
│           │   │   └── style.css
│           │   │
│           │   ├── js/
│           │   │   └── app.js
│           │   │
│           │   └── index.html
│           │
│           └── application.properties
│
├── pom.xml
└── README.md
```

### Description of Project Components

**1. Controller Layer**

- Handles incoming HTTP requests.
- Defines REST API endpoints.
- Communicates with the Service Layer.
- Returns appropriate HTTP responses.

**2. Service Layer**

- Contains the business logic.
- Performs employee management operations.
- Handles adding, updating, deleting, and retrieving employees.
- Implements employee report operations.

**3. Repository Layer**

- Handles database communication.
- Uses Spring Data JPA.
- Performs employee database operations and search queries.

**4. Entity Layer**

- Contains the Employee entity class.
- Represents employee records in the MySQL database.
- Stores employee number, name, date of joining, experience, gender, and basic salary.

**5. Exception Layer**

- Handles application exceptions.
- Provides meaningful error responses.
- Handles validation and invalid request errors.

**6. Frontend Static Resources**

- `index.html` defines the webpage structure.
- `style.css` manages the webpage appearance.
- `app.js` handles frontend interactions and API communication.

**7. Main Application Class**

- `EmployeeManagementSystemApplication.java` is the entry point.
- Starts the application using Spring Boot.

---

## Working Flow

1. The user enters employee details through the frontend.
2. JavaScript collects the information.
3. The Fetch API sends an HTTP request to the Spring Boot REST API.
4. The Controller Layer receives the request.
5. The Service Layer processes the business logic and validation.
6. The Repository Layer communicates with the MySQL database.
7. The backend returns a JSON response.
8. JavaScript updates the employee table and displays notifications.

---

## Application Screenshots

### Add Employee
![Add Employee](https://raw.githubusercontent.com/rohitjadhav181205/Employee-Management-System/main/screenshorts/ui/add.png)

### Edit Employee
![Edit Employee](https://raw.githubusercontent.com/rohitjadhav181205/Employee-Management-System/main/screenshorts/ui/edit.png)

### Delete Employee
![Delete Employee](https://raw.githubusercontent.com/rohitjadhav181205/Employee-Management-System/main/screenshorts/ui/delete.png)
---

## REST API Endpoints

**Base URL (Local):**

```text
http://localhost:8081/api/v1/employees
```

**Base URL (Deployed):**

```text
https://employee-management-system-production-2f83f6c2.up.railway.app/api/v1/employees
```

| Operation | HTTP Method | Endpoint |
|---|---|---|
| Add Employee | POST | `/` |
| Get All Employees | GET | `/` |
| Get Employee by ID | GET | `/{empNo}` |
| Update Employee | PUT | `/{empNo}` |
| Delete Employee | DELETE | `/{empNo}` |
| Search by Name Prefix | GET | `/reports/prefix?letter={letter}` |
| Search by Experience | GET | `/reports/experience?years={years}` |
| Search by Minimum Salary | GET | `/reports/salary?minSalary={minSalary}` |

---

## API Endpoint Screenshots

The following screenshots demonstrate the REST API operations performed using the deployed Employee Management System.

### Endpoint 1 – Add Employee
![Endpoint 1](./Endpoint1.png)

### Endpoint 2 – Get All Employees
![Endpoint 2](./Endpoint2.png)

### Endpoint 3 – Get Employee by ID
![Endpoint 3](./Endpoint3.png)

### Endpoint 4 – Update Employee
![Endpoint 4](./Endpoint4.png)

### Endpoint 5 – Delete Employee
![Endpoint 5](./Endpoint5.png)

### Endpoint 6 – Search Employees
![Endpoint 6](./endpoint6.png)

### Endpoint 7 – Search by Experience
![Endpoint 7](./Endpoint7.png)

### Endpoint 8 – Search by Minimum Salary
![Endpoint 8](./Endpoint8.png)

## Database Configuration

The application uses MySQL as its relational database.

**Database Name:**

```text
employee_management_db
```

### 1. Create the Database

Open MySQL Workbench and execute:

```sql
CREATE DATABASE employee_management_db;
```

### 2. Configure Database Credentials

Open:

```text
src/main/resources/application.properties
```

Configure the database connection using environment variables:

```properties
spring.application.name=EmployeeManagementSystem

spring.datasource.url=${SPRING_DATASOURCE_URL:jdbc:mysql://localhost:3306/employee_management_db}
spring.datasource.username=${SPRING_DATASOURCE_USERNAME:root}
spring.datasource.password=${SPRING_DATASOURCE_PASSWORD}
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

server.port=${PORT:8081}
```

### 3. Configure Local Environment Variables in STS

In Spring Tools Suite:

1. Open **Run → Run Configurations**.
2. Select your Spring Boot application.
3. Open the **Environment** tab.
4. Add the following variables:

| Variable | Value |
|---|---|
| `SPRING_DATASOURCE_URL` | `jdbc:mysql://localhost:3306/employee_management_db` |
| `SPRING_DATASOURCE_USERNAME` | `root` |
| `SPRING_DATASOURCE_PASSWORD` | Your local MySQL password |

5. Click Apply and Run.

**Security Note:** Never upload actual database passwords or sensitive credentials to GitHub.

### 4. Railway Deployment Configuration

The application is deployed on Railway using a separate MySQL service.

Configure the following environment variables in the Employee Management System Railway service:

- `SPRING_DATASOURCE_URL`
- `SPRING_DATASOURCE_USERNAME`
- `SPRING_DATASOURCE_PASSWORD`

Railway environment variables provide the database connection details during deployment.

---

## How to Run the Project

### Prerequisites

- Java 17 or above
- MySQL Server 8 or compatible
- Spring Tools Suite (STS)
- Maven
- MySQL Workbench

### Installation Steps

**1. Clone the GitHub repository**

```bash
git clone https://github.com/rohitjadhav181205/Employee-Management-System.git
```

**2. Open the project**

Import the project into Spring Tools Suite as an existing Maven project.

**3. Create the database**

Open MySQL Workbench and execute:

```sql
CREATE DATABASE employee_management_db;
```

**4. Configure database environment variables**

Add your local MySQL URL, username, and password in the Spring Boot Run Configuration Environment tab.

**5. Update Maven dependencies**

Right-click the project and select:

```text
Maven → Update Project
```

**6. Run the application**

Right-click the main application class:

```text
Run As → Spring Boot App
```

**7. Open the application**

Visit the following URL in your browser:

```text
http://localhost:8081/
```

---

## Deployment

The application is deployed using **Railway**.

- Source Code: GitHub
- Application Hosting: Railway
- Database: Railway MySQL
- Deployment Method: GitHub integration

**Live Application:**

[Employee Management System – Railway](https://employee-management-system-production-2f83f6c2.up.railway.app/)

---

## Future Enhancements

- Employee authentication and authorization.
- Role-based access control.
- Employee profile management.
- Advanced reporting and analytics.
- Export employee reports to PDF and Excel.
- Improved dashboard and statistics.

---

## Author

**Rohit Jadhav**

**Project:** Employee Management System REST API

**GitHub:** [rohitjadhav181205](https://github.com/rohitjadhav181205)

---

## License

This project is developed for academic and learning purposes.
