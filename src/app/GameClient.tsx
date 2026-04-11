"use client";

import { useState } from "react";
import type { Player } from "@/lib/players";
import { checkGuess, getRandomPlayer, type GuessResult } from "@/lib/game";

type GuessWithResult = {
  player: Player;
  result: GuessResult;
};

const MAX_GUESSES = 8;

export default function GameClient({ players }: { players: Player[] }) {
  const [target, setTarget] = useState<Player>(() => getRandomPlayer(players));
  const [filteredPlayers, setFilteredPlayers] = useState<Player[]>([]);
  const [guessInput, setGuessInput] = useState("");
  const [message, setMessage] = useState("");
  const [guesses, setGuesses] = useState<GuessWithResult[]>([]);
  const [isWon, setIsWon] = useState(false);
  const [isLost, setIsLost] = useState(false);

  const guessesRemaining = MAX_GUESSES - guesses.length;
  const gameOver = isWon || isLost;

  function resetGame() {
    setTarget(getRandomPlayer(players));
    setFilteredPlayers([]);
    setGuessInput("");
    setMessage("");
    setGuesses([]);
    setIsWon(false);
    setIsLost(false);
  }

  function handleGuess() {
    if (gameOver) {
      return;
    }

    const trimmedGuess = guessInput.trim().toLowerCase();

    if (!trimmedGuess) {
      setMessage("Please enter a player name.");
      return;
    }

    const matchedPlayer = players.find(
      (player) => player.Playername.toLowerCase() === trimmedGuess
    );

    if (!matchedPlayer) {
      setMessage("That player is not in the list. Check spelling and try again.");
      return;
    }

    const alreadyGuessed = guesses.some(
      (entry) => entry.player.Playername.toLowerCase() === trimmedGuess
    );

    if (alreadyGuessed) {
      setMessage("You already guessed that player.");
      return;
    }

    const result = checkGuess(matchedPlayer, target);
    const updatedGuesses = [...guesses, { player: matchedPlayer, result }];

    setGuesses(updatedGuesses);
    setGuessInput("");
    setFilteredPlayers([]);

    if (matchedPlayer.Playername === target.Playername) {
      setIsWon(true);
      setMessage(`Correct! You guessed ${target.Playername} in ${updatedGuesses.length} tries.`);
      return;
    }

    if (updatedGuesses.length >= MAX_GUESSES) {
      setIsLost(true);
      setMessage(`Game over. The correct player was ${target.Playername}.`);
      return;
    }

    setMessage(
      `${matchedPlayer.Playername} is not the correct player. ${MAX_GUESSES - updatedGuesses.length} guesses left.`
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white px-4 py-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              PL Player Guess App
            </h1>
            <p className="mt-2 text-slate-300">
              Guess the hidden Premier League player.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-slate-300">
            Guesses remaining: <span className="font-semibold text-white">{guessesRemaining}</span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-lg">
          <label htmlFor="guess" className="mb-2 block text-sm font-medium text-slate-200">
            Enter player name
          </label>

          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id="guess"
              type="text"
              value={guessInput}
              onChange={(e) => {
                const value = e.target.value;
                setGuessInput(value);

                if (!value) {
                  setFilteredPlayers([]);
                  return;
                }

                const matches = players
                  .filter((player) =>
                    player.Playername.toLowerCase().includes(value.toLowerCase())
                  )
                  .slice(0, 5);

                setFilteredPlayers(matches);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleGuess();
                }
              }}
              placeholder="Example: Bukayo Saka"
              disabled={gameOver}
              className="flex-1 rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none placeholder:text-slate-400 focus:border-slate-500 disabled:cursor-not-allowed disabled:opacity-60"
            />

            <button
              onClick={handleGuess}
              disabled={gameOver}
              className="rounded-xl bg-white px-5 py-3 font-medium text-slate-950 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Submit Guess
            </button>

            <button
              onClick={resetGame}
              className="rounded-xl border border-slate-700 bg-slate-800 px-5 py-3 font-medium text-white transition hover:bg-slate-700"
            >
              New Game
            </button>
          </div>

          {filteredPlayers.length > 0 && !gameOver && (
            <div className="mt-2 rounded-xl border border-slate-700 bg-slate-800 shadow-lg">
              {filteredPlayers.map((player) => (
                <button
                  key={player.Playername}
                  onClick={() => {
                    setGuessInput(player.Playername);
                    setFilteredPlayers([]);
                  }}
                  className="block w-full px-4 py-2 text-left text-sm hover:bg-slate-700"
                >
                  {player.Playername}
                </button>
              ))}
            </div>
          )}

          {message && (
            <p className="mt-4 text-sm text-slate-300">{message}</p>
          )}
        </div>

        <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-lg">
          <h2 className="mb-4 text-xl font-semibold">Guess History</h2>

          {guesses.length === 0 ? (
            <p className="text-slate-400">No guesses yet.</p>
          ) : (
            <div className="space-y-4">
              {guesses.map((entry, index) => (
                <div
                  key={`${entry.player.Playername}-${index}`}
                  className="rounded-xl border border-slate-800 bg-slate-950 p-4"
                >
                  <p className="mb-3 text-lg font-semibold">
                    {entry.player.Playername}
                  </p>

                  <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
                    <FeedbackRow
                      label="Team"
                      value={entry.player.Team}
                      status={entry.result.team}
                    />
                    <FeedbackRow
                      label="Position"
                      value={entry.player.Position}
                      status={entry.result.position}
                    />
                    <FeedbackRow
                      label="Country"
                      value={entry.player.Country}
                      status={entry.result.country}
                    />
                    <FeedbackRow
                      label="Shirt Number"
                      value={String(entry.player.Shirtnumber)}
                      status={entry.result.shirtNumber}
                    />
                    <FeedbackRow
                      label="Age"
                      value={String(entry.player.Age)}
                      status={entry.result.age}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

function FeedbackRow({
  label,
  value,
  status,
}: {
  label: string;
  value: string;
  status: string;
}) {
  const statusStyles =
    status === "correct"
      ? "border-green-500/40 bg-green-500/10 text-green-300"
      : status === "higher" || status === "lower"
      ? "border-yellow-500/40 bg-yellow-500/10 text-yellow-300"
      : "border-slate-700 bg-slate-800 text-slate-300";

  return (
    <div className={`rounded-lg border px-3 py-2 ${statusStyles}`}>
      <p className="text-xs uppercase tracking-wide opacity-80">{label}</p>
      <p className="font-medium">{value}</p>
      <p className="text-xs opacity-80">Status: {status}</p>
    </div>
  );
}