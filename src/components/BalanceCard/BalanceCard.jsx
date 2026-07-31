import { useState } from "react";
import {
  Settings,
  Eye,
  EyeOff,
  Plus,
  ArrowLeftRight,
  ArrowUpFromLine,
} from "lucide-react";

import "./BalanceCard.css";

function BalanceCard({ userName, balance, onAction }) {
  const [visible, setVisible] = useState(true);

  return (
    <div className="balance-card">

      <div className="balance-top">
        <div>
          <span className="greeting-label">Hello,</span>
          <h2 className="greeting-name">{userName}</h2>
        </div>

        <button className="settings-btn">
          <Settings size={20} />
        </button>
      </div>

      <div className="balance-section">
        <span className="balance-label">Saldo</span>

        <div className="balance-row">

          <h1 className="balance-amount">
            {visible ? `MZN ${balance}` : "**********"}
          </h1>

          <button
            className="eye-btn"
            onClick={() => setVisible(!visible)}>

            {visible ? <Eye size={18} /> : <EyeOff size={18} />}

          </button>

        </div>
      </div>

      <div className="quick-actions">

        <button
          className="action-btn"
          onClick={() => onAction("depositar")}
        >
          <Plus size={20} />
          Depositar
        </button>


        


        <button
          className="action-btn"
          onClick={() => onAction("transfer")}
        >
          <ArrowLeftRight size={20} />
          Transferir
        </button>



        <button
          className="action-btn"
          onClick={() => onAction("levantar")}
        >
          <ArrowUpFromLine size={20} />
          Levantar
        </button>


      </div>

    </div>
  );
}

export default BalanceCard;