import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faShoppingCart,
  faTicket,
  faBox,
  faHeart,
  faGift,
  faBell,
  faSignOut,
  faInfoCircle,
  faPhone,
  faStar,
} from "@fortawesome/free-solid-svg-icons";
import "./index.css";

const Navbar = () => {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="nav-main">
      {/* Logo */}
      <div className="nav-logo" onClick={() => navigate("/")} style={{ cursor: "pointer" }}>
        <img src="/images/logo.png" alt="ShopKart Logo" className="nav-logo-img" />
      </div>

      {/* Search Bar */}
      <div className="nav-search">
        <input
          type="text"
          placeholder="Search for products, brands and more..."
          className="nav-search-input"
        />
        <button className="nav-search-btn">🔍</button>
      </div>

      {/* User & More Section */}
      <div className="nav-user-cart">
        {/* User Dropdown */}
        <div
          className="nav-user"
          onMouseEnter={() => setShowUserMenu(true)}
          onMouseLeave={() => setShowUserMenu(false)}
        >
          <FontAwesomeIcon icon={faUser} className="nav-user-icon" />
          <span className="nav-user-name">Kiran ⌄</span>

          {showUserMenu && (
            <div className="user-dropdown">
              <p><FontAwesomeIcon icon={faTicket} /> Coupons</p>
              <p><FontAwesomeIcon icon={faBox} /> Orders</p>
              <p><FontAwesomeIcon icon={faHeart} /> Wishlist</p>
              <p><FontAwesomeIcon icon={faGift} /> Gift Card</p>
              <p><FontAwesomeIcon icon={faBell} /> Notifications</p>
              <p onClick={handleLogout} className="logout-btn">
                <FontAwesomeIcon icon={faSignOut} /> Logout
              </p>
            </div>
          )}
        </div>

        {/* More Dropdown */}
        <div
          className="nav-more"
          onMouseEnter={() => setShowMoreMenu(true)}
          onMouseLeave={() => setShowMoreMenu(false)}
          style={{ position: "relative" }}
        >
          <span className="nav-more-name">More ⌄</span>

          {showMoreMenu && (
            <div className="more-dropdown">
              <p onClick={() => navigate("/aboutpage")}>
                <FontAwesomeIcon icon={faInfoCircle} /> About
              </p>
              <p onClick={() => navigate("/contactpage")}>
                <FontAwesomeIcon icon={faPhone} /> 24×7 Contact
              </p>
              <p onClick={() => navigate("/featurepage")}>
                <FontAwesomeIcon icon={faStar} /> Features
              </p>
            </div>
          )}
        </div>

        {/* Cart */}
        <div className="nav-cart" onClick={() => navigate("/cart")} style={{ cursor: "pointer" }}>
          <FontAwesomeIcon icon={faShoppingCart} className="nav-cart-icon" />
          <span className="nav-cart-count">3</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
