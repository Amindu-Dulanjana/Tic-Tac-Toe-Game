import { motion, AnimatePresence } from "framer-motion";
import type { CellValue } from "../types";

interface CellProps {
  value: CellValue;
  onClick: () => void;
  disabled: boolean;
  isWinCell: boolean;
}

export default function Cell({ value, onClick, disabled, isWinCell }: CellProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`aspect-square rounded-lg flex items-center justify-center transition-colors duration-150 disabled:cursor-default ${isWinCell
          ? "bg-amber-400/10 border border-amber-400/50"
          : "bg-slate-900 border border-slate-800 hover:border-slate-600"
        }`}
    >
      <AnimatePresence>
        {value && (
          <motion.span
            initial={{ scale: 0, opacity: 0 }}
            animate={
              isWinCell
                ? { scale: [1, 1.15, 1], opacity: 1 }
                : { scale: 1, opacity: 1 }
            }
            transition={
              isWinCell
                ? { duration: 0.6, repeat: Infinity, repeatDelay: 0.4 }
                : { type: "spring", stiffness: 500, damping: 25 }
            }
            className={`text-3xl font-bold ${isWinCell
                ? "text-amber-300"
                : value === "X"
                  ? "text-emerald-400"
                  : "text-fuchsia-400"
              }`}
          >
            {value}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}