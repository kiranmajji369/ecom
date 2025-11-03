import React from "react";
import "./index.css";

const Features = () => {
  const features = [
    {
      title: "Fast & Secure Delivery",
      desc: "Get your products delivered quickly and safely with our trusted delivery partners.",
      icon: "🚚",
    },
    {
      title: "24/7 Customer Support",
      desc: "Our team is available around the clock to assist with any query or issue.",
      icon: "💬",
    },
    {
      title: "Easy Returns",
      desc: "Hassle-free returns and refunds within 7 days of delivery.",
      icon: "🔁",
    },
    {
      title: "Best Price Guarantee",
      desc: "We ensure competitive pricing on all products without compromising quality.",
      icon: "💰",
    },
  ];

  return (
    <div className="features-page-wrapper">
      {/* Hero Section */}
      <section className="features-hero-section">
        <div className="features-hero-overlay">
          <h1 className="features-hero-title">Why Choose ShopEase?</h1>
          <p className="features-hero-description">
            Explore what makes us the most loved online shopping platform.
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="features-grid-section">
        <div className="features-grid-container">
          {features.map((item, index) => (
            <div key={index} className="features-card">
              <div className="features-card-icon">{item.icon}</div>
              <h2 className="features-card-title">{item.title}</h2>
              <p className="features-card-description">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      {/* <footer className="features-footer-section">
        <p className="features-footer-text">
          © {new Date().getFullYear()} ShopEase. Shopping Made Simple.
        </p>
      </footer> */}
    </div>
  );
};

export default Features;
