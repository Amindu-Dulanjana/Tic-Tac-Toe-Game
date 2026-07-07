export type Player = "X" | "O";
export type CellValue = Player | null;
export type BoardState = CellValue[];
export type Difficulty = "easy" | "medium" | "hard";

export interface Scores {
  X: number;
  O: number;
  draws: number;
}