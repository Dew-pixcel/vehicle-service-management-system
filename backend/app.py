from flask import Flask, jsonify, request
from flask_cors import CORS
from db import get_db_connection
from functools import wraps
import bcrypt
import jwt
import datetime
import os
from dotenv import load_dotenv


load_dotenv()

app = Flask(__name__)
CORS(app)

JWT_SECRET = os.getenv("JWT_SECRET")

def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get("Authorization")

        if not token:
            return jsonify({"message": "Token is missing"}), 401

        try:
            token = token.split(" ")[1]
            data = jwt.decode(token, JWT_SECRET, algorithms=["HS256"])
            current_user_id = data["user_id"]
            current_user_role = data["role"]

        except Exception:
            return jsonify({"message": "Invalid token"}), 401

        return f(current_user_id, current_user_role, *args, **kwargs)

    return decorated

def admin_required(f):

    @wraps(f)
    def decorated(*args, **kwargs):

        token = request.headers.get("Authorization")

        if not token:
            return jsonify({"message": "Token Missing"}), 401

        try:

            token = token.split(" ")[1]

            data = jwt.decode(
                token,
                JWT_SECRET,
                algorithms=["HS256"]
            )

            if data["role"] != "admin":
                return jsonify({
                    "message": "Admin Access Only"
                }), 403

            user_id = data["user_id"]
            role = data["role"]

        except Exception:
            return jsonify({
                "message": "Invalid Token"
            }), 401

        return f(
            user_id,
            role,
            *args,
            **kwargs
        )

    return decorated

@app.route("/api/admin/users", methods=["GET"])
@admin_required
def admin_users(user_id, role):

    try:

        conn = get_db_connection()

        cursor = conn.cursor(dictionary=True)

        cursor.execute("""
            SELECT
            id,
            name,
            email,
            phone,
            role,
            created_at
            FROM users
            ORDER BY id DESC
        """)

        users = cursor.fetchall()

        cursor.close()
        conn.close()

        return jsonify(users)

    except Exception as e:

        return jsonify({
            "error": str(e)
        }), 500
        
@app.route("/api/admin/bookings", methods=["GET"])
@admin_required
def admin_bookings(user_id, role):

    try:

        conn = get_db_connection()

        cursor = conn.cursor(dictionary=True)

        cursor.execute("""
            SELECT
            bookings.id,
            bookings.booking_date,
            bookings.status,
            users.name,
            users.email,
            vehicles.vehicle_no,
            services.service_name
            FROM bookings
            JOIN users
            ON bookings.user_id = users.id
            JOIN vehicles
            ON bookings.vehicle_id = vehicles.id
            JOIN services
            ON bookings.service_id = services.id
            ORDER BY bookings.id DESC
        """)

        bookings = cursor.fetchall()

        cursor.close()
        conn.close()

        return jsonify(bookings)

    except Exception as e:

        return jsonify({
            "error": str(e)
        }), 500
        
@app.route("/api/admin/update-booking-status/<int:booking_id>", methods=["PUT"])
@admin_required
def update_booking_status(user_id, role, booking_id):
    try:
        data = request.json
        status = data["status"]

        allowed_status = ["Pending", "Confirmed", "In Service", "In Progress", "Completed", "Cancelled"]

        if status not in allowed_status:
            return jsonify({"message": "Invalid status"}), 400

        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute(
            """
            UPDATE bookings
            SET status=%s
            WHERE id=%s
            """,
            (status, booking_id)
        )

        conn.commit()
        cursor.close()
        conn.close()

        return jsonify({
            "message": "Booking Status Updated Successfully"
        }), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500
    
@app.route("/api/admin/delete-user/<int:user_id_to_delete>", methods=["DELETE"])
@admin_required
def admin_delete_user(user_id, role, user_id_to_delete):
    try:
        if user_id == user_id_to_delete:
            return jsonify({
                "message": "Admin cannot delete own account"
            }), 400

        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute(
            "DELETE FROM users WHERE id=%s",
            (user_id_to_delete,)
        )

        conn.commit()
        cursor.close()
        conn.close()

        return jsonify({
            "message": "User Deleted Successfully"
        }), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500
    
@app.route("/api/admin/add-service", methods=["POST"])
@admin_required
def admin_add_service(user_id, role):
    try:
        data = request.json

        service_name = data["service_name"]
        description = data["description"]
        price = data["price"]
        image_url = data["image_url"]

        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute(
            """
            INSERT INTO services
            (service_name, description, price, image_url)
            VALUES (%s, %s, %s, %s)
            """,
            (service_name, description, price, image_url)
        )

        conn.commit()
        cursor.close()
        conn.close()

        return jsonify({"message": "Service Added Successfully"}), 201

    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/api/admin/update-service/<int:service_id>", methods=["PUT"])
@admin_required
def admin_update_service(user_id, role, service_id):
    try:
        data = request.json

        service_name = data["service_name"]
        description = data["description"]
        price = data["price"]
        image_url = data["image_url"]

        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute(
            """
            UPDATE services
            SET service_name=%s,
                description=%s,
                price=%s,
                image_url=%s
            WHERE id=%s
            """,
            (service_name, description, price, image_url, service_id)
        )

        conn.commit()
        cursor.close()
        conn.close()

        return jsonify({"message": "Service Updated Successfully"}), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/api/admin/delete-service/<int:service_id>", methods=["DELETE"])
@admin_required
def admin_delete_service(user_id, role, service_id):
    try:
        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute(
            "DELETE FROM services WHERE id=%s",
            (service_id,)
        )

        conn.commit()
        cursor.close()
        conn.close()

        return jsonify({"message": "Service Deleted Successfully"}), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/api/profile", methods=["GET"])
@token_required
def profile(user_id, role):
    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)

        cursor.execute(
            "SELECT id, name, email, phone, role, created_at FROM users WHERE id=%s",
            (user_id,)
        )

        user = cursor.fetchone()

        cursor.close()
        conn.close()

        return jsonify(user), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500
    
@app.route("/api/services", methods=["GET"])
def get_services():
    try:

        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)

        cursor.execute(
            """
            SELECT *
            FROM services
            ORDER BY id DESC
            """
        )

        services = cursor.fetchall()

        cursor.close()
        conn.close()

        return jsonify(services)

    except Exception as e:

        return jsonify({
            "error": str(e)
        }), 500
        
@app.route("/api/book-service", methods=["POST"])
@token_required
def book_service(user_id, role):

    try:

        data = request.json

        vehicle_id = data["vehicle_id"]
        service_id = data["service_id"]
        booking_date = data["booking_date"]

        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute(
            """
            INSERT INTO bookings
            (
                user_id,
                vehicle_id,
                service_id,
                booking_date
            )
            VALUES
            (
                %s,
                %s,
                %s,
                %s
            )
            """,
            (
                user_id,
                vehicle_id,
                service_id,
                booking_date
            )
        )

        conn.commit()

        booking_id = cursor.lastrowid

        cursor.close()
        conn.close()

        return jsonify({
            "message": "Booking Created Successfully",
            "booking_id": booking_id
        }), 201

    except Exception as e:

        return jsonify({
            "error": str(e)
        }), 500
        
@app.route("/api/my-bookings", methods=["GET"])
@token_required
def my_bookings(user_id, role):
    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)

        cursor.execute(
            """
            SELECT 
                bookings.id,
                bookings.booking_date,
                bookings.status,
                bookings.created_at,
                vehicles.vehicle_no,
                vehicles.brand,
                vehicles.model,
                services.service_name,
                services.price
            FROM bookings
            JOIN vehicles ON bookings.vehicle_id = vehicles.id
            JOIN services ON bookings.service_id = services.id
            WHERE bookings.user_id = %s
            ORDER BY bookings.id DESC
            """,
            (user_id,)
        )

        bookings = cursor.fetchall()

        cursor.close()
        conn.close()

        return jsonify(bookings), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500
    
@app.route("/api/cancel-booking/<int:booking_id>", methods=["DELETE"])
@token_required
def cancel_booking(user_id, role, booking_id):

    try:

        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute(
            """
            DELETE FROM bookings
            WHERE id=%s
            AND user_id=%s
            """,
            (booking_id, user_id)
        )

        conn.commit()

        cursor.close()
        conn.close()

        return jsonify({
            "message": "Booking Cancelled Successfully"
        })

    except Exception as e:

        return jsonify({
            "error": str(e)
        }), 500
        
@app.route("/api/add-vehicle", methods=["POST"])
@token_required
def add_vehicle(user_id, role):

    try:

        data = request.json

        vehicle_no = data["vehicle_no"]
        brand = data["brand"]
        model = data["model"]
        year = data["year"]

        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute(
            """
            INSERT INTO vehicles
            (
                user_id,
                vehicle_no,
                brand,
                model,
                year
            )
            VALUES
            (
                %s,
                %s,
                %s,
                %s,
                %s
            )
            """,
            (
                user_id,
                vehicle_no,
                brand,
                model,
                year
            )
        )

        conn.commit()

        cursor.close()
        conn.close()

        return jsonify({
            "message": "Vehicle Added Successfully"
        }), 201

    except Exception as e:

        return jsonify({
            "error": str(e)
        }), 500
        
@app.route("/api/my-vehicles", methods=["GET"])
@token_required
def my_vehicles(user_id, role):

    try:

        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)

        cursor.execute(
            """
            SELECT *
            FROM vehicles
            WHERE user_id=%s
            ORDER BY id DESC
            """,
            (user_id,)
        )

        vehicles = cursor.fetchall()

        cursor.close()
        conn.close()

        return jsonify(vehicles)

    except Exception as e:

        return jsonify({
            "error": str(e)
        }), 500
        
@app.route("/api/delete-vehicle/<int:vehicle_id>", methods=["DELETE"])
@token_required
def delete_vehicle(user_id, role, vehicle_id):

    try:

        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute(
            """
            DELETE FROM vehicles
            WHERE id=%s
            AND user_id=%s
            """,
            (vehicle_id, user_id)
        )

        conn.commit()

        cursor.close()
        conn.close()

        return jsonify({
            "message": "Vehicle Deleted Successfully"
        })

    except Exception as e:

        return jsonify({
            "error": str(e)
        }), 500

@app.route("/")
def home():
    return jsonify({
        "message": "Vehicle Service API Running Successfully"
    })


@app.route("/api/test-db")
def test_db():
    try:
        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute("SELECT DATABASE();")
        result = cursor.fetchone()

        cursor.close()
        conn.close()

        return jsonify({
            "database": result[0],
            "status": "Connected Successfully"
        })

    except Exception as e:
        return jsonify({
            "error": str(e)
        }), 500


# ==========================
# REGISTER
# ==========================
@app.route("/api/register", methods=["POST"])
def register():
    try:
        data = request.json

        name = data["name"]
        email = data["email"]
        password = data["password"]
        phone = data["phone"]

        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)

        # Check existing email
        cursor.execute(
            "SELECT * FROM users WHERE email=%s",
            (email,)
        )

        existing_user = cursor.fetchone()

        if existing_user:
            cursor.close()
            conn.close()

            return jsonify({
                "message": "Email already exists"
            }), 400

        # Hash password
        hashed_password = bcrypt.hashpw(
            password.encode("utf-8"),
            bcrypt.gensalt()
        )

        cursor.execute(
            """
            INSERT INTO users
            (name, email, password, phone)
            VALUES (%s, %s, %s, %s)
            """,
            (
                name,
                email,
                hashed_password.decode("utf-8"),
                phone
            )
        )

        conn.commit()

        cursor.close()
        conn.close()

        return jsonify({
            "message": "User Registered Successfully"
        }), 201

    except Exception as e:
        return jsonify({
            "error": str(e)
        }), 500


# ==========================
# LOGIN
# ==========================
@app.route("/api/login", methods=["POST"])
def login():
    try:
        data = request.json

        email = data["email"]
        password = data["password"]

        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)

        cursor.execute(
            "SELECT * FROM users WHERE email=%s",
            (email,)
        )

        user = cursor.fetchone()

        cursor.close()
        conn.close()

        if not user:
            return jsonify({
                "message": "User Not Found"
            }), 404

        # Check password
        if not bcrypt.checkpw(
            password.encode("utf-8"),
            user["password"].encode("utf-8")
        ):
            return jsonify({
                "message": "Invalid Password"
            }), 401

        # Generate JWT Token
        token = jwt.encode(
            {
                "user_id": user["id"],
                "email": user["email"],
                "role": user["role"],
                "exp": datetime.datetime.utcnow() + datetime.timedelta(days=1)
            },
            JWT_SECRET,
            algorithm="HS256"
        )

        return jsonify({
            "message": "Login Successful",
            "token": token,
            "user": {
                "id": user["id"],
                "name": user["name"],
                "email": user["email"],
                "role": user["role"]
            }
        }), 200

    except Exception as e:
        return jsonify({
            "error": str(e)
        }), 500


if __name__ == "__main__":
    app.run(debug=True)
