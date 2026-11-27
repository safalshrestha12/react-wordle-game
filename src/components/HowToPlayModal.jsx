import { useEffect } from "react";
import "../styles/Modal.css";

const EXAMPLES = [
  { letter: "W", status: "correct", label: "Green: the letter is correct and in the right position." },
  { letter: "I", status: "present", label: "Yellow: the letter is in the word, but in another position." },
  { letter: "A", status: "absent", label: "Gray: the letter is not in the word." },
];

export default function HowToPlayModal({ onClose }) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div className="modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section
        className="game-over-modal how-to-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="how-to-title"
      >
        <div className="modal-heading">
          <h2 id="how-to-title">How to Play</h2>
          <button className="close-modal-button" type="button" onClick={onClose} aria-label="Close instructions">
            ×
          </button>
        </div>
        <ol className="instructions-list">
          <li>Guess the hidden five-letter word in six attempts.</li>
          <li>Enter letters with your physical keyboard or the on-screen keyboard.</li>
          <li>Press Enter to submit a complete five-letter word.</li>
          <li>Press Backspace to remove the last letter.</li>
        </ol>
        <div className="example-list" aria-label="Tile color examples">
          {EXAMPLES.map(({ letter, status, label }) => (
            <div className="example-row" key={status}>
              <span className={`example-tile ${status}`} aria-hidden="true">{letter}</span>
              <p>{label}</p>
            </div>
          ))}
        </div>
        <button className="play-again-button instructions-button" type="button" onClick={onClose}>
          Got it
        </button>
      </section>
    </div>
  );
}
