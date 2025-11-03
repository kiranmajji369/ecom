// CreditScoreClient.js
import React, { useState } from "react";
import crypto from "crypto-js"; // npm install crypto-js
import "./index.css"; // import the css

export default function CreditScoreClient() {
  const [pan, setPan] = useState("");
  const [score, setScore] = useState(null);
  const [error, setError] = useState("");

  // deterministic score generator
  const getScoreFromPAN = (pan) => {
    const normalized = pan.trim().toUpperCase();
    const hash = crypto.SHA256(normalized + "my-secret-salt").toString();
    const slice = hash.substring(0, 10);
    const intVal = parseInt(slice, 16);

    const min = 300;
    const max = 900;
    return min + (intVal % (max - min + 1));
  };

  const handleCheck = (e) => {
    e.preventDefault();
    setError("");
    setScore(null);

    const panPattern = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/i;
    if (!panPattern.test(pan.trim())) {
      setError("Please enter a valid PAN (e.g. ABCDE1234F)");
      return;
    }

    const score = getScoreFromPAN(pan);
    setScore(score);
  };

  const getStatus = (score) => {
    if (score < 600) return { label: "Poor", class: "poor" };
    if (score < 750) return { label: "Good", class: "good" };
    return { label: "Excellent", class: "excellent" };
  };

  return (
    <div className="credit-container">
      <h2>Check Credit Score (Demo)</h2>
      <form onSubmit={handleCheck} className="credit-form">
        <input
          type="text"
          value={pan}
          onChange={(e) => setPan(e.target.value.toUpperCase())}
          placeholder="Enter PAN (ABCDE1234F)"
        />
        <button type="submit">Check Score</button>
      </form>

      {error && <p className="error">{error}</p>}

      {score && (
        <div className={`score-card ${getStatus(score).class}`}>
          <h3>Your Credit Score</h3>
          <p className="score-value">{score}</p>
          <p className="status-label">{getStatus(score).label}</p>
          <p className="note">
            {/* (This is a simulated score — same PAN always gives same result) */}
          </p>
        </div>
      )}
    </div>
  );
}
