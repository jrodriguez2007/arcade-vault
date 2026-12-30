"use client";

import Link from "next/link";
import type { MouseEvent } from "react";
import type { Game } from "@/lib/games";

function tilt(event: MouseEvent<HTMLElement>) {
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  const px = (event.clientX - rect.left) / rect.width - 0.5;
  const py = (event.clientY - rect.top) / rect.height - 0.5;
  card.style.transform = `translateY(-6px) rotateX(${-py * 6}deg) rotateY(${px * 8}deg)`;
}

function resetTilt(event: MouseEvent<HTMLElement>) {
  event.currentTarget.style.transform = "";
}

export function GameCard({ game }: { game: Game }) {
  const buttonColor = game.color === "magenta" || game.color === "yellow" ? ` ${game.color}` : "";

  return (
    // Next.js conserva la página al navegar: sin reiniciar en el clic, la tarjeta seguiría inclinada al volver.
    <Link
      href={`/games/${game.id}`}
      className="card"
      onMouseMove={tilt}
      onMouseLeave={resetTilt}
      onClick={resetTilt}
    >
      <div className="cover">
        <div className={`cover-bg ${game.cover}`} />
        <div className="label">{game.cat}</div>
      </div>
      <div className="meta">
        <div className="title">{game.title}</div>
        <div className="desc">{game.short}</div>
        <div className="row">
          <div className="score-badge">
            <span>MEJOR PUNTUACIÓN</span>
            <b>{game.best.toLocaleString("es-ES")}</b>
          </div>
          <span className={`btn${buttonColor}`}>JUGAR</span>
        </div>
      </div>
    </Link>
  );
}
