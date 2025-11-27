// src/components/Card.jsx
import React from "react";
import "../styles/Card.css";

export default function Card({ card, onClick, clicked }) {
  return (
    <div
      className={`card ${clicked ? "card-clicked" : ""}`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter") onClick();
      }}
    >
      <div className="card-image">
        {card.image ? (
          <img src={card.image} alt={card.name} />
        ) : (
          <div className="card-noimg">No image</div>
        )}
      </div>
      <div className="card-name">{card.name}</div>
    </div>
  );
}
