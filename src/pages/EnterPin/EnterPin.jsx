import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "./EnterPin.css";

import Header from "../../components/Header/Header";
import PinDots from "../../components/PinDots/PinDots";
import NumericKeypad from "../../components/NumericKeypad/NumericKeypad";

const PIN_LENGTH = 4;
const CORRECT_PIN = "1234";

function EnterPin() {
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  const handleKeyPress = (digit) => {
    if (pin.length >= PIN_LENGTH) return;

    const newPin = pin + digit;
    setPin(newPin);
    setError(false);

    if (newPin.length === PIN_LENGTH) {
      const isCorrect = newPin === CORRECT_PIN;

      setTimeout(() => {
        if (isCorrect) {
          navigate("/home");
        } else {
          setError(true);
          setPin("");
        }
      }, 300);
    }
  };

  const handleBackspace = () => {
    setPin(pin.slice(0, -1));
    setError(false);
  };

  return (
    <div className="enter-pin">

      <Header />

      <div className="enter-pin-container">

        <h1>Enter PIN</h1>

        <p>
          Please enter your 4-digit PIN to access your account.
        </p>

        <PinDots length={PIN_LENGTH} filledCount={pin.length} error={error} />

        {error && (
          <span className="pin-error">Incorrect PIN. Try again.</span>
        )}

        <NumericKeypad
          onKeyPress={handleKeyPress}
          onBackspace={handleBackspace}
        />

      </div>

    </div>
  );
}

export default EnterPin;