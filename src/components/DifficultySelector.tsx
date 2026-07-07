import type { Difficulty } from "../types";

const LEVELS: Difficulty[] = ["easy", "medium", "hard"];

interface DifficultySelectorProps {
  value: Difficulty;
  onChange: (level: Difficulty) => void;
}

export default function DifficultySelector({ value, onChange }: DifficultySelectorProps) {
  return (
    <div className="grid grid-cols-3 gap-1.5">
      {LEVELS.map((level) => (
        <button
          key={level}
          onClick={() => onChange(level)}
          className={`py-2.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-all border ${
            value === level
              ? "bg-slate-100 text-slate-950 border-slate-100"
              : "bg-transparent text-slate-500 border-slate-800 hover:border-slate-600 hover:text-slate-300"
          }`}
        >
          {level}
        </button>
      ))}
    </div>
  );
}