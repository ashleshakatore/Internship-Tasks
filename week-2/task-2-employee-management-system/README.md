Employee Management System:

A full-stack CRUD web application that lets HR administrators manage employee records. It has a Django REST API backend, a MySQL database and a JavaScript dashboard built with the Fetch API.

Features:
1.Add, view, edit and delete employee records
2.Searchable table with sortable columns
3.Pre-filled edit form
4.Delete confirmation dialog
5.Input validation on the frontend and the backend
6.Loading indicators and clear error messages
7.Summary cards for total employees, departments and total salary

Tech Stack:
1.Layer	Technology
2.Frontend  :	HTML, CSS, JavaScript (Fetch API)
3.Backend  :	Python, Django, Django REST Framework
4.Database  :	MySQL
5.API testing  :	Postman

Project Structure:
task-2-employee-management-system/
├── <employee_management>/        # Django settings and URLs
├── employee_app/             # App: model, serializer, views, templates, static files
├── database/databaseschema.sql    # Database schema
├── postman/EmployEase - Employee Management System API.postman_collection.json               # Postman collection
├── screenshots/           # Screenshots of all CRUD operations
├── requirements.txt
└── README.md
Database Schema

Table: employee_app_employee

Field	Type	Rules:
id	Integer <primary key>	<Generated automatically>
name	<varchar>	<max_length=100>
department	<varchar>	<max_length=100>
role	<varchar>	<max_length=100>
salary	<decimal>	<max_digit=10>
join_date	<date>	

The full schema is in database/schema.sql, and the migration files are in employees/migrations/.

Setup and Run:

Requirements: Python 3.10+ and MySQL 8.0+

1.Clone the repository and open the project folder:
bash commands:
git clone <task-2-employee-management-system>
cd <employee_management>

2.Create and activate a virtual environment:
bash commands :
 python -m venv env
env\Scripts\activate        # Windows
source env/bin/activate     # macOS/Linux

3.Install the dependencies:
bash commands:
pip install -r requirements.txt
cd employee_management

4.Create the MySQL database:
sql command:
CREATE DATABASE employee_db CHARACTER SET utf8mb4;

5.Create a .env file next to manage.py:
DB_NAME=employee_db
DB_USER=root
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=3306

6.Apply the migrations:
bash command:
python manage.py migrate

7.Start the server:
bash command:
python manage.py runserver

8.Open http://127.0.0.1:8000/ in your browser.
API Endpoints

Base URL: http://127.0.0.1:8000/api/employees/

Method	Endpoint	Description	Success response
GET	/api/employees/	List all employees	200 OK
POST	/api/employees/	Create an employee	201 Created
GET	/api/employees/<id>/	Get one employee	200 OK
PUT	/api/employees/<id>/	Update an employee	200 OK
DELETE	/api/employees/<id>/	Delete an employee	204 No Content

Errors: invalid data returns 400 Bad Request with the field errors, and an unknown ID returns 404 Not Found.

Example request body:

json
{
  "name": "Asha Patil",
  "department": "IT",
  "role": "Developer",
  "salary": "45000.00",
  "join_date": "2026-12-01"
}

Postman Collection:
Import postman/<EmployEase - Employee Management System API>.json into Postman to test all five endpoints.


Screenshots:
1.Dashboard
![alt text](screenshots/dashboard.png)

2.Create
![alt text](screenshots/add_form.png)

3.Add employee form Validation error
![alt text](screenshots/validation_error.png)

4.Update:Edit employee form
![alt text](screenshots/edit_form.png)

5.Delete confirmation
![alt text](screenshots/delete_confirmation.png)

6.API testing:postman requests
![alt text](screenshots/postman_requests.png)


Author:
Ashlesha Katore