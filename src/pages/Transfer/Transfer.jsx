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
  
      
        <h2>Transfer</h2>

        <button className="back-btn" onClick={() => navigate(-1)}>

          <ArrowLeft    size={20} color="#111827"   />

        </button>

       
      </div>



      <div className="transfer-options">
        <h4>Transfer Option</h4>
        <div className="options-grid">


          <div className="option-card bank-transfer">

            <span className="option-icon-box">
              <Landmark size={22} />
            </span>


            <span className="option-label">Transferencia bancaria
            </span>
            
          </div>



          <div
            className="option-card ewallet-transfer"
            onClick={() => navigate("/ewallet-transfer")}
          >
            <span className="option-icon-box">
              <Wallet size={22} />
            </span>
            <span className="option-label">E-Wallet</span>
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