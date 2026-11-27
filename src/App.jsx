import { useState } from "react";
import GameBoard from "./components/GameBoard.jsx";
import GameOverModal from "./components/GameOverModal.jsx";
import HowToPlayModal from "./components/HowToPlayModal.jsx";
import Keyboard from "./components/Keyboard.jsx";
import { GAME_STATUS, useWordle } from "./hooks/useWordle.js";
import "./styles/App.css";

export default function App() {
  const [isHowToOpen, setIsHowToOpen] = useState(false);
  const game = useWordle(isHowToOpen);
  const isGameOver = game.gameStatus !== GAME_STATUS.IN_PROGRESS;

  return (
    <main className="app-shell">
      <header className="app-header">
        <button
          className="help-button"
          type="button"
          onClick={() => setIsHowToOpen(true)}
          aria-label="How to Play"
          aria-haspopup="dialog"
        >
          ?
        </button>
        <div className="header-brand">
          <h1>WORDLE</h1>
          <p>Guess the 5-letter word in 6 tries.</p>
        </div>
        <div className="header-spacer" aria-hidden="true" />
      </header>

      <div className="game-content">
        <div className="message-slot" role="status" aria-live="assertive">
          {game.message && <span className="toast-message">{game.message}</span>}
        </div>
        <GameBoard
          pastGuesses={game.pastGuesses}
          currentGuess={game.currentGuess}
          shakeId={game.shakeId}
        />
        <Keyboard
          onInput={game.handleInput}
          keyStatuses={game.keyStatuses}
          disabled={isGameOver || isHowToOpen}
        />
      </div>

      {isHowToOpen && <HowToPlayModal onClose={() => setIsHowToOpen(false)} />}

      {isGameOver && (
        <GameOverModal
          won={game.gameStatus === GAME_STATUS.WON}
          solutionWord={game.solutionWord}
          onPlayAgain={game.resetGame}
        />
      )}
    </main>
  );
}
