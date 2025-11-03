import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./index.css";

const miMobiles = [
  {
    id: 1,
    name: "Redmi Note 13 Pro+ 5G",
    price: 31999,
    img: "/images/mi/note13.jpg",
  },
  {
    id: 2,
    name: "Redmi Note 12 Pro 5G",
    price: 23999,
    img: "/images/mi/note12.jpg",
  },
  {
    id: 3,
    name: "Redmi Note 11 Pro",
    price: 19999,
    img: "/images/mi/note11.jpg",
  },
  {
    id: 4,
    name: "Redmi K50i 5G",
    price: 25999,
    img: "/images/mi/k50.jpg",
  },
  {
    id: 5,
    name: "Mi 11X Pro 5G",
    price: 39999,
    img: "/images/mi/11x.jpg",
  },
  {
    id: 6,
    name: "Mi 10T Pro 5G",
    price: 44999,
    img: "/images/mi/10t.jpg",
  },
  {
    id: 7,
    name: "redmi note7",
    price: 22999,
    img: "/images/mi/note7.jpg",
  },
  {
    id: 8,
    name: "Redmi Note 10 Pro Max",
    price: 18999,
    img: "/images/mi/note10.jpg",
  },
];

const MiMobiles = () => {
  const [quantities, setQuantities] = useState(
    miMobiles.reduce((acc, item) => {
      acc[item.id] = 1;
      return acc;
    }, {})
  );
const navigate = useNavigate();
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
      <h1 className="page-title">📱 Mi Mobiles</h1>
      <button className="back-btn" onClick={() => navigate(-1)}>
        ⬅ Back
      </button>
      <div className="mobiles-grid">
        {miMobiles.map((mobile) => {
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

export default MiMobiles;
