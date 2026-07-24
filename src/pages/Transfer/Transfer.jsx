import { useNavigate } from "react-router-dom";
import { ArrowLeft, Landmark, Wallet } from "lucide-react";

import "./Transfer.css";

import contacts from "../../data/contacts";
import ContactListItem from "../../components/ContactListItem/ContactListItem";

function Transfer() {
  const navigate = useNavigate();

  return (
    <div className="transfer">
      <div className="transfer-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={20} />
        </button>
        <h2>Transferência</h2>
      </div>

      <div className="transfer-options">
        <h4>Opção de Transferência</h4>
        <div className="options-grid">
          <div className="option-card bank-transfer">
            <Landmark size={24} />
            <span>Transferência Bancária</span>
          </div>
          <div 
            className="option-card ewallet-transfer" 
            onClick={() => navigate("/ewallet-transfer")}
          >
            <Wallet size={24} />
            <span>M-Pesa</span>
          </div>
        </div>
      </div>

      <div className="frequently-transferred">
        <h4>Contactos Frequentes</h4>
        <div className="contact-list">
          {contacts.slice(0, 3).map((contact) => (
            <ContactListItem
              key={contact.id}
              {...contact}
              onClick={() => navigate("/transfer-amount", { state: contact })}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Transfer;
