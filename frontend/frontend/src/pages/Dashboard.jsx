import { useEffect, useState } from "react";
import API from "../services/api";

export default function Dashboard() {
  const [vehicles, setVehicles] = useState([]);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const token = localStorage.getItem("token");

    try {
      const vehicleRes = await API.get("/api/my-vehicles", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const bookingRes = await API.get("/api/my-bookings", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setVehicles(vehicleRes.data);
      setBookings(bookingRes.data);

    } catch (error) {
      console.log(error);
    }
  };

  const pending = bookings.filter(
    (b) => b.status === "Pending"
  ).length;

  const confirmed = bookings.filter(
    (b) => b.status === "Confirmed"
  ).length;

  return (
    <div className="page">
      <h1>Customer Dashboard</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Vehicles</h3>
          <p>{vehicles.length}</p>
        </div>

        <div className="stat-card">
          <h3>Total Bookings</h3>
          <p>{bookings.length}</p>
        </div>

        <div className="stat-card">
          <h3>Pending</h3>
          <p>{pending}</p>
        </div>

        <div className="stat-card">
          <h3>Confirmed</h3>
          <p>{confirmed}</p>
        </div>
      </div>

      <h2 style={{ marginTop: "40px" }}>
        Recent Bookings
      </h2>

      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Vehicle</th>
            <th>Service</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {bookings.map((booking) => (
            <tr key={booking.id}>
              <td>{booking.id}</td>
              <td>{booking.vehicle_no}</td>
              <td>{booking.service_name}</td>
              <td>{booking.booking_date}</td>
              <td>{booking.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}