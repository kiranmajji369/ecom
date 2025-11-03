import React from "react";
import "./index.css";

const About = () => {
  return (
    <div className="about-page-wrapper">
      {/* Hero Section */}
      <section className="about-hero-section">
        <div className="about-hero-overlay">
          <h1 className="about-hero-title">About Our Store</h1>
          <p className="about-hero-description">
            Discover the best shopping experience with top-quality products, trusted brands, 
            and unbeatable deals — all in one place.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="about-mission-section">
        <div className="about-mission-container">
          <img
            src="https://images.unsplash.com/photo-1563013544-824ae1b704d3"
            alt="Our Mission"
            className="about-mission-image"
          />
          <div className="about-mission-text">
            <h2 className="about-mission-title">Our Mission</h2>
            <p className="about-mission-description">
              Our goal is to make online shopping simple, safe, and enjoyable. We offer a 
              curated selection of products that combine style, quality, and value for our 
              customers. From fashion to electronics, we bring everything you love to your doorstep.
            </p>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="about-vision-section">
        <div className="about-vision-container">
          <div className="about-vision-text">
            <h2 className="about-vision-title">Our Vision</h2>
            <p className="about-vision-description">
              We aim to redefine online shopping by offering a seamless user experience 
              powered by innovation, trust, and customer satisfaction. Our team works 
              continuously to improve every part of your shopping journey.
            </p>
          </div>
          <img
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8ZSUyMGNvbW1lcmNlfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500"
            alt="Our Vision"
            className="about-vision-image"
          />
        </div>
      </section>

      {/* Team Section */}
      <section className="about-team-section">
        <h2 className="about-team-heading">Meet Our Team</h2>
        <div className="about-team-container">
          <div className="about-team-card">
            <img
              src="https://images.unsplash.com/photo-1558222218-b7b54eede3f3?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGNlb3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500"
              alt="John Doe"
              className="about-team-image"
            />
            <h3 className="about-team-name">John Doe</h3>
            <p className="about-team-role">Founder & CEO</p>
          </div>

          <div className="about-team-card">
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2VvfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500"
              alt="Jane Smith"
              className="about-team-image"
            />
            <h3 className="about-team-name">Jane Smith</h3>
            <p className="about-team-role">Marketing Head</p>
          </div>

          <div className="about-team-card">
            <img
              src="https://images.unsplash.com/flagged/photo-1553642618-de0381320ff3?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGNlb3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500"
              alt="Mike Johnson"
              className="about-team-image"
            />
            <h3 className="about-team-name">Mike Johnson</h3>
            <p className="about-team-role">Product Designer</p>
          </div>
        </div>
      </section>

      {/* Footer Note */}
      {/* <footer className="about-footer-section">
        <p className="about-footer-text">
          © {new Date().getFullYear()} ShopEase. All rights reserved.
        </p>
      </footer> */}
    </div>
  );
};

export default About;
