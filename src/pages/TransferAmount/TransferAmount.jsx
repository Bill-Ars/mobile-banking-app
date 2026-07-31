import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import "./TransferAmount.css";

import NumericKeypad from "../../components/NumericKeypad/NumericKeypad";
import Button from "../../components/Button/Button";

function TransferAmount() {
  const navigate = useNavigate();
  const { state: contact } = useLocation();




  if (!contact) {
    navigate(-1);
    return null;
  }



  const [amount, setAmount] = useState("");


  function handleKeyPress(key) {
    setAmount((prev) => prev + key);
  }



  function handleBackspace() {
    setAmount((prev) => prev.slice(0, -1));
  }



  function handleConfirm() {
    if (!amount) return;

    navigate("/transfer-review", {
      state: {
        contact,
        amount,
      },
    });
  }



  return (
    <div className="transfer-amount">
      <div className="transfer-header">
        <button
          className="back-btn"
          type="button"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={20} />
        </button>

        <h2>Digite o Valor</h2>
      </div>

      <div className="contact-card">
        <div
          className="avatar"
          style={{ backgroundColor: contact.color }}
        >
          {contact.initials}
        </div>

        <div>
          <h3>{contact.name}</h3>
          <p>{contact.phone}</p>
        </div>
      </div>



      <div className="amount">
        <p>Insira o Valor</p>

        <h1>MZN {amount || "0"}</h1>
      </div>

      <NumericKeypad
        onKeyPress={handleKeyPress}
        onBackspace={handleBackspace}
      />

      <div className="confirm-button">
        <Button
          text="Confirmar"
          disabled={!amount}
          onClick={handleConfirm}
        />
      </div>
    </div>
  );
}

export default TransferAmount;


