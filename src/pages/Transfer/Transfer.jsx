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
        <h2>Transfer</h2>
      </div>

      <div className="transfer-options">
        <h4>Transfer Option</h4>
        <div className="options-grid">
          <div className="option-card bank-transfer">
            <Landmark size={24} />
            <span>Bank Transfer</span>
          </div>
          <div 
            className="option-card ewallet-transfer" 
            onClick={() => navigate("/ewallet-transfer")}
          >
            <Wallet size={24} />
            <span>E-Wallet</span>
          </div>
        </div>
      </div>

      <div className="frequently-transferred">
        <h4>Frequently Transferred</h4>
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
