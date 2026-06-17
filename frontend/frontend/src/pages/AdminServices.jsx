import { useEffect, useState } from "react";
import API from "../services/api";

export default function AdminServices() {
  const [services, setServices] = useState([]);

  const [form, setForm] = useState({
    service_name: "",
    description: "",
    price: "",
    image_url: "",
  });

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchServices();
  }, []);

  const getToken = () => localStorage.getItem("token");

  const fetchServices = async () => {
    try {
      const res = await API.get("/api/services");
      setServices(res.data);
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

  const resetForm = () => {
    setForm({
      service_name: "",
      description: "",
      price: "",
      image_url: "",
    });
    setEditId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await API.put(`/api/admin/update-service/${editId}`, form, {
          headers: { Authorization: `Bearer ${getToken()}` },
        });

        alert("Service updated successfully");
      } else {
        await API.post("/api/admin/add-service", form, {
          headers: { Authorization: `Bearer ${getToken()}` },
        });

        alert("Service added successfully");
      }

      resetForm();
      fetchServices();
    } catch (error) {
      alert("Operation failed");
      console.log(error);
    }
  };

  const handleEdit = (service) => {
    setEditId(service.id);

    setForm({
      service_name: service.service_name,
      description: service.description,
      price: service.price,
      image_url: service.image_url,
    });
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this service?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/api/admin/delete-service/${id}`, {
        headers: { Authorization: `Bearer ${getToken()}` },
      });

      alert("Service deleted successfully");
      fetchServices();
    } catch (error) {
      alert("Delete failed");
      console.log(error);
    }
  };

  return (
    <div className="page">
      <h1>Manage Services</h1>

      <form className="service-form" onSubmit={handleSubmit}>
        <input
          name="service_name"
          placeholder="Service Name"
          value={form.service_name}
          onChange={handleChange}
          required
        />

        <input
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          required
        />

        <input
          name="image_url"
          placeholder="Image URL"
          value={form.image_url}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          required
        />

        <button type="submit">
          {editId ? "Update Service" : "Add Service"}
        </button>

        {editId && (
          <button type="button" className="cancel-btn" onClick={resetForm}>
            Cancel Edit
          </button>
        )}
      </form>

      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Image</th>
            <th>Service</th>
            <th>Description</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {services.map((service) => (
            <tr key={service.id}>
              <td>{service.id}</td>
              <td>
                <img
                  src={service.image_url}
                  alt={service.service_name}
                  className="service-thumb"
                />
              </td>
              <td>{service.service_name}</td>
              <td>{service.description}</td>
              <td>Rs. {service.price}</td>
              <td>
                <button
                  className="edit-btn"
                  onClick={() => handleEdit(service)}
                >
                  Edit
                </button>

                <button
                  className="danger-btn"
                  onClick={() => handleDelete(service.id)}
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