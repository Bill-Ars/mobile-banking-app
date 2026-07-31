import { useNavigate } from "react-router-dom";
import { ArrowLeft, Landmark, Wallet} from "lucide-react";
import CardTransfer from "../../components/CardTransfer/CardTransfer";

import "./Transfer.css";

import contacts from "../../data/contacts";
import ContactListItem from "../../components/ContactListItem/ContactListItem";

function Transfer() {


  const navigate = useNavigate();





  return (
    <div className="transfer">

      <div className="transfer-header">
  
      
       

        <button className="back-btn" onClick={() => navigate(-1)}>

          <ArrowLeft    size={20} color="#111827"   />

        </button>


         <h2>Transfer</h2>

       
      </div>



      <div className="transfer-options">
        <h4>Transfer Option</h4>
        <div className="options-grid">


            <CardTransfer
            Icon={Landmark}
            texto="Bank Transfer"
            onClick={() => navigate("/bank-transfer")}
          />

          <CardTransfer
            Icon={Wallet}
            texto="E-Wallet"
            onClick={() => navigate("/ewallet-transfer")}
          />

            
           
                    
        </div>
      </div>



      <div className="frequently-transferred">

  <h4>Frequently Transferred</h4>

  <div className="contact-list">

    <ContactListItem
      initials={contacts[0].initials}
      color={contacts[0].color}
      name={contacts[0].name}
      phone={contacts[0].phone}
      onClick={() =>
        navigate("/transfer-amount", { state: contacts[0] })
      }
    />

    <ContactListItem
      initials={contacts[1].initials}
      color={contacts[1].color}
      name={contacts[1].name}
      phone={contacts[1].phone}
      onClick={() =>
        navigate("/transfer-amount", { state: contacts[1] })
      }
    />

    <ContactListItem
      initials={contacts[2].initials}
      color={contacts[2].color}
      name={contacts[2].name}
      phone={contacts[2].phone}
      onClick={() =>
        navigate("/transfer-amount", { state: contacts[2] })
      }
    />


     <ContactListItem
      initials={contacts[3].initials}
      color={contacts[3].color}
      name={contacts[3].name}
      phone={contacts[3].phone}
      onClick={() =>
        navigate("/transfer-amount", { state: contacts[3] })
      }
    />


    
     <ContactListItem
      initials={contacts[4].initials}
      color={contacts[4].color}
      name={contacts[4].name}
      phone={contacts[4].phone}
      onClick={() =>
        navigate("/transfer-amount", { state: contacts[4] })
      }
    />


    <ContactListItem
      initials={contacts[5].initials}
      color={contacts[5].color}
      name={contacts[5].name}
      phone={contacts[5].phone}
      onClick={() =>
        navigate("/transfer-amount", { state: contacts[5] })
      }
    />




  </div>

</div>


    </div>
  );
}





export default Transfer;