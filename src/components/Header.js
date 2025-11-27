// src/components/Header.jsx
import React from "react";
import "../styles/Header.css";

export default function Header({ currentScore, bestScore, onShuffle }) {
  return (
    <header className="headerBar">
      <div className="title">Memory Cards</div>
      <div className="scoreBoard">
        <div className="scoreItem">
          Score: <strong>{currentScore}</strong>
        </div>
        <div className="scoreItem">
          Best: <strong>{bestScore}</strong>
        </div>
        <button className="shuffleBtn" onClick={onShuffle}>
          Shuffle
        </button>
      </div>
    </header>
  );
}
