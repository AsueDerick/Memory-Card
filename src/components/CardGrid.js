// src/components/CardGrid.jsx
import React from "react";
import Card from "./Card";
import "../styles/CardGrid.css";

export default function CardGrid({ cards = [], onCardClick, clickedIds }) {
  return (
    <section className="grid">
      {cards.map((c) => (
        <Card
          key={c.id}
          card={c}
          onClick={() => onCardClick(c.id)}
          clicked={clickedIds.has(c.id)}
        />
      ))}
    </section>
  );
}
