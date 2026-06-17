import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-badge">Premium Vehicle Care Platform</span>

          <h1>Smart Vehicle Service Management Made Simple</h1>

          <p>
            Book trusted vehicle services online, manage your vehicles, track
            bookings, and receive real-time service updates through one modern
            platform.
          </p>

          <div className="hero-buttons">
            <Link to="/book-service" className="primary-btn">
              Book Service
            </Link>
            <Link to="/services" className="secondary-btn">
              Explore Services
            </Link>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=80"
            alt="Vehicle Service"
          />
        </div>
      </section>

      <section className="features-section">
        <h2>Why Choose AutoCare?</h2>

        <div className="features-grid">
          <div className="feature-card">
            <h3>Certified Technicians</h3>
            <p>Experienced professionals handle every service carefully.</p>
          </div>

          <div className="feature-card">
            <h3>Easy Online Booking</h3>
            <p>Book services anytime with a simple and fast process.</p>
          </div>

          <div className="feature-card">
            <h3>Live Status Tracking</h3>
            <p>Track booking status from pending to completion.</p>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div>
          <h2>1500+</h2>
          <p>Happy Customers</p>
        </div>

        <div>
          <h2>500+</h2>
          <p>Vehicles Serviced</p>
        </div>

        <div>
          <h2>98%</h2>
          <p>Customer Satisfaction</p>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to service your vehicle?</h2>
        <p>Join AutoCare and manage your vehicle service journey digitally.</p>
        <Link to="/register" className="primary-btn">
          Get Started
        </Link>
      </section>
    </div>
  );
}