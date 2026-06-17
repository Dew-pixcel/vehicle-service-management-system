import { useEffect, useState } from "react";
import API from "../services/api";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetchAdminData();
  }, []);

  const getToken = () => localStorage.getItem("token");

  const fetchAdminData = async () => {
    try {
      const usersRes = await API.get("/api/admin/users", {
        headers: { Authorization: `Bearer ${getToken()}` },
      });

      const bookingsRes = await API.get("/api/admin/bookings", {
        headers: { Authorization: `Bearer ${getToken()}` },
      });

      setUsers(usersRes.data);
      setBookings(bookingsRes.data);
    } catch (error) {
      console.log(error);
      alert("Failed to load admin data");
    }
  };

  const updateStatus = async (bookingId, newStatus) => {
    try {
      await API.put(
        `/api/admin/update-booking-status/${bookingId}`,
        { status: newStatus },
        {
          headers: { Authorization: `Bearer ${getToken()}` },
        }
      );

      alert("Booking status updated");
      fetchAdminData();
    } catch (error) {
      alert("Failed to update status");
      console.log(error);
    }
  };

  const deleteUser = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/api/admin/delete-user/${id}`, {
        headers: { Authorization: `Bearer ${getToken()}` },
      });

      alert("User deleted successfully");
      fetchAdminData();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete user");
      console.log(error);
    }
  };

  const totalVehicles = new Set(bookings.map((b) => b.vehicle_no)).size;
  const pendingBookings = bookings.filter((b) => b.status === "Pending").length;
  const confirmedBookings = bookings.filter(
    (b) => b.status === "Confirmed"
  ).length;

  return (
    <div className="page">
      <h1>Admin Dashboard</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Users</h3>
          <p>{users.length}</p>
        </div>

        <div className="stat-card">
          <h3>Total Bookings</h3>
          <p>{bookings.length}</p>
        </div>

        <div className="stat-card">
          <h3>Total Vehicles</h3>
          <p>{totalVehicles}</p>
        </div>

        <div className="stat-card">
          <h3>Pending</h3>
          <p>{pendingBookings}</p>
        </div>

        <div className="stat-card">
          <h3>Confirmed</h3>
          <p>{confirmedBookings}</p>
        </div>
      </div>

      <h2 style={{ marginTop: "35px" }}>Recent Bookings</h2>

      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Email</th>
            <th>Vehicle</th>
            <th>Service</th>
            <th>Date</th>
            <th>Status</th>
            <th>Update</th>
          </tr>
        </thead>

        <tbody>
          {bookings.map((booking) => (
            <tr key={booking.id}>
              <td>{booking.id}</td>
              <td>{booking.name}</td>
              <td>{booking.email}</td>
              <td>{booking.vehicle_no}</td>
              <td>{booking.service_name}</td>
              <td>{booking.booking_date}</td>
              <td>{booking.status}</td>
              <td>
                <select
                  className="status-select"
                  value={booking.status}
                  onChange={(e) => updateStatus(booking.id, e.target.value)}
                >
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 style={{ marginTop: "35px" }}>Manage Users</h2>

      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Role</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.phone}</td>
              <td>{user.role}</td>
              <td>
                <button
                  className="danger-btn"
                  onClick={() => deleteUser(user.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}