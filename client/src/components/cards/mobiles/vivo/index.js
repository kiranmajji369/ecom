import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // <-- import navigate hook
import "./index.css";

const vivoMobiles = [
  { id: 1, name: "Vivo V29 Pro", price: 32999, img: "/images/vivo/vivov29.jpg" },
  { id: 2, name: "Vivo T2 5G", price: 18999, img: "/images/vivo/vivot2.jpg" },
  { id: 3, name: "Vivo Y200", price: 21999, img: "/images/vivo/vivoy200.jpg" },
  { id: 4, name: "Vivo X90", price: 59999, img: "/images/vivo/vivox90.jpg" },
  { id: 5, name: "Vivo V27", price: 28999, img: "/images/vivo/vivov27.jpg" },
  { id: 6, name: "Vivo V25 Pro", price: 31999, img: "/images/vivo/vivov25.jpg" },
  { id: 7, name: "Vivo T1 Pro 5G", price: 22999, img: "/images/vivo/vivot1.jpg" },
  { id: 8, name: "Vivo Y100", price: 17999, img: "/images/vivo/vivoy100.jpg" },
  { id: 9, name: "Vivo Y56 5G", price: 16999, img: "/images/vivo/vivoy56.jpg" },
  { id: 10, name: "Vivo Y16", price: 10999, img: "/images/vivo/vivoy16.jpg" },
  { id: 11, name: "Vivo X80 Pro", price: 79999, img: "/images/vivo/vivox80.jpg" },
  { id: 12, name: "Vivo V23e", price: 25999, img: "/images/vivo/vivov23.jpg" },
];

const VivoMobiles = () => {
  const navigate = useNavigate(); // <-- hook for navigation

  const [quantities, setQuantities] = useState(
    vivoMobiles.reduce((acc, item) => {
      acc[item.id] = 1;
      return acc;
    }, {})
  );

  const increaseQty = (id) => {
    setQuantities((prev) => ({ ...prev, [id]: prev[id] + 1 }));
  };

  const decreaseQty = (id) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: prev[id] > 1 ? prev[id] - 1 : 1,
    }));
  };

  return (
    <div className="vivo-container">
      <h1 className="page-title">📱 Vivo Mobiles</h1>

      {/* Back Button */}
      <button className="back-btn" onClick={() => navigate(-1)}>
        ⬅ Back
      </button>

      <div className="mobiles-grid">
        {vivoMobiles.map((mobile) => {
          const qty = quantities[mobile.id];
          const totalPrice = mobile.price * qty;

          return (
            <div className="mobile-card" key={mobile.id}>
              <img src={mobile.img} alt={mobile.name} className="mobile-img" />
              <h2 className="mobile-name">{mobile.name}</h2>

              <p className="mobile-total">
                Total: <strong>₹{totalPrice.toLocaleString()}</strong>
              </p>

              <div className="qty-controls">
                <button onClick={() => decreaseQty(mobile.id)}>-</button>
                <span>{qty}</span>
                <button onClick={() => increaseQty(mobile.id)}>+</button>
              </div>

              <div className="card-actions">
                <button className="cart-btn">Add to Cart</button>
                <button className="buy-btn">Buy Now</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default VivoMobiles;
