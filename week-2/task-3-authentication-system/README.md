Authentication System

A secure user authentication system built with Django and Django REST Framework. It supports registration, login with JWT tokens, protected routes and logout that invalidates the session. The auth logic lives in its own accounts module.

Features:
1.Registration with username, email and password, with validation on every field
2.Passwords hashed with bcrypt (never stored in plain text)
3.Login that checks credentials against the database
4.Session management with JWT (short-lived access token plus refresh token)
5.Protected API endpoint and protected dashboard page
6.Logout that blacklists the refresh token
7.Clear error messages for invalid input and invalid credentials
8.Rate limiting on login and registration
9.Automated tests for all flows

Tech Stack:
Python, Django 5.2, Django REST Framework, SimpleJWT, bcrypt, MySQL, HTML/CSS/JavaScript (Fetch API)

Project Structure:
task-3-authentication-system/
├── auth_project/          # settings and root URLs
├── accounts/              # separate auth module
│   ├── models.py          # User model (unique email, hashed password)
│   ├── serializers.py     # registration validation
│   ├── views.py           # register, login, logout, profile
│   ├── api_urls.py        # /api/auth/ endpoints
│   ├── page_urls.py       # login, register, dashboard pages
│   ├── tests.py           # automated tests
│   ├── templates/accounts/
│   └── static/accounts/   # style.css and auth.js
├── manage.py
├── requirements.txt
└── .env.example

Setup and Run:
1.Create and activate a virtual environment:
bash
python -m venv env
env\Scripts\activate        # Windows
source env/bin/activate     # macOS/Linux

2.Install the dependencies:
bash
pip install -r requirements.txt

3.Create the MySQL database:
sql

4.CREATE DATABASE auth_db CHARACTER SET utf8mb4;
Copy .env.example to .env and fill in your values 

5.Apply the migrations and start the server:
bash
python manage.py migrate
python manage.py runserver

6.Open http://127.0.0.1:8000/.
To run the tests: python manage.py test

Authentication Endpoints:

Base URL: http://127.0.0.1:8000/api/auth/

Method	Endpoint	Auth	Description:

1.POST /register/
json: { "username": "asha_p", "email": "asha@example.com", "password": "Str0ng!Pass99", "confirm_password": "Str0ng!Pass99" }
201 Created: returns id, username and email
400 Bad Request: field errors, for example {"email": ["An account with this email already exists."]}
429 Too Many Requests: rate limit reached (10 per hour)

2.POST /login/
json: { "email": "asha@example.com", "password": "Str0ng!Pass99" }
200 OK: { "access": "...", "refresh": "...", "user": { "username": "...", "email": "..." } }
400 Bad Request: missing email or password
401 Unauthorized: {"detail": "Invalid email or password."}
429 Too Many Requests: rate limit reached (5 per minute)

3.GET /profile/
Header: Authorization: Bearer <access token>
200 OK: { "username": "...", "email": "...", "date_joined": "..." }
401 Unauthorized: missing, invalid or expired token

4.POST /token/refresh/
json: { "refresh": "<refresh token>" }
200 OK: new access and refresh tokens (the old refresh token is blacklisted)
401 Unauthorized: invalid, expired or blacklisted token

5.POST /logout/
Header: Authorization: Bearer <access token>
json: { "refresh": "<refresh token>" }
200 OK: {"detail": "Logged out successfully."}
400 Bad Request: invalid or expired token
401 Unauthorized: missing or invalid access token

Security Notes:
1.Password hashing: bcrypt (via Django's BCryptSHA256PasswordHasher), with a salt per password. Plain-text passwords are never stored or logged.
2.Password rules: minimum 8 characters, not too common, not all digits, not similar to the username or email.
3.Input validation and sanitization: usernames are limited to letters, numbers and underscores; emails are normalised to lower case; duplicate usernames and emails are rejected case-insensitively. The ORM uses parameterised queries (prevents SQL injection), and the frontend writes server data with textContent (prevents XSS).
4.Generic login errors: a wrong password and an unknown email return the same message, so attackers can't discover which emails are registered.
5.Token lifetimes: access tokens last 15 minutes and refresh tokens one day. Refresh tokens rotate on use, and old ones are blacklisted.
6.Logout: blacklists the refresh token. The access token already issued stays valid until it expires (at most 15 minutes), which is why it is short-lived.
7.Rate limiting: 5 login attempts per minute and 10 registrations per hour, to slow brute-force attacks.
8.Protected by default: every API view requires authentication unless it is explicitly opened (register and login).
9.Token storage trade-off: tokens are kept in localStorage, which is simple but readable by any injected script. HttpOnly cookies protect against that but need CSRF protection. For production, use HTTPS, HttpOnly cookies and a strong SECRET_KEY.
10.Secrets: the database password and SECRET_KEY live in .env, which is excluded from Git.

Author
Ashlesha Katore