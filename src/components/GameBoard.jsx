import Row from "./Row.jsx";
import "../styles/GameBoard.css";

export default function GameBoard({ pastGuesses, currentGuess, shakeId }) {
  return (
    <section
      className={`game-board${shakeId ? " shake" : ""}`}
      aria-label="Wordle game board"
      aria-live="polite"
      key={shakeId}
    >
      {Array.from({ length: 6 }, (_, index) => {
        const submittedGuess = pastGuesses[index];
        const isCurrentRow = !submittedGuess && index === pastGuesses.length;
        return (
          <Row
            key={index}
            guess={submittedGuess?.word ?? (isCurrentRow ? currentGuess : "")}
            result={submittedGuess?.result ?? []}
            current={isCurrentRow}
          />
        );
      })}
    </section>
  );
}
