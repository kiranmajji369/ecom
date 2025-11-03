import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ Import navigation hook
import "./index.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlane,
  faBus,
  faTrain,
  faFilm,
  faUmbrellaBeach,
  faMapMarkedAlt,
} from "@fortawesome/free-solid-svg-icons";

const iconMap = {
  Flights: faPlane,
  Bus: faBus,
  Train: faTrain,
  Movies: faFilm,
  Tourism: faUmbrellaBeach,
  "Tour Packages": faMapMarkedAlt,
};

const Travel = () => {
  const [entertainments, setEntertainments] = useState([]);
  const [showMore, setShowMore] = useState(false);
  const navigate = useNavigate(); // ✅ navigation function

  useEffect(() => {
    const fetchEntertainment = async () => {
      try {
        const res = await fetch("http://localhost:5000/entertainment");
        const data = await res.json();

        if (data.success && Array.isArray(data.data)) {
          setEntertainments(data.data);
        } else {
          setEntertainments([]);
        }
      } catch (err) {
        console.error("❌ Error fetching entertainment:", err);
      }
    };

    fetchEntertainment();
  }, []);

  const visibleItems = showMore ? entertainments : entertainments.slice(0, 3);

  // ✅ Function to navigate to EntertainmentDetails page
  const handleCardClick = (name) => {
    if (name === "Movies" || name === "Bus" || name === "Flights") {
      navigate(`/travel/${name.toLowerCase()}`); // e.g. /travel/movies
    }
  };

  return (
    <div className="travels-container">
      <h2 className="travels-title">🎬 Entertainment & Travel</h2>

      <div className="travels-grid">
        {visibleItems.length > 0 ? (
          visibleItems.map((item) => (
            <div
              key={item.id}
              className="travels-card"
              onClick={() => handleCardClick(item.name)}
            >
              <FontAwesomeIcon
                icon={iconMap[item.name] || faUmbrellaBeach}
                size="2x"
                className="travels-icon"
              />
              <p className="travels-name">{item.name}</p>
              <p className="travels-desc">{item.description}</p>
            </div>
          ))
        ) : (
          <p className="travels-loading">Loading entertainment options...</p>
        )}
      </div>

      {entertainments.length > 3 && (
        <button
          className="travels-showmore-btn"
          onClick={() => setShowMore(!showMore)}
        >
          {showMore ? "Show Less" : "Show More"}
        </button>
      )}
    </div>
  );
};

export default Travel;
