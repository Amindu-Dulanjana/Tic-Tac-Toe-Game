import { motion } from "framer-motion";
import type { BoardState } from "../types";
import Cell from "./Cell";

interface BoardProps {
  board: BoardState;
  onCellClick: (index: number) => void;
  winLine: number[] | null;
  interactionsLocked: boolean;
}

export default function Board({ board, onCellClick, winLine, interactionsLocked }: BoardProps) {
  return (
    <motion.div
      layout
      className="game-board grid grid-cols-3 gap-2 p-3 rounded-2xl bg-slate-900/60 border border-slate-800"
    >
      {board.map((cell, index) => (
        <Cell
          key={index}
          value={cell}
          onClick={() => onCellClick(index)}
          disabled={!!cell || interactionsLocked}
          isWinCell={winLine?.includes(index) ?? false}
        />
      ))}
    </motion.div>
  );
}