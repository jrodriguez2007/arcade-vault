import { notFound } from "next/navigation";
import { GamePlayer } from "@/components/game-player";
import { GAMES, getGame } from "@/lib/games";

// Mismo criterio que en el detalle: ver app/juego/[id]/page.tsx.
export const instant = false;

export function generateStaticParams() {
  return GAMES.map(({ id }) => ({ id }));
}

export default async function GamePlayerPage({ params }: PageProps<"/juego/[id]/jugar">) {
  const { id } = await params;
  const game = getGame(id);
  if (!game) notFound();

  return <GamePlayer game={game} />;
}
