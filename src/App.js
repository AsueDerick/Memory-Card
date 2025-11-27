// src/App.jsx
import React, { useEffect, useState, useCallback } from "react";
import { fetchPokemonCards } from "./api";
import Header from "./components/Header";
import CardGrid from "./components/CardGrid";

function shuffleArray(a) {
  // Fisher-Yates shuffle (in-place copy safe)
  const arr = a.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function App() {
  const [cards, setCards] = useState([]); // array of {id, name, image}
  const [shuffled, setShuffled] = useState([]); // current order
  const [clickedIds, setClickedIds] = useState(new Set());
  const [currentScore, setCurrentScore] = useState(0);
  const [bestScore, setBestScore] = useState(() => {
    const stored = localStorage.getItem("bestScore");
    return stored ? Number(stored) : 0;
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // fetch cards from API
  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    fetchPokemonCards(12)
      .then((data) => {
        if (!isMounted) return;
        setCards(data);
        const initial = shuffleArray(data);
        setShuffled(initial);
      })
      .catch((err) => {
        console.error(err);
        if (isMounted) setError(err.message || "Failed to fetch");
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  // shuffle function available to components
  const shuffle = useCallback(() => {
    setShuffled((prev) => shuffleArray(prev));
  }, []);

  // called on mount already by fetching; but we ensure shuffle called when cards change
  useEffect(() => {
    if (cards.length) {
      setShuffled(shuffleArray(cards));
    }
  }, [cards]);

  const onCardClick = (cardId) => {
    // called whenever a card is clicked
    if (clickedIds.has(cardId)) {
      // lose
      setBestScore((prevBest) => {
        const newBest = Math.max(prevBest, currentScore);
        localStorage.setItem("bestScore", newBest);
        return newBest;
      });
      setCurrentScore(0);
      setClickedIds(new Set());
    } else {
      // correct
      setClickedIds((prev) => {
        const next = new Set(prev);
        next.add(cardId);
        return next;
      });
      setCurrentScore((s) => s + 1);
      // update best right away if surpass
      setBestScore((prevBest) => {
        const nextScore = currentScore + 1;
        if (nextScore > prevBest) {
          localStorage.setItem("bestScore", nextScore);
          return nextScore;
        }
        return prevBest;
      });
    }
    // shuffle after every click
    setShuffled((prev) => shuffleArray(prev));
  };

  if (loading) return <div className="center">Loading cards…</div>;
  if (error) return <div className="center">Error: {error}</div>;

  return (
    <div className="app">
      <Header
        currentScore={currentScore}
        bestScore={bestScore}
        onShuffle={shuffle}
      />
      <main>
        <CardGrid
          cards={shuffled}
          onCardClick={onCardClick}
          clickedIds={clickedIds}
        />
      </main>
      <footer className="footer">
        <p>
          Images & data from{" "}
          <a
            href="https://pokeapi.co"
            target="_blank"
            rel="noopener noreferrer"
          >
            PokeAPI
          </a>
          .
        </p>
      </footer>
    </div>
  );
}
