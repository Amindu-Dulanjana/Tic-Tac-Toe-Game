import type { Player, Scores } from "../types";

interface ScoreboardProps {
  scores: Scores;
  turn: Player;
  gameOver: boolean;
}

export default function Scoreboard({ scores, turn, gameOver }: ScoreboardProps) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <div
        className={`rounded-xl border px-4 py-3 flex items-center justify-between transition-colors ${
          turn === "X" && !gameOver
            ? "border-emerald-400/60 bg-emerald-400/5"
            : "border-slate-800 bg-slate-900/40"
        }`}
      >
        <span className="text-emerald-400 font-bold text-xl">X</span>
        <span className="text-2xl font-mono text-slate-100">{scores.X}</span>
      </div>
      <div
        className={`rounded-xl border px-4 py-3 flex items-center justify-between transition-colors ${
          turn === "O" && !gameOver
            ? "border-fuchsia-400/60 bg-fuchsia-400/5"
            : "border-slate-800 bg-slate-900/40"
        }`}
      >
        <span className="text-fuchsia-400 font-bold text-xl">O</span>
        <span className="text-2xl font-mono text-slate-100">{scores.O}</span>
      </div>
    </div>
  );
}