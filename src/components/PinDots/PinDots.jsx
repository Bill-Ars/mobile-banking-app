import "./PinDots.css";

function PinDots({ length = 6, filledCount = 0 }) {
  return (
    <div className="pin-dots">
      {Array.from({ length }).map((_, index) => (
        <div
          key={index}
          className={`pin-dot ${index < filledCount ? "filled" : ""}`}
        />
      ))}
    </div>
  );
}

export default PinDots;