import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import cardData from "../../cards";
import PayBills from "../../cards/bills";
import Travels from "../../cards/travels";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faTwitter,
  faInstagram,
} from "@fortawesome/free-brands-svg-icons";
import "./index.css";
const CardData = [
  { id: 1, name: "Mobile", img: "/images/card1.jpg" },
  { id: 2, name: "Fashions", img: "/images/card2.jpg" },
  { id: 3, name: "TV Electronics", img: "/images/card3.jpg" },
  { id: 4, name: "Home Kitchen", img: "/images/card4.jpg" },
  { id: 5, name: "Furniture", img: "/images/card5.jpg" },
  { id: 6, name: "Flight Booking", img: "/images/card6.jpg" },
  { id: 7, name: "Grocery", img: "/images/card7.jpg" },
  { id: 8, name: "Watches", img: "/images/card8.jpg" },
  { id: 9, name: "Bags", img: "/images/card9.jpg" },
];
const HomePage = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bills, setBills] = useState([]);
  const [entertainment, setEntertainment] = useState([]);

  // Carousel Images
  const carouselImages = [
    "/images/bigbillion.jpg",
    "/images/dussehra.jpg",
    "/images/diwali.jpg",
  ];
  const [currentIndex, setCurrentIndex] = useState(0);
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get("http://localhost:5000/categories");
        console.log("Fetched:", res.data.data);
        setCategories(res.data.data || []);
      } catch (err) {
        console.error("Error fetching categories:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchEntertainment = async () => {
      try {
        const res = await axios.get("http://localhost:5000/entertainment");
        setEntertainment(res.data.data || []);
      } catch (err) {
        console.error("Error fetching entertainment:", err);
      }
    };
    fetchEntertainment();
  }, []);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % carouselImages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [carouselImages.length]);
  const [showMoreBills, setShowMoreBills] = useState(false);
  const [showMoreEntertainment, setShowMoreEntertainment] = useState(false);

  const [showOptions, setShowOptions] = useState(false);

  const phoneNumber = "919876543210";
  const message = "Hey! Join this app and earn ₹300 bonus 🎉";
  const email = "example@gmail.com";

  const handleWhatsApp = () => {
    window.open(
      `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
    setShowOptions(false);
  };

  const handleEmail = () => {
    window.open(
      `mailto:${email}?subject=Refer%20%26%20Earn&body=${encodeURIComponent(
        message
      )}`,
      "_blank"
    );
    setShowOptions(false);
  };

  const handleSMS = () => {
    window.open(
      `sms:${phoneNumber}?body=${encodeURIComponent(message)}`,
      "_blank"
    );
    setShowOptions(false);
  };

  useEffect(() => {
    const fetchBills = async () => {
      try {
        const res = await axios.get("http://localhost:5000/paybills");
        setBills(res.data.data || []);
      } catch (err) {
        console.error("Error fetching bills:", err);
      }
    };
    fetchBills();
  }, []);

  return (
    <div className="homepage">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-left">
          <i className="fas fa-bars browser-icon"></i>
          <span className="email">contact@shopkart.com</span>
        </div>
        <div className="navbar-right">
          <FontAwesomeIcon icon={faFacebook} className="social-icon" />
          <FontAwesomeIcon icon={faTwitter} className="social-icon" />
          <FontAwesomeIcon icon={faInstagram} className="social-icon" />
        </div>
      </nav>

      {/* Carousel */}
      <div className="carousel">
        <img
          src={carouselImages[currentIndex]}
          alt="sale-banner"
          className="carousel-image"
        />
      </div>
      {/* Cards Section */}
      <div className="cards-grid">
        {loading ? (
          <p>Loading categories...</p>
        ) : categories.length > 0 ? (
          categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/${cat.name.toLowerCase()}`}
              className="card-item"
            >
              <img
                src={`http://localhost:5000${cat.image}`}
                alt={cat.name}
                className="card-img"
              />
              <p className="card-name">{cat.name}</p>
            </Link>
          ))
        ) : (
          <p>No categories found.</p>
        )}
      </div>

      {/* Bills Section */}
      <PayBills />
      <Travels />
      {/* Credit Score Section */}
      <div className="credit-reference-container">
        {/* Credit Section */}
        <div className="credit-item">
          <img src="/images/creditscore.jpg" alt="credit-score" />
          <div
            className="credit-info"
            onClick={() => navigate("/creditscore")}
            style={{ cursor: "pointer" }}
          >
            <h2>Check Your Credit Score</h2>
            <p>Know your credit score instantly!</p>
          </div>
        </div>

        {/* Reference Section */}
        <div className="reference-item">
          <img src="/images/reference.jpg" alt="reference-bonus" />
          <div
            className="reference-info"
            onClick={() => setShowOptions(!showOptions)}
          >
            <h2>Refer & Earn</h2>
            <p>Invite your friends and earn ₹300 bonus on signup 🎉</p>
          </div>

          {showOptions && (
            <div className="share-options">
              <p onClick={handleWhatsApp}>📲 Share via WhatsApp</p>
              <p onClick={handleEmail}>📧 Share via Email</p>
              <p onClick={handleSMS}>💬 Share via SMS</p>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 ShopKart. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default HomePage;
