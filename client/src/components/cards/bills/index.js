import React, { useState, useEffect } from "react";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMobileAlt,
  faFilm,
  faTv,
  faBolt,
  faCreditCard,
  faTint,
  faTimes,
} from "@fortawesome/free-solid-svg-icons";
import "./index.css";

const iconMap = {
  Mobile: faMobileAlt,
  Netflix: faFilm,
  Hotstar: faTv,
  Electricity: faBolt,
  "Credit Card": faCreditCard,
  Water: faTint,
};

const PayBills = () => {
  const [bills, setBills] = useState([]);
  const [showMore, setShowMore] = useState(false);
  const [activeModal, setActiveModal] = useState(""); // "mobile", "hotstar", "netflix"

  const [formData, setFormData] = useState({
    mobileNumber: "",
    validity: "",
    amount: "",
    simType: "",
  });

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

  const visibleBills = showMore ? bills : bills.slice(0, 3);

  const handleCardClick = (billName) => {
    if (billName === "Mobile") setActiveModal("mobile");
    else if (billName === "Hotstar") setActiveModal("hotstar");
    else if (billName === "Netflix") setActiveModal("netflix");
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.mobileNumber.length !== 10) {
      alert("⚠️ Mobile number must be exactly 10 digits!");
      return;
    }

    alert(
      `✅ Payment Successful!\nNumber: ${formData.mobileNumber}\nPlan: ${formData.validity}\nAmount: ₹${formData.amount}`
    );
    setActiveModal("");
    setFormData({ mobileNumber: "", validity: "", amount: "", simType: "" });
  };

  return (
    <div className="pb-section-container">
      <h2 className="pb-section-title">Pay Your Bills</h2>

      <div className="pb-bill-grid">
        {visibleBills.length > 0 ? (
          visibleBills.map((bill) => (
            <div
              key={bill.bill_id}
              className="pb-bill-card"
              onClick={() => handleCardClick(bill.bill_name)}
            >
              <FontAwesomeIcon
                icon={iconMap[bill.bill_name] || faCreditCard}
                size="2x"
                className="pb-bill-icon"
              />
              <p className="pb-bill-name">{bill.bill_name}</p>
            </div>
          ))
        ) : (
          <p>Loading bills...</p>
        )}
      </div>

      {bills.length > 3 && (
        <button
          className="pb-show-more-btn"
          onClick={() => setShowMore(!showMore)}
        >
          {showMore ? "Show Less" : "Show More"}
        </button>
      )}

      {/* === MOBILE RECHARGE POPUP === */}
      {activeModal === "mobile" && (
        <div className="pb-modal-overlay">
          <div className="pb-modal-box pb-animate-popup">
            <button
              className="pb-close-modal-btn"
              onClick={() => setActiveModal("")}
            >
              <FontAwesomeIcon icon={faTimes} />
            </button>
            <h3 className="pb-modal-title">📱 Mobile Recharge</h3>

            <form className="pb-recharge-form" onSubmit={handleSubmit}>
              <div className="pb-input-wrapper">
                <input
                  type="text"
                  name="mobileNumber"
                  value={formData.mobileNumber}
                  onChange={handleChange}
                  required
                  maxLength={10}
                />
                <label>Mobile Number</label>
                <span className="pb-underline"></span>
              </div>

              <div className="pb-input-wrapper">
                <input
                  type="text"
                  name="validity"
                  value={formData.validity}
                  onChange={handleChange}
                  required
                />
                <label>Plan Validity</label>
                <span className="pb-underline"></span>
              </div>

              <div className="pb-input-wrapper">
                <input
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                />
                <label>Plan Amount (₹)</label>
                <span className="pb-underline"></span>
              </div>

              <div className="pb-input-wrapper">
                <select
                  name="simType"
                  value={formData.simType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select SIM Type</option>
                  <option value="Airtel">Airtel</option>
                  <option value="Jio">Jio</option>
                  <option value="Idea">Idea</option>
                  <option value="BSNL">BSNL</option>
                </select>
                <span className="pb-underline"></span>
              </div>

              <button type="submit" className="pb-submit-btn">
                Recharge Now
              </button>
            </form>
          </div>
        </div>
      )}

      {/* === HOTSTAR POPUP === */}
      {activeModal === "hotstar" && (
        <div className="pb-modal-overlay">
          <div className="pb-modal-box pb-animate-popup">
            <button
              className="pb-close-modal-btn"
              onClick={() => setActiveModal("")}
            >
              <FontAwesomeIcon icon={faTimes} />
            </button>
            <h3 className="pb-modal-title">🎬 Hotstar Subscription</h3>

            <form className="pb-recharge-form" onSubmit={handleSubmit}>
              <div className="pb-input-wrapper">
                <input
                  type="text"
                  name="mobileNumber"
                  value={formData.mobileNumber}
                  onChange={handleChange}
                  required
                  maxLength={10}
                />
                <label>Mobile Number</label>
                <span className="pb-underline"></span>
              </div>

              <div className="pb-input-wrapper">
                <select
                  name="validity"
                  value={formData.validity}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Duration</option>
                  <option value="1 Month">1 Month</option>
                  <option value="3 Months">3 Months</option>
                  <option value="6 Months">6 Months</option>
                  <option value="1 Year">1 Year</option>
                </select>
                <span className="pb-underline"></span>
              </div>

              <div className="pb-input-wrapper">
                <select
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Amount</option>
                  <option value="150">₹150</option>
                  <option value="300">₹300</option>
                  <option value="450">₹450</option>
                  <option value="600">₹600</option>
                  <option value="900">₹900</option>
                </select>
                <span className="pb-underline"></span>
              </div>

              <button type="submit" className="pb-submit-btn">
                Subscribe Now
              </button>
            </form>
          </div>
        </div>
      )}

      {/* === NETFLIX POPUP === */}
      {activeModal === "netflix" && (
        <div className="pb-modal-overlay">
          <div className="pb-modal-box pb-animate-popup">
            <button
              className="pb-close-modal-btn"
              onClick={() => setActiveModal("")}
            >
              <FontAwesomeIcon icon={faTimes} />
            </button>
            <h3 className="pb-modal-title">🎥 Netflix Subscription</h3>

            <form className="pb-recharge-form" onSubmit={handleSubmit}>
              <div className="pb-input-wrapper">
                <input
                  type="text"
                  name="mobileNumber"
                  value={formData.mobileNumber}
                  onChange={handleChange}
                  required
                  maxLength={10}
                />
                <label>Mobile Number</label>
                <span className="pb-underline"></span>
              </div>

              <div className="pb-input-wrapper">
                <select
                  name="validity"
                  value={formData.validity}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Duration</option>
                  <option value="1 Month">1 Month</option>
                  <option value="3 Months">3 Months</option>
                  <option value="6 Months">6 Months</option>
                  <option value="1 Year">1 Year</option>
                </select>
                <span className="pb-underline"></span>
              </div>

              <div className="pb-input-wrapper">
                <select
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Amount</option>
                  <option value="150">₹150</option>
                  <option value="300">₹300</option>
                  <option value="450">₹450</option>
                  <option value="600">₹600</option>
                  <option value="900">₹900</option>
                </select>
                <span className="pb-underline"></span>
              </div>

              <button type="submit" className="pb-submit-btn">
                Subscribe Now
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PayBills;
