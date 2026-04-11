import { getPlayers } from "@/lib/players";
import GameClient from "./GameClient";

export default function Home() {
  const players = getPlayers();

  return <GameClient players={players} />;
}