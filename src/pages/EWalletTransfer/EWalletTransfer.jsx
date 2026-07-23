import { useNavigate } from "react-router-dom";
import { ArrowLeft, Search } from "lucide-react";

import ContactListItem from "../../components/ContactListItem/ContactListItem";

import "./EWalletTransfer.css";


const contacts = [
  {
    id: 1,
    initials: "AR",
    color: "#EEF0FF",
    name: "Antone Robinson",
    phone: "(214) 271-1763"
  },
  {
    id: 2,
    initials: "AT",
    color: "#DDF8F3",
    name: "Anthony Taylor",
    phone: "(319) 381-1738"
  },
  {
    id: 3,
    initials: "AT",
    color: "#FFF3D6",
    name: "Aaron Thompson",
    phone: "(515) 327-4127"
  },
  {
    id: 4,
    initials: "ER",
    color: "#FFE5E5",
    name: "Eli Richards",
    phone: "(314) 327-4198"
  },
  {
    id: 5,
    initials: "CC",
    color: "#E7E9FF",
    name: "Calvin Cooper",
    phone: "(314) 327-4198"
  },
  {
    id: 6,
    initials: "CG",
    color: "#DDF8F3",
    name: "Cecilia Green",
    phone: "(615) 413-9118"
  },
  {
    id: 7,
    initials: "DJ",
    color: "#FFF3D6",
    name: "Dale Johnson",
    phone: "(318) 327-7831"
  },
  {
    id: 8,
    initials: "DY",
    color: "#FFE5E5",
    name: "Damian Young",
    phone: "(324) 321-4482"
  },
  {
    id: 9,
    initials: "DY",
    color: "#DDF8F3",
    name: "Diana Young",
    phone: "(272) 371-7687"
  },
];


function EWalletTransfer(){

  const navigate = useNavigate();

  function selectContact(contact){
    navigate("/transfer-amount", {
      state: contact
    });
  }

  return (
    <div className="ewallet-transfer">
      <header className="ewallet-header">
        <button className="back-btn" onClick={()=>navigate(-1)}>
          <ArrowLeft size={20}/>
        </button>
        <h2>E-Wallet Transfer</h2>
      </header>

      <div className="search-box">
        <Search size={18}/>
        <input 
          placeholder="Search contact"
        />
      </div>

      <div className="contact-list">
        <h4>Contact List</h4>
        {
          contacts.map(contact=>(
            <ContactListItem
              key={contact.id}
              {...contact}
              onClick={()=>selectContact(contact)}
            />
          ))
        }
      </div>
    </div>
  )
}


export default EWalletTransfer;