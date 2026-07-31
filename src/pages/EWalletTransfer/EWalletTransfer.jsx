import { useNavigate } from "react-router-dom";
import { ArrowLeft, Search } from "lucide-react";

import ContactListItem from "../../components/ContactListItem/ContactListItem";

import "./EWalletTransfer.css";




const contacts = [
  {
    id: 1,
    initials: "AM",
    color: "#EEF0FF",
    name: "Ana Macie",
    phone: "+258 84 123 4567"
  },
  {
    id: 2,
    initials: "CM",
    color: "#DDF8F3",
    name: "Carlos Mucavele",
    phone: "+258 82 345 6789"
  },
  {
    id: 3,
    initials: "FM",
    color: "#FFF3D6",
    name: "Fátima Mahumane",
    phone: "+258 86 234 5678"
  },
  {
    id: 4,
    initials: "EM",
    color: "#FFE5E5",
    name: "Eduardo Manjate",
    phone: "+258 85 678 9012"
  },
  {
    id: 5,
    initials: "LC",
    color: "#E7E9FF",
    name: "Lúcia Chissano",
    phone: "+258 82 789 0123"
  },
  {
    id: 6,
    initials: "SN",
    color: "#DDF8F3",
    name: "Sofia Nhantumbo",
    phone: "+258 87 901 2345"
  },
  {
    id: 7,
    initials: "JM",
    color: "#FFF3D6",
    name: "João Matavele",
    phone: "+258 87 456 7890"
  },
  {
    id: 8,
    initials: "PM",
    color: "#FFE5E5",
    name: "Paulo Mavota",
    phone: "+258 86 890 1234"
  },
  {
    id: 9,
    initials: "AM",
    color: "#DDF8F3",
    name: "Amélia Mondlane",
    phone: "+258 84 567 8901"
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
        <h2>Carteira movel</h2>
      </header>

      <div className="search-box">
        <Search size={18}/>
        <input 
          placeholder="Pesquisar contacto"
        />
      </div>


      <div className="contact-list">
        <h4>Contactos</h4>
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
