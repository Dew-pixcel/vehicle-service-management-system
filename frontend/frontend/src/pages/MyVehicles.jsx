import { useEffect, useState } from "react";
import API from "../services/api";

export default function MyVehicles() {
  const [vehicles, setVehicles] = useState([]);

  const [form, setForm] = useState({
    vehicle_no: "",
    brand: "",
    model: "",
    year: "",
  });

  useEffect(() => {
    fetchVehicles();
  }, []);

  const getToken = () => localStorage.getItem("token");

  const fetchVehicles = async () => {
    try {
      const res = await API.get("/api/my-vehicles", {
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });

      setVehicles(res.data);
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

  const addVehicle = async (e) => {
    e.preventDefault();

    try {
      await API.post("/api/add-vehicle", form, {
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });

      alert("Vehicle added successfully");

      setForm({
        vehicle_no: "",
        brand: "",
        model: "",
        year: "",
      });

      fetchVehicles();
    } catch (error) {
      alert("Failed to add vehicle");
      console.log(error);
    }
  };

  const deleteVehicle = async (id) => {
    try {
      await API.delete(`/api/delete-vehicle/${id}`, {
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });

      fetchVehicles();
    } catch (error) {
      alert("Failed to delete vehicle");
      console.log(error);
    }
  };

  return (
    <div className="page">
      <h1>My Vehicles</h1>

      <form className="vehicle-form" onSubmit={addVehicle}>
        <input
          name="vehicle_no"
          placeholder="Vehicle Number"
          value={form.vehicle_no}
          onChange={handleChange}
          required
        />

        <input
          name="brand"
          placeholder="Brand"
          value={form.brand}
          onChange={handleChange}
          required
        />

        <input
          name="model"
          placeholder="Model"
          value={form.model}
          onChange={handleChange}
          required
        />

        <input
          name="year"
          placeholder="Year"
          value={form.year}
          onChange={handleChange}
          required
        />

        <button type="submit">Add Vehicle</button>
      </form>

      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Vehicle No</th>
            <th>Brand</th>
            <th>Model</th>
            <th>Year</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {vehicles.map((vehicle) => (
            <tr key={vehicle.id}>
              <td>{vehicle.id}</td>
              <td>{vehicle.vehicle_no}</td>
              <td>{vehicle.brand}</td>
              <td>{vehicle.model}</td>
              <td>{vehicle.year}</td>
              <td>
                <button
                  className="danger-btn"
                  onClick={() => deleteVehicle(vehicle.id)}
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