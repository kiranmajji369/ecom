import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./index.css";

const iqooMobiles = [
  {
    id: 1,
    name: "iQOO Neo 9 Pro 5G",
    price: 35999,
    img: "/images/iqoo/neo9.jpg",
  },
  {
    id: 2,
    name: "iQOO Z7 5G",
    price: 18999,
    img: "/images/iqoo/z7.jpg",
  },
  {
    id: 3,
    name: "iQOO 12 5G",
    price: 52999,
    img: "/images/iqoo/12.jpg",
  },
  {
    id: 4,
    name: "iQOO Z6 Lite 5G",
    price: 13999,
    img: "/images/iqoo/z6.jpg",
  },
  {
    id: 5,
    name: "iQOO Neo 7 5G",
    price: 28999,
    img: "/images/iqoo/neo7.jpg",
  },
  {
    id: 6,
    name: "iQOO 9 SE 5G",
    price: 33999,
    img: "/images/iqoo/9.jpg",
  },
];

const IqooMobiles = () => {
  const [quantities, setQuantities] = useState(
    iqooMobiles.reduce((acc, item) => {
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
      <h1 className="page-title">📱 iQOO Mobiles</h1>
      <button className="back-btn" onClick={() => navigate(-1)}>
        ⬅ Back
      </button>
      <div className="mobiles-grid">
        {iqooMobiles.map((mobile) => {
          const qty = quantities[mobile.id];
          const totalPrice = mobile.price * qty;

          return (
            <div className="mobile-card" key={mobile.id}>
              <img src={mobile.img} alt={mobile.name} className="mobile-img" />
              <h2 className="mobile-name">{mobile.name}</h2>
              {/* <p className="mobile-price">₹{mobile.price.toLocaleString()}</p> */}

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

export default IqooMobiles;
