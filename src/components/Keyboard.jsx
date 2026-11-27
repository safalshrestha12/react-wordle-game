import "../styles/Keyboard.css";

const KEY_ROWS = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["ENTER", "Z", "X", "C", "V", "B", "N", "M", "BACKSPACE"],
];

export default function Keyboard({ onInput, keyStatuses, disabled }) {
  return (
    <div className="keyboard" aria-label="On-screen keyboard">
      {KEY_ROWS.map((row, rowIndex) => (
        <div className="keyboard-row" key={rowIndex}>
          {row.map((key) => {
            const isAction = key === "ENTER" || key === "BACKSPACE";
            return (
              <button
                className={`key${isAction ? " key-wide" : ""}${keyStatuses[key] ? ` ${keyStatuses[key]}` : ""}`}
                key={key}
                type="button"
                onClick={() => onInput(key)}
                disabled={disabled}
                aria-label={key === "BACKSPACE" ? "Backspace" : key === "ENTER" ? "Enter" : key}
              >
                {key === "BACKSPACE" ? "⌫" : key}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
