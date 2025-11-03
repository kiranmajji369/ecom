import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./index.css";

const oneplusMobiles = [
  {
    id: 1,
    name: "OnePlus 12R 5G",
    price: 39999,
    img: "/images/oneplus/12r.jpg",
  },
  {
    id: 2,
    name: "OnePlus 12 5G",
    price: 64999,
    img: "/images/oneplus/12rr.jpg",
  },
  {
    id: 3,
    name: "OnePlus Nord CE 3 5G",
    price: 26999,
    img: "/images/oneplus/nordce3.jpg",
  },
  {
    id: 4,
    name: "OnePlus Nord 3 5G",
    price: 33999,
    img: "/images/oneplus/nord3.jpg",
  },
  {
    id: 5,
    name: "OnePlus 11R 5G",
    price: 44999,
    img: "/images/oneplus/11r.jpg",
  },
  {
    id: 6,
    name: "OnePlus 10 Pro 5G",
    price: 61999,
    img: "/images/oneplus/10pro.jpg",
  },
];

const OnePlusMobiles = () => {
  const [quantities, setQuantities] = useState(
    oneplusMobiles.reduce((acc, item) => {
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
      <h1 className="page-title">📱 OnePlus Mobiles</h1>
      <button className="back-btn" onClick={() => navigate(-1)}>
        ⬅ Back
      </button>
      <div className="mobiles-grid">
        {oneplusMobiles.map((mobile) => {
          const qty = quantities[mobile.id];
          const totalPrice = mobile.price * qty;

          return (
            <div className="mobile-card" key={mobile.id}>
              <img src={mobile.img} alt={mobile.name} className="mobile-img" />
              <h2 className="mobile-name">{mobile.name}</h2>
              <p className="mobile-price">₹{mobile.price.toLocaleString()}</p>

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

export default OnePlusMobiles;
