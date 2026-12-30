"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";

type GameOverModalProps = {
  score: number;
  name: string;
  onNameChange: (name: string) => void;
  onSave: () => void;
  onRestart: () => void;
};

export function GameOverModal({
  score,
  name,
  onNameChange,
  onSave,
  onRestart,
}: GameOverModalProps) {
  const [saved, setSaved] = useState(false);
  const titleId = useId();
  const modalRef = useRef<HTMLDivElement>(null);
  const restartRef = useRef<HTMLButtonElement>(null);

  // Mientras el modal está abierto, el foco no sale de él. Al cerrarse vuelve a donde estaba.
  useEffect(() => {
    const previous = document.activeElement;
    const focusables = () =>
      Array.from(modalRef.current?.querySelectorAll<HTMLElement>("input, button, a[href]") ?? []);
    focusables()[0]?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const items = focusables();
      const index = items.findIndex((item) => item === document.activeElement);
      const leaving = event.shiftKey ? index <= 0 : index === -1 || index === items.length - 1;
      if (!leaving) return;
      event.preventDefault();
      items.at(event.shiftKey ? -1 : 0)?.focus();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      if (previous instanceof HTMLElement) previous.focus({ preventScroll: true });
    };
  }, []);

  const save = (event: FormEvent) => {
    event.preventDefault();
    onSave();
    setSaved(true);
    // El formulario desaparece al guardar: sin esto se perdería el foco.
    restartRef.current?.focus();
  };

  return (
    <div className="modal-bd">
      <div ref={modalRef} className="modal" role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <h2 id={titleId}>FIN DEL JUEGO</h2>
        <div className="final-label">PUNTUACIÓN FINAL</div>
        <div className="final">{score.toLocaleString("es-ES")}</div>
        {saved ? (
          <div className="toast-saved" role="status">
            ▸ PUNTUACIÓN GUARDADA_
          </div>
        ) : (
          <form className="input-row" onSubmit={save}>
            <input
              value={name}
              onChange={(event) => onNameChange(event.target.value.toUpperCase().slice(0, 10))}
              placeholder="TUS INICIALES"
              aria-label="Tus iniciales"
            />
            <button type="submit" className="btn yellow">
              GUARDAR PUNTUACIÓN
            </button>
          </form>
        )}
        <div className="actions">
          <button ref={restartRef} type="button" className="btn" onClick={onRestart}>
            JUGAR DE NUEVO
          </button>
          <Link href="/games" className="btn magenta">
            VOLVER AL VAULT
          </Link>
        </div>
      </div>
    </div>
  );
}
