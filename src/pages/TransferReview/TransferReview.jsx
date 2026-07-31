import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  UtensilsCrossed,
  Gift,
  Receipt,
  Car,
  Gamepad2,
} from "lucide-react";

import Button from "../../components/Button/Button";
import TransferSummaryCard from "../../components/TransferSummaryCard/TransferSummaryCard";

import "./TransferReview.css";

function TransferReview() {

  const navigate = useNavigate();
  const { state } = useLocation();

  const [category, setCategory] = useState("Presentes");

  const amount = state?.amount || 0;
  const contact = state?.contact;


  function handleConfirm() {

    navigate("/transaction-success", {
      state: {
        amount: amount,
        contact: contact,
        category: category,
      },
    });

  }


  return (
    <div className="transfer-review">

      <div className="review-header">

        <button onClick={() => navigate(-1)}>
          <ArrowLeft size={20} />
        </button>

        <h2>Revisão de Transferência</h2>

      </div>


      <TransferSummaryCard
        amount={amount}
        contact={contact}
      />


      <div className="category">

        <h3>Escolha a Categoria</h3>


        <div className="category-grid">

          <button
            className={
              category === "Comida & Bebidas"
                ? "category-item active"
                : "category-item"
            }
            onClick={() => setCategory("Comida & Bebidas")}
          >
            <UtensilsCrossed size={26} />
            <span>Comida & Bebidas</span>
          </button>


          <button
            className={
              category === "Presentes"
                ? "category-item active"
                : "category-item"
            }
            onClick={() => setCategory("Presentes")}
          >
            <Gift size={26} />
            <span>Presentes</span>
          </button>


          <button
            className={
              category === "Contas"
                ? "category-item active"
                : "category-item"
            }
            onClick={() => setCategory("Contas")}
          >
            <Receipt size={26} />
            <span>Contas</span>
          </button>


          <button
            className={
              category === "Transporte"
                ? "category-item active"
                : "category-item"
            }
            onClick={() => setCategory("Transporte")}
          >
            <Car size={26} />
            <span>Transporte</span>
          </button>


          <button
            className={
              category === "Entretenimento"
                ? "category-item active"
                : "category-item"
            }
            onClick={() => setCategory("Entretenimento")}
          >
            <Gamepad2 size={26} />
            <span>Entretenimento</span>
          </button>

        </div>

      </div>


      <div className="review-button">

        <Button
          text="Confirmar Transferência"
          onClick={handleConfirm}
        />

      </div>

    </div>
  );
}

export default TransferReview;