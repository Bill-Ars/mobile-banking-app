import { useState } from "react";
import { Settings, Eye, EyeOff, Plus, ArrowLeftRight, ArrowUpFromLine } from "lucide-react";
import "./BalanceCard.css";

function BalanceCard({ userName = "Kevin Brian", balance = 0, onAction }) {
  const [visible, setVisible] = useState(true);

  const formatted = balance.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <div className="balance-card">

      <div className="balance-top">
        <div>
          <span className="greeting-label">Bom dia,</span>
          <h2 className="greeting-name">{userName}</h2>
        </div>

        <button className="settings-btn" aria-label="Definições">
          <Settings size={18} />
        </button>
      </div>

      <div className="balance-section">
        <span className="balance-label">Saldo</span>

        <div className="balance-row">
          <h1 className="balance-amount">
            {visible ? `MZN ${formatted}` : "••••••"}
          </h1>

          <button
            className="eye-btn"
            onClick={() => setVisible(!visible)}
            aria-label="Alternar visibilidade do saldo"
          >
            {visible ? <Eye size={18} /> : <EyeOff size={18} />}
          </button>
        </div>
      </div>

      <div className="quick-actions">
        <button className="action-btn" onClick={() => onAction?.("topup")}>
          <span className="action-icon">
            <Plus size={20} />
          </span>
          Depositar
        </button>

        <button className="action-btn" onClick={() => onAction?.("transfer")}>
          <span className="action-icon">
            <ArrowLeftRight size={20} />
          </span>
          Transferir
        </button>

        <button className="action-btn" onClick={() => onAction?.("withdraw")}>
          <span className="action-icon">
            <ArrowUpFromLine size={20} />
          </span>
          Levantar
        </button>
      </div>

    </div>
  );
}

export default BalanceCard;