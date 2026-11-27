import Tile from "./Tile.jsx";

export default function Row({ guess = "", result = [], current = false }) {
  return (
    <div className={`board-row${current ? " current-row" : ""}`}>
      {Array.from({ length: 5 }, (_, index) => (
        <Tile
          key={index}
          letter={guess[index] ?? ""}
          status={result[index] ?? ""}
          active={current && index === guess.length}
          pop={current && index === guess.length - 1}
          index={index}
        />
      ))}
    </div>
  );
}
