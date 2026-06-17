import { useEffect, useState } from "react";
import API from "../services/api";

export default function BookService() {
  const [vehicles, setVehicles] = useState([]);
  const [services, setServices] = useState([]);

  const [form, setForm] = useState({
    vehicle_id: "",
    service_id: "",
    booking_date: "",
  });

  useEffect(() => {
    fetchData();
  }, []);

  const getToken = () => localStorage.getItem("token");

  const fetchData = async () => {
    try {
      const vehicleRes = await API.get("/api/my-vehicles", {
        headers: { Authorization: `Bearer ${getToken()}` },
      });

      const serviceRes = await API.get("/api/services");

      setVehicles(vehicleRes.data);
      setServices(serviceRes.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const createBooking = async (e) => {
    e.preventDefault();

    try {
      await API.post("/api/book-service", form, {
        headers: { Authorization: `Bearer ${getToken()}` },
      });

      alert("Booking created successfully");

      setForm({
        vehicle_id: "",
        service_id: "",
        booking_date: "",
      });
    } catch (error) {
      alert("Failed to create booking");
      console.log(error);
    }
  };

  return (
    <div className="page">
      <h1>Book Service</h1>

      <form className="booking-form" onSubmit={createBooking}>
        <select
          name="vehicle_id"
          value={form.vehicle_id}
          onChange={handleChange}
          required
        >
          <option value="">Select Vehicle</option>
          {vehicles.map((vehicle) => (
            <option key={vehicle.id} value={vehicle.id}>
              {vehicle.vehicle_no} - {vehicle.brand} {vehicle.model}
            </option>
          ))}
        </select>

        <select
          name="service_id"
          value={form.service_id}
          onChange={handleChange}
          required
        >
          <option value="">Select Service</option>
          {services.map((service) => (
            <option key={service.id} value={service.id}>
              {service.service_name} - Rs. {service.price}
            </option>
          ))}
        </select>

        <input
          type="date"
          name="booking_date"
          value={form.booking_date}
          onChange={handleChange}
          required
        />

        <button type="submit">Confirm Booking</button>
      </form>
    </div>
  );
}