import { Check } from "lucide-react";

import "./SuccessCard.css";

function SuccessCard({ amount, contact, category }) {

  return (
    <div className="success-card">

      <div className="success-icon">
        <Check size={45} />
      </div>


      <h3>
        Transferência Realizada com Sucesso
      </h3>


      <h1>
        MZN {amount}
      </h1>


      <div className="transaction-info">

        <div>
          <span>
            Número de Referência
          </span>

          <p>
            ID73471212
          </p>
        </div>


        <div>
          <span>
            Estado
          </span>

          <p className="success-text">
            Sucesso ✓
          </p>
        </div>


        <div>
          <span>
            Categoria
          </span>

          <p>
            {category}
          </p>
        </div>


        <div>
          <span>
            Nome do Destinatário
          </span>

          <p>
            {contact?.name}
          </p>
        </div>


        <div>
          <span>
            Conta
          </span>

          <p>
            {contact?.phone}
          </p>
        </div>


        <div>
          <span>
            Tipo de Transacção
          </span>

          <p>
            Transferência M-Pesa
          </p>
        </div>


        <div>
          <span>
            Data e Hora
          </span>

          <p>
            29 Julho 2026, 09:41
          </p>
        </div>


        <div>
          <span>
            Valor da Transferência
          </span>

          <p>
            MZN {amount}
          </p>
        </div>


        <div>
          <span>
            Taxa de Administração
          </span>

          <p>
            MZN 0
          </p>
        </div>


        <hr />


        <div className="total">

          <span>
            Valor Total
          </span>

          <p>
            MZN {amount}
          </p>

        </div>

      </div>

    </div>
  );
}

export default SuccessCard;