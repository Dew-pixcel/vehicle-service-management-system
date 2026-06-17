import { useEffect, useState } from "react";
import API from "../services/api";

export default function Services() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const res = await API.get("/api/services");
      setServices(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="page">
      <h1>Services</h1>

      {services.map((service) => (
        <div
          key={service.id}
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            marginTop: "20px",
          }}
        >
          <h3>{service.service_name}</h3>

          <img
            src={service.image_url}
            alt=""
            width="250"
          />

          <p>{service.description}</p>

          <h4>Rs. {service.price}</h4>
        </div>
      ))}
    </div>
  );
}