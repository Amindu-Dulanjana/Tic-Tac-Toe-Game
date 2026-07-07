interface ControlsProps {
  onRestartRound: () => void;
  onResetScores: () => void;
}

export default function Controls({ onRestartRound, onResetScores }: ControlsProps) {
  return (
    <div className="flex gap-2">
      <button
        onClick={onRestartRound}
        className="flex-1 py-2.5 rounded-lg text-sm text-slate-300 border border-slate-800 hover:border-slate-600 transition-colors"
      >
        Restart round
      </button>
      <button
        onClick={onResetScores}
        className="px-4 py-2.5 rounded-lg text-sm text-slate-500 hover:text-slate-300 transition-colors"
      >
        Reset scores
      </button>
    </div>
  );
}