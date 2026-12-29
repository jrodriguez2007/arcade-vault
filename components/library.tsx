"use client";

import { useState } from "react";
import { GameCard } from "@/components/game-card";
import { CATS, GAMES } from "@/lib/games";

export function Library() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<(typeof CATS)[number]>("TODOS");

  const games = GAMES.filter(
    (game) =>
      (cat === "TODOS" || game.cat === cat) &&
      game.title.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <>
      <div className="av-filters">
        <div className="av-search">
          <span className="ico" aria-hidden="true">
            ⌕
          </span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar un juego por nombre…"
            aria-label="Buscar un juego por nombre"
          />
        </div>
        <div className="av-chips" role="group" aria-label="Categorías">
          {CATS.map((option) => (
            <button
              key={option}
              type="button"
              className={"chip" + (option === cat ? " active" : "")}
              aria-pressed={option === cat}
              onClick={() => setCat(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="av-grid">
        {games.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
        {games.length === 0 && (
          <div
            role="status"
            style={{
              gridColumn: "1 / -1",
              textAlign: "center",
              padding: 80,
              color: "var(--ink-faint)",
            }}
          >
            <div
              className="pixel"
              style={{ fontSize: 14, color: "var(--magenta)", marginBottom: 12 }}
            >
              NO HAY RESULTADOS
            </div>
            <div>Intenta otra búsqueda o categoría.</div>
          </div>
        )}
      </div>
    </>
  );
}
