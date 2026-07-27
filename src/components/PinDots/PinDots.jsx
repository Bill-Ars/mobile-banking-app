import "./PinDots.css";

function PinDots({ filledCount }) {
  return (
    <div className="pin-dots">
      <div className={filledCount >= 1 ? "pin-dot filled" : "pin-dot"}></div>
      <div className={filledCount >= 2 ? "pin-dot filled" : "pin-dot"}></div>
      <div className={filledCount >= 3 ? "pin-dot filled" : "pin-dot"}></div>
      <div className={filledCount >= 4 ? "pin-dot filled" : "pin-dot"}></div>
      <div className={filledCount >= 5 ? "pin-dot filled" : "pin-dot"}></div>
      <div className={filledCount >= 6 ? "pin-dot filled" : "pin-dot"}></div>
    </div>
  );
}

export default PinDots;