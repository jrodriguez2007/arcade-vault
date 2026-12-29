import type { ScoreRow } from "@/lib/scores";

export function Leaderboard({ scores }: { scores: ScoreRow[] }) {
  return (
    <div className="leaderboard">
      <h3>MEJORES PUNTUACIONES</h3>
      {scores.map(({ rank, name, score, date }) => (
        <div key={name} className={"lb-row" + (rank <= 3 ? ` top${rank}` : "")}>
          <div className="rk">#{String(rank).padStart(2, "0")}</div>
          <div className="pl">
            {name}
            <div style={{ fontSize: 10, color: "var(--ink-faint)", letterSpacing: "0.1em" }}>
              {date}
            </div>
          </div>
          <div className="sc">{score.toLocaleString("es-ES")}</div>
        </div>
      ))}
    </div>
  );
}
