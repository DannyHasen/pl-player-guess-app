import fs from "fs";
import path from "path";
import Papa from "papaparse";

export type Player = {
  Playername: string;
  Country: string;
  Team: string;
  Position: string;
  Shirtnumber: number;
  Age: number;
};

export function getPlayers(): Player[] {
  const filePath = path.join(process.cwd(), "src", "data", "players.csv");
  const fileContents = fs.readFileSync(filePath, "utf8");

  const parsed = Papa.parse<Player>(fileContents, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (header) => header.trim(),
  });

  return parsed.data.map((player) => ({
    Playername: player.Playername?.trim() ?? "",
    Country: player.Country?.trim() ?? "",
    Team: player.Team?.trim() ?? "",
    Position: player.Position?.trim() ?? "",
    Shirtnumber: Number(player.Shirtnumber),
    Age: Number(player.Age),
  }));
}