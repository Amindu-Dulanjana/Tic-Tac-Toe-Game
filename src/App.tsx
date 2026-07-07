import { useEffect, useState } from "react";
import type { BoardState, Player, Scores, Difficulty } from "./types";
import { checkResult, pickAiMove, type GameResult } from "./lib/gameLogic";
import Board from "./components/Board";
import Scoreboard from "./components/Scoreboard";
import Controls from "./components/Controls";
import DifficultySelector from "./components/DifficultySelector";
import { motion, AnimatePresence } from "framer-motion";

const EMPTY_BOARD: BoardState = Array(9).fill(null);
const HUMAN: Player = "X";
const AI: Player = "O";

function App() {
  const [board, setBoard] = useState<BoardState>(EMPTY_BOARD);
  const [turn, setTurn] = useState<Player>("X");
  const [result, setResult] = useState<GameResult | null>(null);
  const [scores, setScores] = useState<Scores>({ X: 0, O: 0, draws: 0 });
  const [difficulty, setDifficulty] = useState<Difficulty>("medium");
  const [thinking, setThinking] = useState(false);


  const handleDifficultyChange = (level: Difficulty) => {
    setDifficulty(level);
    handleRestartRound();
  };

  const applyMove = (index: number, player: Player, currentBoard: BoardState) => {
    const nextBoard = [...currentBoard];
    nextBoard[index] = player;
    setBoard(nextBoard);

    const outcome = checkResult(nextBoard);
    if (outcome) {
      setResult(outcome);
      if (outcome.winner === "draw") {
        setScores((s) => ({ ...s, draws: s.draws + 1 }));
      } else {
        setScores((s) => ({ ...s, [outcome.winner]: s[outcome.winner as Player] + 1 }));
      }
    } else {
      setTurn(player === HUMAN ? AI : HUMAN);
    }
  };

  const handleCellClick = (index: number) => {
    if (board[index] !== null) return;
    if (result !== null) return;
    if (turn !== HUMAN) return;
    if (thinking) return;

    applyMove(index, HUMAN, board);
  };

  // Trigger the AI's move whenever it becomes O's turn
  useEffect(() => {
    if (turn === AI && !result) {
      setThinking(true);
      const timer = setTimeout(() => {
        const move = pickAiMove(board, difficulty, AI, HUMAN);
        applyMove(move, AI, board);
        setThinking(false);
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [turn, result, board, difficulty]);

  const handleRestartRound = () => {
    setBoard(EMPTY_BOARD);
    setTurn("X");
    setResult(null);
  };

  const handleResetScores = () => {
    handleRestartRound();
    setScores({ X: 0, O: 0, draws: 0 });
  };

  const statusText = result
    ? result.winner === "draw"
      ? "Draw!"
      : `${result.winner} wins!`
    : turn === HUMAN
      ? "Your turn"
      : thinking
        ? "AI is thinking…"
        : "AI's turn";

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 p-6">
      <div className="w-full max-w-sm space-y-4">
        <DifficultySelector value={difficulty} onChange={handleDifficultyChange} />
        <Scoreboard scores={scores} turn={turn} gameOver={!!result} />
        <AnimatePresence mode="wait">
          <motion.p
            key={statusText}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.15 }}
            className="text-center text-slate-400"
          >
            {statusText}
          </motion.p>
        </AnimatePresence>
        <Board
          board={board}
          onCellClick={handleCellClick}
          winLine={result?.line ?? null}
          interactionsLocked={!!result || thinking}
        />
        <Controls onRestartRound={handleRestartRound} onResetScores={handleResetScores} />
      </div>
    </div>
  );
}

export default App;