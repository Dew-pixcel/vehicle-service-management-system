#  AutoCare - Vehicle Service Management System

##  Overview

AutoCare is a full-stack Vehicle Service Management System developed using React, Flask, MySQL, and JWT Authentication. The system allows customers to manage vehicles, book services online, track booking status, and download service invoices. Administrators can manage services, users, and customer bookings through a dedicated dashboard.

---

##  Features

### Customer Features

* User Registration & Login
* JWT Authentication
* Profile Management
* Add Vehicles
* Delete Vehicles
* Book Vehicle Services
* View My Bookings
* Cancel Bookings
* Download PDF Invoices
* Track Booking Status

### Admin Features

* Admin Dashboard
* View All Users
* Delete Users
* View All Bookings
* Update Booking Status
* Manage Services

  * Add Service
  * Edit Service
  * Delete Service

---

##  Technologies Used

### Frontend

* React.js
* React Router DOM
* Axios
* CSS3

### Backend

* Flask
* JWT Authentication
* Flask-CORS

### Database

* MySQL

### PDF Generation

* ReportLab

---

##  Project Structure

vehicle-service-system

├── backend

├── frontend

├── README.md

└── .gitignore

---

##  Installation

### Backend

```bash
cd backend
pip install -r requirements.txt
python app.py
```

### Frontend

```bash
cd frontend/frontend
npm install
npm run dev
```

---

##  Authentication

The system uses JWT (JSON Web Token) authentication to secure protected routes and APIs.

---

##  Developer

**Dew Punsara**

BSc Software Engineering

AIBS Campus

---

##  License

This project was developed for educational and portfolio purposes.
