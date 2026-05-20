import React, { useState } from "react";
import "./App.css";

import {
  FaPhoneAlt,
  FaWhatsapp,
  FaCheckCircle,
  FaStar,
  FaArrowLeft,
  FaArrowRight
} from "react-icons/fa";

/* SERVICE IMAGES */
import kitchenImg from "./images/kitchen.jpg";
import wardrobeImg from "./images/wardrobe.jpg";
import tvImg from "./images/tvunit.jpg";
import ceilingImg from "./images/ceiling.jpg";
import lightingImg from "./images/lighting.jpg";
import bedroomImg from "./images/bedroom.jpg";

/* GALLERY IMAGES */
import gallery1 from "./images/gallery1.jpg";
import gallery2 from "./images/gallery2.jpg";
import gallery3 from "./images/gallery3.jpg";

function App() {
  const galleryImages = [gallery1, gallery2, gallery3];

  const [currentImage, setCurrentImage] = useState(0);

  const nextImage = () => {
    setCurrentImage(
      currentImage === galleryImages.length - 1 ? 0 : currentImage + 1
    );
  };

  const prevImage = () => {
    setCurrentImage(
      currentImage === 0 ? galleryImages.length - 1 : currentImage - 1
    );
  };

  return (
    <div className="App">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo-section">
          <img src="/logo.png" alt="logo" className="logo-img" />
          <h2>Dream-Wood Interiors</h2>
        </div>

        <div className="nav-links">
          <a href="#services">Services</a>
          <a href="#packages">Packages</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="nav-buttons">
          <a
            href="https://wa.me/919445305300"
            className="whatsapp-btn-nav"
          >
            <FaWhatsapp /> WhatsApp
          </a>

          <a href="tel:9445305300" className="call-btn">
            <FaPhoneAlt /> Call Now
          </a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-overlay">
          <div className="hero-content">
            <p className="hero-tag">Premium Interior Design • Chennai</p>

            <h1>
              Smart Interiors.
              <span> Designed & Delivered.</span>
            </h1>

            <p className="hero-description">
              Complete home interiors for flats, villas and apartments with
              premium materials, fixed pricing and on-time delivery.
            </p>

            <div className="hero-buttons">
              <a
                href="https://wa.me/919445305300"
                className="whatsapp-main"
              >
                Get Free Consultation
              </a>

              <a href="#packages" className="package-btn">
                View Packages
              </a>
            </div>

            <div className="hero-stats">
              <div>
                <h2>500+</h2>
                <p>Projects Completed</p>
              </div>

              <div>
                <h2>100%</h2>
                <p>Client Satisfaction</p>
              </div>

              <div>
                <h2>10 Years</h2>
                <p>Warranty</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section" id="services">
        <h2>Our Services</h2>

        <div className="service-grid">
          <div className="service-card">
            <img src={kitchenImg} alt="Kitchen" />
            <h3>Modular Kitchen</h3>
          </div>

          <div className="service-card">
            <img src={wardrobeImg} alt="Wardrobe" />
            <h3>Wardrobes</h3>
          </div>

          <div className="service-card">
            <img src={tvImg} alt="TV Unit" />
            <h3>TV Units</h3>
          </div>

          <div className="service-card">
            <img src={ceilingImg} alt="False Ceiling" />
            <h3>False Ceiling</h3>
          </div>

          <div className="service-card">
            <img src={lightingImg} alt="Lighting" />
            <h3>Lighting</h3>
          </div>

          <div className="service-card">
            <img src={bedroomImg} alt="Bedroom" />
            <h3>Bedroom Interiors</h3>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section why-section">
        <h2>Why Choose Dream-Wood Interiors</h2>

        <div className="why-grid">
          {[
            "Fixed Pricing",
            "Premium Materials",
            "On-Time Delivery",
            "10 Year Warranty",
            "3D Design Support",
            "End-to-End Execution"
          ].map((item, index) => (
            <div className="why-card" key={index}>
              <FaCheckCircle />
              <h3>{item}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* PACKAGES */}
      <section className="section" id="packages">
        <h2>Our Packages</h2>

        <div className="package-grid">
          <div className="package-card">
            <h3>2BHK Essential</h3>
            <h1>₹3.5L</h1>
            <p>30-35 Days</p>
          </div>

          <div className="package-card featured">
            <h3>2BHK Premium</h3>
            <h1>₹5.5L</h1>
            <p>40-45 Days</p>
          </div>

          <div className="package-card">
            <h3>3BHK Smart</h3>
            <h1>₹7.5L</h1>
            <p>45-60 Days</p>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="section" id="gallery">
        <h2>Our Work</h2>

        <div className="gallery-slider">
          <button onClick={prevImage}>
            <FaArrowLeft />
          </button>

          <img
            src={galleryImages[currentImage]}
            alt="gallery"
          />

          <button onClick={nextImage}>
            <FaArrowRight />
          </button>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section">
        <h2>What Our Clients Say</h2>

        <div className="testimonial-grid">
          {[1, 2, 3].map((item) => (
            <div className="testimonial-card" key={item}>
              <div className="stars">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>

              <p>
                Dream-Wood transformed our home beautifully.
                Excellent quality and timely completion.
              </p>

              <h4>Happy Client {item}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="section process-section">
        <h2>Our Process</h2>

        <div className="process-grid">
          {[
            "Consultation",
            "Site Visit",
            "Design",
            "Quotation",
            "Execution",
            "Handover"
          ].map((item, index) => (
            <div className="process-card" key={index}>
              <span>{index + 1}</span>
              <h3>{item}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section" id="contact">
        <div className="contact-left">
          <h2>Let’s Build Your Dream Home</h2>

          <p>
            Get free consultation, design ideas and pricing estimate.
          </p>

          <div className="contact-details">
            <p>📍 Redhills, Chennai</p>
            <p>📞 +91 94453 05300</p>
            <p>✉ dreamwoodinteriors@gmail.com</p>
          </div>
        </div>

        <div className="contact-right">
          <input type="text" placeholder="Your Name" />
          <input type="text" placeholder="Phone Number" />
          <input type="text" placeholder="Location" />
          <textarea placeholder="Project Details"></textarea>

          <button>Book Free Consultation</button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <h2>Dream-Wood Interiors</h2>
        <p>Your Dream Space, Our Passion</p>
        <p>Redhills, Chennai | +91 94453 05300</p>
      </footer>
    </div>
  );
}

export default App;