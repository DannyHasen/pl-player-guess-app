import { Player } from "./players";

export type GuessResult = {
  team: "correct" | "wrong";
  position: "correct" | "wrong";
  country: "correct" | "wrong";
  shirtNumber: "correct" | "higher" | "lower";
  age: "correct" | "higher" | "lower";
};

export function getRandomPlayer(players: Player[]): Player {
  const randomIndex = Math.floor(Math.random() * players.length);
  return players[randomIndex];
}

export function checkGuess(
  guess: Player,
  target: Player
): GuessResult {
  return {
    team: guess.Team === target.Team ? "correct" : "wrong",
    position:
      guess.Position === target.Position ? "correct" : "wrong",
    country:
      guess.Country === target.Country ? "correct" : "wrong",
    shirtNumber:
      guess.Shirtnumber === target.Shirtnumber
        ? "correct"
        : guess.Shirtnumber > target.Shirtnumber
        ? "lower"
        : "higher",
    age:
      guess.Age === target.Age
        ? "correct"
        : guess.Age > target.Age
        ? "lower"
        : "higher",
  };
}