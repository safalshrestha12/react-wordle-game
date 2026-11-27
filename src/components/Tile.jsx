export default function Tile({ letter = "", status = "", active = false, pop = false, index = 0 }) {
  const classes = ["tile", letter ? "filled" : "", active ? "active" : "", status]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={`${classes}${pop ? " tile-pop" : ""}`}
      style={status ? { animationDelay: `${index * 100}ms` } : undefined}
      aria-label={letter ? `${letter}${status ? `, ${status}` : ""}` : "empty"}
    >
      {letter}
    </div>
  );
}
