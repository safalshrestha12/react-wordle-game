import "../styles/Modal.css";

export default function GameOverModal({ won, solutionWord, onPlayAgain }) {
  return (
    <div className="modal-backdrop">
      <section
        className="game-over-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <h2 id="modal-title">{won ? "Brilliant!" : "Game over"}</h2>
        <p>{won ? "You guessed the word!" : <>The word was <strong>{solutionWord}</strong>.</>}</p>
        <button className="play-again-button" type="button" onClick={onPlayAgain}>
          Play Again
        </button>
      </section>
    </div>
  );
}
