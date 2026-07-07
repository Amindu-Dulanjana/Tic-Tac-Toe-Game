import type { BoardState, Player, Difficulty } from "../types";

export const LINES: number[][] = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6],            // diagonals
];

export interface GameResult {
  winner: Player | "draw";
  line: number[] | null;
}

/**
 * Checks the board for a win or draw. Returns null if the game is still in progress.
 */
export function checkResult(board: BoardState): GameResult | null {
  for (const line of LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a] as Player, line };
    }
  }
  if (board.every((cell) => cell !== null)) {
    return { winner: "draw", line: null };
  }
  return null;
}

/**
 * Returns the indices of all empty cells.
 */
export function availableMoves(board: BoardState): number[] {
  return board.reduce<number[]>((acc, cell, i) => (cell ? acc : [...acc, i]), []);
}

/**
 * Checks every available move for `player` and returns the index that would
 * immediately win the game for them, or null if no such move exists.
 */
function findWinningMove(board: BoardState, player: Player): number | null {
  for (const index of availableMoves(board)) {
    const trial = [...board];
    trial[index] = player;
    const outcome = checkResult(trial);
    if (outcome && outcome.winner === player) return index;
  }
  return null;
}

/**
 * Medium difficulty: win if possible, otherwise block, otherwise take the
 * center, otherwise play randomly. Beatable via forks, unlike Hard.
 */
function pickMediumMove(board: BoardState, ai: Player, human: Player): number {
  const winningMove = findWinningMove(board, ai);
  if (winningMove !== null) return winningMove;

  const blockingMove = findWinningMove(board, human);
  if (blockingMove !== null) return blockingMove;

  if (board[4] === null) return 4;

  const moves = availableMoves(board);
  return moves[Math.floor(Math.random() * moves.length)];
}

interface ScoredMove {
  index: number;
  score: number;
}

/**
 * Full minimax search. Recursively scores every possible continuation of
 * the game assuming both players play optimally, then returns the best
 * {index, score} for whichever player is moving at this node.
 * +10 favors the AI, -10 favors the human, 0 is a draw.
 */
function minimax(
  board: BoardState,
  player: Player,
  ai: Player,
  human: Player
): ScoredMove {
  const outcome = checkResult(board);

  if (outcome) {
    if (outcome.winner === ai) return { index: -1, score: 10 };
    if (outcome.winner === human) return { index: -1, score: -10 };
    return { index: -1, score: 0 };
  }

  const scoredMoves: ScoredMove[] = availableMoves(board).map((index) => {
    const trial = [...board];
    trial[index] = player;

    const nextPlayer = player === ai ? human : ai;
    const { score } = minimax(trial, nextPlayer, ai, human);

    return { index, score };
  });

  return player === ai
    ? scoredMoves.reduce((best, m) => (m.score > best.score ? m : best))
    : scoredMoves.reduce((best, m) => (m.score < best.score ? m : best));
}

/**
 * Picks the AI's move based on difficulty:
 * - easy: always random
 * - medium: win/block/center heuristic, otherwise random
 * - hard: full minimax search (unbeatable)
 */
export function pickAiMove(
  board: BoardState,
  difficulty: Difficulty,
  ai: Player,
  human: Player
): number {
  const moves = availableMoves(board);

  if (difficulty === "easy") {
    return moves[Math.floor(Math.random() * moves.length)];
  }

  if (difficulty === "medium") {
    return pickMediumMove(board, ai, human);
  }

  return minimax(board, ai, ai, human).index;
}