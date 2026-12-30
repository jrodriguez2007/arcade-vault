import Link from "next/link";

export default function NotFound() {
  return (
    <div className="av-player fade-in" style={{ maxWidth: 608, textAlign: "center" }}>
      <div className="crt">
        <div className="crt-screen">
          <div className="crt-content">
            <h1 style={{ margin: 0, fontWeight: 400 }}>
              <span className="neon-magenta" style={{ display: "block", fontSize: 48 }}>
                404
              </span>
              <span style={{ display: "block", fontSize: 14, marginTop: 20 }}>SIN SEÑAL</span>
            </h1>
          </div>
        </div>
      </div>
      <p style={{ margin: "32px 0 24px", color: "var(--ink-dim)" }}>
        Esta página no existe. Revisa la dirección o elige un juego en la biblioteca.
      </p>
      <Link href="/games" className="btn lg">
        VOLVER A LA BIBLIOTECA
      </Link>
    </div>
  );
}
