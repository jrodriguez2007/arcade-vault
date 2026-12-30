"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { GameOverModal } from "@/components/game-over-modal";
import { useSession } from "@/components/session-provider";
import type { Game } from "@/lib/games";
import { addScore } from "@/lib/storage";

const TICK_MS = 220;
const POINTS_PER_LEVEL = 2500;
const LIVES = 3;

/** Partida simulada: no hay juego real, los puntos suben solos. */
export function GamePlayer({ game }: { game: Game }) {
  const { user } = useSession();
  const [score, setScore] = useState(0);
  const [paused, setPaused] = useState(false);
  const [over, setOver] = useState(false);
  // null = el jugador no lo ha editado en el modal
  const [editedName, setEditedName] = useState<string | null>(null);

  const level = 1 + Math.floor(score / POINTS_PER_LEVEL);
  const name = editedName ?? user?.name ?? "INVITADO";

  const restart = useCallback(() => {
    setScore(0);
    setPaused(false);
    setOver(false);
  }, []);

  // Next.js oculta la página al navegar en vez de desmontarla: al volver debe empezar otra partida.
  useLayoutEffect(
    () => () => {
      restart();
      setEditedName(null);
    },
    [restart],
  );

  useEffect(() => {
    if (paused || over) return;
    const timer = setInterval(() => {
      setScore((current) => current + 10 + Math.floor(Math.random() * 90));
    }, TICK_MS);
    return () => clearInterval(timer);
  }, [paused, over]);

  return (
    <div className="av-player fade-in">
      <div className="player-hud">
        <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
          <div className="hud-stat">
            <div className="l">Jugador</div>
            <div className="v" style={{ color: "var(--ink)" }}>
              {name}
            </div>
          </div>
          <div className="hud-stat">
            <div className="l">Puntuación</div>
            <div className="v">{score.toLocaleString("es-ES")}</div>
          </div>
          <div className="hud-stat lives">
            <div className="l">Vidas</div>
            <div className="v" role="img" aria-label={String(LIVES)}>
              {Array(LIVES).fill("♥").join(" ")}
            </div>
          </div>
          <div className="hud-stat level">
            <div className="l">Nivel</div>
            <div className="v">{String(level).padStart(2, "0")}</div>
          </div>
        </div>
        <div className="hud-actions">
          <button type="button" className="btn yellow" onClick={() => setPaused(!paused)}>
            {paused ? "REANUDAR" : "PAUSA"}
          </button>
          <button type="button" className="btn magenta" onClick={() => setOver(true)}>
            FIN
          </button>
          <Link href={`/games/${game.id}`} className="btn ghost">
            SALIR
          </Link>
        </div>
      </div>

      <div className="crt">
        <div className="crt-screen">
          <div className="game-arena" aria-hidden="true">
            <div className="grid-floor" />
            <div className="enemy e1" />
            <div className="enemy e2" />
            <div className="enemy e3" />
            <div className="player-ship" />
          </div>
          {paused && (
            <div className="crt-content" style={{ background: "rgba(0,0,0,0.6)", zIndex: 5 }}>
              <div>
                <div className="pixel neon-yellow" style={{ fontSize: 22 }}>
                  EN PAUSA
                </div>
                <div
                  className="mono"
                  style={{
                    fontSize: 11,
                    color: "var(--ink-dim)",
                    marginTop: 10,
                    letterSpacing: "0.16em",
                  }}
                >
                  PULSA REANUDAR PARA CONTINUAR
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="crt-bottom">
          <span className="led">SEÑAL OK</span>
          <span>{game.title} · CRT-83 · 60 HZ</span>
          <span>CARGA · 1MB</span>
        </div>
      </div>

      {over && (
        <GameOverModal
          score={score}
          name={name}
          onNameChange={setEditedName}
          onSave={() => addScore({ game: game.id, score, name })}
          onRestart={restart}
        />
      )}
    </div>
  );
}
