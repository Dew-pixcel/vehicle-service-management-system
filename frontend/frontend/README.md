#  AutoCare - Vehicle Service Management System

A full-stack Vehicle Service Management System developed using React, Flask, MySQL, and JWT Authentication. The system allows customers to manage vehicles, book services online, track booking status, and enables administrators to manage users, services, and bookings through a secure dashboard.

##  Features

### Customer Features

* User Registration & Login
* JWT Authentication
* Profile Management
* Add Vehicle
* Delete Vehicle
* View My Vehicles
* Book Vehicle Services
* View My Bookings
* Cancel Bookings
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

##  Technologies Used

### Frontend

* React.js
* React Router DOM
* Axios
* CSS3

### Backend

* Python Flask
* JWT Authentication
* Flask-CORS

### Database

* MySQL

##  Database Tables

### Users

* id
* name
* email
* password
* phone
* role

### Vehicles

* id
* user_id
* vehicle_no
* brand
* model
* year

### Services

* id
* service_name
* description
* price
* image_url

### Bookings

* id
* user_id
* vehicle_id
* service_id
* booking_date
* status

##  Authentication

The application uses JWT (JSON Web Token) authentication for securing protected routes and API endpoints.

##  Installation

### Backend

```bash
cd backend

pip install -r requirements.txt

python app.py
```

### Frontend

```bash
cd frontend

npm install

npm run dev
```

##  API Endpoints

### Authentication

```http
POST /api/register
POST /api/login
```

### Vehicles

```http
GET /api/vehicles
POST /api/add-vehicle
DELETE /api/delete-vehicle/<id>
```

### Bookings

```http
POST /api/book-service
GET /api/my-bookings
DELETE /api/cancel-booking/<id>
```

### Admin

```http
GET /api/admin/users
GET /api/admin/bookings
PUT /api/admin/update-booking-status/<id>
DELETE /api/admin/delete-user/<id>
```

### Services

```http
GET /api/services
POST /api/admin/add-service
PUT /api/admin/update-service/<id>
DELETE /api/admin/delete-service/<id>
```

##  Screenshots

* Home Page
* Login Page
* Services Page
* My Vehicles
* Book Service
* My Bookings
* Admin Dashboard
* Manage Services

##  Developer

Dewmi Punsara

BSc Software Engineering

AIBS Campus

##  License

This project was developed for educational and portfolio purposes.
