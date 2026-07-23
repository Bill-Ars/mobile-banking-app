import "./NumericKeypad.css";

const keys = [
  "1", "2", "3",
  "4", "5", "6",
  "7", "8", "9",
  "", "0", "back"
];

function NumericKeypad({ onKeyPress, onBackspace }) {
  const handleClick = (key) => {
    if (key === "") return;
    if (key === "back") {
      onBackspace();
    } else {
      onKeyPress(key);
    }
  };

  return (
    <div className="keypad">
      {keys.map((key, index) => (
        <button
          key={index}
          className={`keypad-key ${key === "" ? "empty" : ""}`}
          onClick={() => handleClick(key)}
          disabled={key === ""}
        >
          {key === "back" ? "⌫" : key}
        </button>
      ))}
    </div>
  );
}

export default NumericKeypad;