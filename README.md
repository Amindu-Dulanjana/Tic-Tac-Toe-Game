# Tic-Tac-Toe — React + TypeScript

A Tic-Tac-Toe game with a minimax-powered unbeatable AI, built to practice
React state management, TypeScript, and game-tree search algorithms.

## Live Demo
[link once deployed — see below]

## Features
- Human vs AI with three difficulty levels
  - Easy: random moves
  - Medium: win/block heuristic with center preference
  - Hard: full minimax search (mathematically unbeatable)
- Scoreboard with win/draw tracking
- Restart round / reset scores
- Animated piece placement and winning-line highlight (Framer Motion)
- Responsive, dark-themed UI

## Tech Stack
React 19 · TypeScript · Vite · Tailwind CSS · Framer Motion

## Running locally
\`\`\`bash
git clone https://github.com/YOUR_USERNAME/tic-tac-toe.git
cd tic-tac-toe
npm install
npm run dev
\`\`\`

## Architecture notes
Game logic (`src/lib/gameLogic.ts`) is written as pure functions with no
React dependency, which keeps win-detection and the AI algorithms easy to
reason about and unit test independently of the UI.

## What I learned
- Implementing minimax recursion and understanding maximizing/minimizing
  player perspectives
- Managing derived state and side effects with `useEffect` for the AI's
  delayed move
- Structuring a small React app with clear separation between pure logic,
  presentational components, and stateful container components
