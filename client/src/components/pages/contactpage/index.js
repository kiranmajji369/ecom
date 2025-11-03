import React from "react";
import "./index.css";

const Contact = () => {
  return (
    <div className="contact-page-wrapper">
      {/* Hero Section */}
      <section className="contact-hero-section">
        <div className="contact-hero-overlay">
          <h1 className="contact-hero-title">Get in Touch</h1>
          <p className="contact-hero-description">
            Have questions or need help? Our support team is always here to assist you.
          </p>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="contact-info-section">
        <div className="contact-info-container">
          <div className="contact-info-card">
            <h2 className="contact-info-title">Our Office</h2>
            <p className="contact-info-text">123 Market Street, Bengaluru, India</p>
          </div>
          <div className="contact-info-card">
            <h2 className="contact-info-title">Email Us</h2>
            <p className="contact-info-text">support@shopease.com</p>
          </div>
          <div className="contact-info-card">
            <h2 className="contact-info-title">Call Us</h2>
            <p className="contact-info-text">+91 98765 43210</p>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="contact-form-section">
        <div className="contact-form-container">
          <h2 className="contact-form-heading">Send Us a Message</h2>
          <form className="contact-form">
            <input
              type="text"
              placeholder="Your Name"
              className="contact-form-input contact-input-name"
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              className="contact-form-input contact-input-email"
              required
            />
            <textarea
              placeholder="Your Message"
              rows="5"
              className="contact-form-textarea contact-input-message"
              required
            ></textarea>
            <button type="submit" className="contact-form-button">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Map Section */}
      <section className="contact-map-section">
        <iframe
          title="Store Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.0037757805365!2d77.5946!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1678e6b0b6e9%3A0x2cd1a09e41f5d9a!2sBengaluru!5e0!3m2!1sen!2sin!4v161234567890"
          width="100%"
          height="400"
          allowFullScreen=""
          loading="lazy"
          className="contact-map-frame"
        ></iframe>
      </section>

      {/* Footer */}
      {/* <footer className="contact-footer-section">
        <p className="contact-footer-text">
          © {new Date().getFullYear()} ShopEase. All rights reserved.
        </p>
      </footer> */}
    </div>
  );
};

export default Contact;
