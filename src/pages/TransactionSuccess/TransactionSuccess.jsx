import { useLocation, useNavigate } from "react-router-dom";
import { X } from "lucide-react";

import Button from "../../components/Button/Button";
import SuccessCard from "../../components/SuccessCard/SuccessCard";

import "./TransactionSuccess.css";

function TransactionSuccess() {

  const navigate = useNavigate();

  const { state } = useLocation();

  const amount = state?.amount || 0;
  const contact = state?.contact;
  const category = state?.category || "Presentes";


  return (
    <div className="transaction-success">

      <header className="success-header">

        <button onClick={() => navigate(-1)}>
          <X size={20} />
        </button>

      </header>


      <SuccessCard
        amount={amount}
        contact={contact}
        category={category}
      />


      <div className="success-button">

        <Button
          text="Voltar ao Início"
          onClick={() => navigate("/home")}
        />

      </div>

    </div>
  );
}

export default TransactionSuccess;