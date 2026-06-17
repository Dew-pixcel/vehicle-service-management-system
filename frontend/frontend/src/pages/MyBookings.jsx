import { useEffect, useState } from "react";
import API from "../services/api";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetchBookings();
  }, []);

  const getToken = () => localStorage.getItem("token");

  const fetchBookings = async () => {
    try {
      const res = await API.get("/api/my-bookings", {
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });

      setBookings(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const cancelBooking = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/api/cancel-booking/${id}`, {
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });

      alert("Booking cancelled successfully");
      fetchBookings();
    } catch (error) {
      alert("Failed to cancel booking");
      console.log(error);
    }
  };

  return (
    <div className="page">
      <h1>My Bookings</h1>

      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Vehicle</th>
            <th>Service</th>
            <th>Date</th>
            <th>Status</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {bookings.map((booking) => (
            <tr key={booking.id}>
              <td>{booking.id}</td>
              <td>
                {booking.vehicle_no} - {booking.brand} {booking.model}
              </td>
              <td>{booking.service_name}</td>
              <td>{booking.booking_date}</td>
              <td>{booking.status}</td>
              <td>Rs. {booking.price}</td>
              <td>
                <button
                  className="danger-btn"
                  onClick={() => cancelBooking(booking.id)}
                >
                  Cancel
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}