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

const categories = [
  {
    id: 1,
    icon: UtensilsCrossed,
    name: "Comida & Bebidas",
  },
  {
    id: 2,
    icon: Gift,
    name: "Presentes",
  },
  {
    id: 3,
    icon: Receipt,
    name: "Contas",
  },
  {
    id: 4,
    icon: Car,
    name: "Transporte",
  },
  {
    id: 5,
    icon: Gamepad2,
    name: "Entretenimento",
  },
];

function TransferReview() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const amount = state?.amount || 0;

  const [selectedCategory, setSelectedCategory] = useState(2);

  function handleConfirm() {
  const category = categories.find((item) => item.id === selectedCategory);

  navigate("/transaction-success", {
    state: {
      amount,
      contact: state?.contact,
      category: { id: category.id, name: category.name }, // sem o icon
    },
  });
}

  return (
    <div className="transfer-review">
      <header className="review-header">
        <button onClick={() => navigate(-1)}>
          <ArrowLeft size={20} />
        </button>

        <h2>Revisão de Transferência</h2>
      </header>

      <TransferSummaryCard
        amount={amount}
        contact={state?.contact}
      />

      <div className="category">
        <h3>Escolha a Categoria</h3>

        <div className="category-grid">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <div
                key={category.id}
                className={`category-item ${
                  selectedCategory === category.id ? "active" : ""
                }`}
                onClick={() => setSelectedCategory(category.id)}
              >
                <Icon
                  size={26}
                  className="category-icon"
                />

                <span>{category.name}</span>
              </div>
            );
          })}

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