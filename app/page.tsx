import Link from "next/link";
import { FeatureIcon, type FeatureIconKind } from "@/components/home/feature-icon";
import { FloatingSilhouettes } from "@/components/home/floating-silhouettes";
import { MiniCard } from "@/components/home/mini-card";
import { Reveal } from "@/components/home/reveal";
import { GAMES } from "@/lib/games";

type Color = "cyan" | "magenta" | "green" | "yellow";

const FEATURES: { icon: FeatureIconKind; title: string; text: string; color: Color }[] = [
  {
    icon: "gamepad",
    title: "JUEGOS CLÁSICOS",
    text: "Arkanoid, Tetris, Snake y muchos más. Los mejores arcades de todos los tiempos en un solo lugar.",
    color: "cyan",
  },
  {
    icon: "free",
    title: "100% GRATIS",
    text: "Sin suscripciones, sin pagos ocultos. Todos los juegos disponibles de forma gratuita.",
    color: "yellow",
  },
  {
    icon: "trophy",
    title: "LADDER BOARDS",
    text: "Compite con jugadores de todo el mundo. Escala el ranking y demuestra quién es el mejor.",
    color: "magenta",
  },
  {
    icon: "rocket",
    title: "SIEMPRE CRECIENDO",
    text: "Agregamos nuevos juegos constantemente. Vuelve seguido, siempre habrá algo nuevo que jugar.",
    color: "green",
  },
];

const STATS = [
  { value: "12+", unit: "JUEGOS", note: "Y CONTANDO" },
  { value: "MILES", unit: "DE PARTIDAS", note: "JUGADAS CADA DÍA" },
  { value: "GLOBAL", unit: "RANKING", note: "COMPITE CON EL MUNDO" },
];

function SectionHead({ number, title, color }: { number: string; title: string; color: Color }) {
  return (
    <div className="section-head">
      <div className={`kicker pixel neon-${color}`}>{`// ${number}`}</div>
      <h2 className="section-title">{title}</h2>
      <div className="section-rule" />
    </div>
  );
}

export default function Home() {
  return (
    <div className="home fade-in">
      <section className="home-hero">
        <FloatingSilhouettes />
        <div className="home-hero-inner">
          <div className="hero-eyebrow pixel neon-yellow">
            ▸ INSERTA UNA MONEDA<span className="blink">_</span>
          </div>
          <h1 className="home-title">
            <span className="line-1">EL ARCADE</span> <span className="line-2">CLÁSICO ESTÁ</span>{" "}
            <span className="line-3">DE VUELTA</span>
          </h1>
          <p className="home-sub">
            Juega los mejores clásicos directamente en tu navegador.
            <br />
            Sin descargas. Sin costo. Solo diversión.
          </p>
          <div className="home-ctas">
            <Link href="/games" className="btn xl pulse">
              ▶ EXPLORAR JUEGOS
            </Link>
            <Link href="/access?tab=signup" className="btn xl magenta">
              ✦ CREAR CUENTA
            </Link>
          </div>
          <div className="hero-scroll" aria-hidden="true">
            <span>DESLIZA</span>
            <span className="arrow">▼</span>
          </div>
        </div>
      </section>

      <Reveal className="home-section">
        <SectionHead number="01" title="¿POR QUÉ ARCADE VAULT?" color="magenta" />
        <div className="feature-grid">
          {FEATURES.map(({ icon, title, text, color }, index) => (
            <div
              key={icon}
              className={`feature-card ${color}`}
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <FeatureIcon kind={icon} />
              <div className="ft-title pixel">{title}</div>
              <div className="ft-desc">{text}</div>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal className="home-section">
        <SectionHead number="02" title="JUEGOS DISPONIBLES AHORA" color="cyan" />
        <div className="mini-rail">
          {GAMES.slice(0, 6).map((game) => (
            <MiniCard key={game.id} game={game} />
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 24 }}>
          <Link href="/games" className="btn lg">
            VER TODOS LOS JUEGOS →
          </Link>
        </div>
      </Reveal>

      <Reveal className="home-stats">
        <div className="stats-inner">
          {STATS.map(({ value, unit, note }, index) => (
            <div
              key={value}
              className="stat-block"
              style={{ transitionDelay: `${index * 90}ms` }}
            >
              <div className="stat-n neon-yellow">{value}</div>
              <div className="stat-u pixel">{unit}</div>
              <div className="stat-s">{note}</div>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
