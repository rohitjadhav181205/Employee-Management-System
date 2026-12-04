\# Employee Management System REST API



\*\*Live Project:\*\* https://employee-management-system-production-816e8048.up.railway.app



A web-based Employee Management System developed using Spring Boot, MySQL, HTML, CSS, Bootstrap, and JavaScript. The application allows users to add, view, update, delete, and search employee records through a simple and user-friendly interface. It provides REST API endpoints for managing employee information and generating employee reports based on different criteria.



\## Features



\- Add new employee records.

\- Automatically generate employee numbers.

\- View all employee records.

\- Search employees using employee ID.

\- Update existing employee details.

\- Delete employee records.

\- Store employee name and date of joining.

\- Manually enter employee experience.

\- Store employee gender and basic salary.

\- Search employees by name prefix.

\- Search employees based on minimum experience.

\- Search employees based on minimum salary.

\- Validate employee details before saving.

\- Display success and error messages through pop-up notifications.

\- Responsive and user-friendly interface.

\- Maintain employee records in a MySQL database.



\## Technologies Used



\*\*Frontend\*\*

\- HTML5

\- CSS3

\- Bootstrap 5

\- JavaScript

\- Fetch API



\*\*Backend\*\*

\- Java

\- Spring Boot 3.5.16

\- Spring Data JPA

\- Hibernate

\- REST API

\- Jakarta Validation



\*\*Database\*\*

\- MySQL



\*\*Tools\*\*

\- Spring Tools Suite (STS) / Eclipse

\- MySQL Workbench

\- Postman

\- Git and GitHub

\- Railway (Deployment)



\## Project Architecture



The Employee Management System follows a layered architecture using Spring Boot. The application is organized into different packages, with each package responsible for a specific task. This structure improves code organization, maintainability, and separation of concerns.



\### Project Structure



```text

EmployeeManagementSystem/

│

├── src/

│   └── main/

│       ├── java/

│       │   └── com/example/employee/

│       │       │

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

│           │   ├── js/

│           │   │   └── app.js

│           │   └── index.html

│           │

│           └── application.properties

│

├── database/

│   └── employee\_management\_db.sql

│

├── docs/

│

├── pom.xml

└── README.md

```



\### Description of Project Components



\*\*1. Controller Layer\*\*

\- Handles incoming HTTP requests.

\- Defines REST API endpoints for employee operations.

\- Communicates with the Service Layer.

\- Returns appropriate HTTP responses.



\*\*2. Service Layer\*\*

\- Contains the business logic of the application.

\- Performs employee management operations.

\- Handles adding, updating, deleting, and retrieving employees.

\- Implements employee report operations.



\*\*3. Repository Layer\*\*

\- Handles communication with the MySQL database.

\- Uses Spring Data JPA to perform database operations.

\- Provides methods to search employee records.



\*\*4. Entity Layer\*\*

\- Contains the `Employee` entity class.

\- Represents employee records in the MySQL database.

\- Includes employee number, name, date of joining, experience, gender, and basic salary.



\*\*5. Exception Layer\*\*

\- Handles application exceptions.

\- Provides meaningful error responses.

\- Handles validation and invalid request errors.



\*\*6. Frontend Static Resources\*\*

\- `index.html` defines the webpage structure.

\- `style.css` manages the webpage appearance and layout.

\- `app.js` handles frontend interactions and API communication.



\*\*7. Application Properties\*\*

\- Contains application configuration.

\- Defines database connection settings.

\- Configures the server port and Hibernate settings.

\- Uses environment variables for deployment database credentials.



\*\*8. Main Application Class\*\*

\- `EmployeeManagementSystemApplication.java` is the entry point of the Spring Boot application.

\- Starts the application using Spring Boot.



\### Working Flow



1\. The user enters employee details through the frontend.

2\. JavaScript collects the details and sends an HTTP request to the Spring Boot REST API using Fetch API.

3\. The Controller Layer receives the request.

4\. The Service Layer performs business logic and validation.

5\. The Repository Layer communicates with the MySQL database using Spring Data JPA.

6\. The backend sends a JSON response to the frontend.

7\. JavaScript processes the response and displays the result using the employee table and notification pop-ups.



\## REST API Endpoints



\*\*Base URL:\*\*



```text

https://employee-management-system-production-816e8048.up.railway.app/api/v1/employees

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



\## Database Configuration



The application uses MySQL as its relational database.



\*\*Database Name:\*\*



```sql

employee\_management\_db

```



To configure the database locally:



1\. Install MySQL Server.

2\. Create a database named `employee\_management\_db`.

3\. Configure the database connection in `application.properties`.

4\. Provide your local database username and password using environment variables.

5\. Run the Spring Boot application.



For deployment, the application uses Railway MySQL. Database connection details are configured using Railway environment variables.



\*\*Note:\*\* Do not commit actual database passwords or other sensitive credentials to GitHub.



\## How to Run the Project Locally



\### Prerequisites



\- Java JDK 17 or later

\- Maven

\- MySQL Server

\- Eclipse IDE / Spring Tools Suite

\- Git



\### Steps



\*\*1. Clone the repository\*\*



```bash

git clone https://github.com/rohitjadhav181205/Employee-Management-System.git

```



\*\*2. Open the project\*\*



Open the cloned project in Eclipse or Spring Tools Suite.



\*\*3. Create the MySQL database\*\*



```sql

CREATE DATABASE employee\_management\_db;

```



\*\*4. Configure database connection\*\*



Update `application.properties` with your local database configuration. Keep database credentials private.



\*\*5. Update Maven dependencies\*\*



Right-click the project and select:



`Maven → Update Project`



\*\*6. Run the main Spring Boot application\*\*



```text

EmployeeManagementSystemApplication.java

```



\*\*7. Open the application in your browser\*\*



```text

http://localhost:8081

```



\## Screenshots



Add your actual application screenshots in the following folders.



\### Application UI



\*\*1. Add Employee\*\*



!\[Add Employee](screenshots/ui/add.png)



\*\*2. Delete Employees\*\*



!\[Delete Employees](screenshots/ui/delete.png)



\*\*3. Edit Employees\*\*



!\[Edit Employees](screenshots/ui/edit.png)



\### Postman API Testing



\*\*1. Get All Employees\*\*



!\[Get All Employees](screenshots/postman/get-all-employees.png)



\*\*2. Get Employee by ID\*\*



!\[Get Employee by ID](screenshots/postman/get-employee-by-id.png)



\*\*3. Add Employee (POST)\*\*



!\[Add Employee](screenshots/postman/post-employee.png)



\*\*4. Update Employee (PUT)\*\*



!\[Update Employee](screenshots/postman/put-update-employee.png)



\*\*5. Delete Employee\*\*



!\[Delete Employee](screenshots/postman/delete-employee.png)



\*\*6. Search by Name Prefix\*\*



!\[Search by Name Prefix](screenshots/postman/search-by-prefix.png)



\*\*7. Search by Experience\*\*



!\[Search by Experience](screenshots/postman/search-by-experience.png)



\*\*8. Search by Minimum Salary\*\*



!\[Search by Minimum Salary](screenshots/postman/search-by-salary.png)



\## Deployment



The application is deployed using \*\*Railway\*\*.



\- \*\*Live Application:\*\* https://employee-management-system-production-816e8048.up.railway.app

\- \*\*Backend:\*\* Spring Boot

\- \*\*Database:\*\* Railway MySQL

\- \*\*Source Code:\*\* https://github.com/rohitjadhav181205/Employee-Management-System

\- \*\*Deployment Platform:\*\* Railway



The application is connected to GitHub for deployment. When updated code is pushed to the configured GitHub branch, Railway can automatically build and deploy the latest version.



\## GitHub Repository



https://github.com/rohitjadhav18122005/Employee-Management-System



\## Author



\*\*Rohit Jadhav\*\*



\- GitHub: https://github.com/rohitjadhav181205



\---



\*This project was developed as an academic mini project to demonstrate full-stack web development, REST API development, database integration, employee record management, and CRUD operations using Spring Boot and MySQL.\*

