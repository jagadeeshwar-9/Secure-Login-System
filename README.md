Password Strength Analyzer

Overview

The Password Strength Analyzer is a full-stack web application developed using Node.js, Express.js, MongoDB Atlas, EJS, and bcrypt. The application evaluates the strength of user passwords based on security rules and provides suggestions to create stronger passwords. It securely stores passwords using bcrypt hashing, preventing plain-text storage.
The system also includes an Admin Dashboard for monitoring password statistics, searching password history, exporting records as CSV files, and managing stored password data.

Features

Password strength analysis
Live password strength checker
Password score calculation
Password improvement suggestions
Strong password generator
Show/Hide password option
Secure password hashing using bcrypt
Prevents password reuse
Password history
Search password history by strength
Export password history as CSV
Admin Login
Admin Dashboard
Password statistics chart
Delete all password history
Responsive user interface

Technologies Used

Node.js
Express.js
MongoDB Atlas
Mongoose
EJS
JavaScript
HTML5
CSS3
bcrypt
Chart.js
json2csv

How It Works

The user enters a password.
The application checks:
Password length
Uppercase letters
Lowercase letters
Numbers
Special characters
A password strength score is calculated.
Suggestions are displayed if the password is weak.
The password is securely hashed using bcrypt.
Duplicate passwords are detected and rejected.
Password history is stored in MongoDB.
The Admin Dashboard displays password statistics and charts.
Password history can be exported as a CSV file.

Security Features

Password hashing using bcrypt
Password reuse detection
MongoDB secure storage
No plain-text password storage
Password history management

Future Enhancements

User authentication
Two-Factor Authentication (2FA)
Email notifications
Password expiry reminders
AI-based password recommendations
Dark mode
Password breach detection
OTP verification

Author

Jagadeeshwar
