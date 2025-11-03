// src/pages/MobileBanners.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./index.css";
import { useParams } from "react-router-dom";

const MobileBanners = () => {
  const [mobiles, setMobiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMobiles = async () => {
      try {
        const res = await fetch("http://localhost:5000/mobiles");
        const data = await res.json();
        setMobiles(data.data || []);
        setLoading(false);
      } catch (err) {
        console.error("❌ Error fetching mobiles:", err);
        setLoading(false);
      }
    };
    fetchMobiles();
  }, []);

  if (loading) return <h3 className="loading">Loading mobiles...</h3>;
  return (
    <div className="mobile-banners-page">
      <button className="back-button" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <h2 className="page-title">Top Categories</h2>
      <div className="banners-grid">
        {mobiles.map((mob) => {
          const brand = mob.brand_name || mob.name || "Unknown";
          return (
            <div
              key={mob.id}
              className="banner-card"
              onClick={() => navigate(`/mobiles/${brand.toLowerCase()}`)}
            >
              <img
                src={mob.image || mob.image_url || "/images/placeholder.jpg"}
                alt={brand}
              />
              <div className="banner-info">
                <h3>{brand}</h3>
                <p>{mob.description || mob.desc || "Best deals available"}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MobileBanners;
