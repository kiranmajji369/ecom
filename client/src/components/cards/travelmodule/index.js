import React, { useState } from "react";
import { useParams } from "react-router-dom";
import "./index.css";

const EntertainmentDetails = () => {
  const [activeForm, setActiveForm] = useState(""); 
  const { type } = useParams();

  const movies = [
    {
      id: 1,
      title: "Devara: Part 1",
      image: "/uploads/movies/devara.jpg",
      release: "2025-10-10",
      language: "Telugu",
    },
    {
      id: 2,
      title: "Pushpa 2: The Rule",
      image: "/uploads/movies/pushpa2.jpg",
      release: "2025-11-01",
      language: "Telugu / Hindi",
    },
    {
      id: 3,
      title: "Joker: Folie à Deux",
      image: "/uploads/movies/joker2.jpg",
      release: "2025-10-25",
      language: "English",
    },
  ];

  // Travels Data
  const travels = [
    { id: 1, name: "APSRTC", type: "AC Sleeper", cost: 950 },
    { id: 2, name: "Orange Travels", type: "Non-AC Seater", cost: 600 },
    { id: 3, name: "Kaveri Travels", type: "AC Sleeper", cost: 1100 },
  ];

  // Flights Data
  const flights = [
    { id: 1, name: "IndiGo", type: "Economy", cost: 4800 },
    { id: 2, name: "Air India", type: "Business", cost: 12500 },
    { id: 3, name: "Vistara", type: "Premium Economy", cost: 8900 },
  ];
{type === "movies" && <MoviesModule />}
{type === "bus" && <BusModule />}
{type === "flights" && <FlightModule />}

  return (
    <div className="ed-main-container">
      <h2 className="ed-title">🎭 Entertainment Portal</h2>

      {/* Movies Section */}
      <div className="ed-section">
        <h3 className="ed-subtitle">🎬 Latest Movies</h3>
        <div className="ed-movie-grid">
          {movies.map((movie) => (
            <div key={movie.id} className="ed-movie-card">
              <img src={movie.image} alt={movie.title} className="ed-movie-img" />
              <h4 className="ed-movie-name">{movie.title}</h4>
              <p className="ed-movie-lang">{movie.language}</p>
              <p className="ed-movie-date">Release: {movie.release}</p>
              <button
                className="ed-book-btn"
                onClick={() => setActiveForm("movie")}
              >
                🎟️ Book Ticket
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Bus Section */}
      <div className="ed-section">
        <h3 className="ed-subtitle">🚌 Bus Travels</h3>
        <button className="ed-book-btn" onClick={() => setActiveForm("bus")}>
          View Bus Options
        </button>
      </div>

      {/* Flight Section */}
      <div className="ed-section">
        <h3 className="ed-subtitle">✈️ Flights</h3>
        <button className="ed-book-btn" onClick={() => setActiveForm("flight")}>
          View Flight Options
        </button>
      </div>

      {/* MODALS */}
      {activeForm === "movie" && (
        <div className="ed-modal-overlay">
          <div className="ed-modal-box">
            <h3 className="ed-modal-title">🎟️ Book Movie Ticket (Vizag)</h3>
            <p>Select your favorite theater:</p>
            <select className="ed-select">
              <option>INOX - CMR Central</option>
              <option>Melody Theatre</option>
              <option>VMax - Jagadamba</option>
              <option>Varun Beach Multiplex</option>
            </select>
            <input
              type="number"
              placeholder="Number of Tickets"
              className="ed-input"
            />
            <button
              className="ed-submit-btn"
              onClick={() => setActiveForm("")}
            >
              Confirm Booking
            </button>
          </div>
        </div>
      )}

      {activeForm === "bus" && (
        <div className="ed-modal-overlay">
          <div className="ed-modal-box">
            <h3 className="ed-modal-title">🚌 Bus Travels - Vizag Routes</h3>
            {travels.map((bus) => (
              <div key={bus.id} className="ed-list-item">
                <span>{bus.name}</span>
                <span>{bus.type}</span>
                <span>₹{bus.cost}</span>
              </div>
            ))}
            <button className="ed-close-btn" onClick={() => setActiveForm("")}>
              Close
            </button>
          </div>
        </div>
      )}

      {activeForm === "flight" && (
        <div className="ed-modal-overlay">
          <div className="ed-modal-box">
            <h3 className="ed-modal-title">✈️ Flight Booking - Vizag</h3>
            {flights.map((f) => (
              <div key={f.id} className="ed-list-item">
                <span>{f.name}</span>
                <span>{f.type}</span>
                <span>₹{f.cost}</span>
              </div>
            ))}
            <button className="ed-close-btn" onClick={() => setActiveForm("")}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default EntertainmentDetails;
