import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Car, Clapperboard, UtensilsCrossed, ShoppingBag, Shield, ChevronDown, ChevronUp } from "lucide-react";

import "./Activity.css";

import TransactionItem from "../../components/TransactionItem/TransactionItem";
import BottomNav from "../../components/BottomNav/BottomNav";

const transactions = [
  { id: 1, Icon: Car, color: "#3498DB", title: "Transporte", subtitle: "Pagamento com QR Code", date: "29 Jan 2025", type: "Transferência", amount: -12.71 },
  { id: 2, Icon: Clapperboard, color: "#8E5CE8", title: "Entretenimento", subtitle: "Pagamento a Carlos Mucavele", date: "28 Jan 2025", type: "Entretenimento", amount: -45.00 },
  { id: 3, Icon: UtensilsCrossed, color: "#F5A623", title: "Comida & Bebidas", subtitle: "Pagamento com QR Code", date: "27 Jan 2025", type: "Comida & Bebidas", amount: -31.24 },
  { id: 4, Icon: ShoppingBag, color: "#F5A623", title: "Compras", subtitle: "Transferência para BIM", date: "26 Jan 2025", type: "Compras", amount: -120.00 },
  { id: 5, Icon: Shield, color: "#E74C3C", title: "Seguro", subtitle: "Transferência para Seguradora Moçambique", date: "26 Jan 2025", type: "Seguro", amount: -55.00 },
];

// Get unique dates and types for filters
const uniqueDates = [...new Set(transactions.map(tx => tx.date))];
const uniqueTypes = [...new Set(transactions.map(tx => tx.type))];

function Activity() {
  const navigate = useNavigate();
  const [openFilter, setOpenFilter] = useState(null); // "date" or "type" or null

  const [selectedDate, setSelectedDate] = useState(null);

  const [selectedType, setSelectedType] = useState(null);

  // Filter transactions
  const filteredTransactions = transactions.filter(tx => {
    const dateMatch = !selectedDate || tx.date === selectedDate;
    const typeMatch = !selectedType || tx.type === selectedType;
    return dateMatch && typeMatch;
  });

  // Group transactions by date
  const groupedTransactions = filteredTransactions.reduce((acc, tx) => {
    if (!acc[tx.date]) {
      acc[tx.date] = [];
    }
    acc[tx.date].push(tx);
    return acc;
  }, {});

  return (
    <div className="activity">
      <div className="activity-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={20} color="black" />
        </button>
        <h2>Actividade</h2>
      </div>

      <div className="filters">
        <div className="filter-dropdown-container">
          <div 
            className="filter-dropdown"
            onClick={() => setOpenFilter(openFilter === "date" ? null : "date")}
          >
            <span>{selectedDate || "Data"}</span>
            {openFilter === "date" ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </div>
          {openFilter === "date" && (
            <div className="filter-options">
              <div 
                className="filter-option"
                onClick={() => { setSelectedDate(null); setOpenFilter(null); }}
              >
                Todas as Datas
              </div>
              {uniqueDates.map(date => (
                <div 
                  key={date}
                  className="filter-option"
                  onClick={() => { setSelectedDate(date); setOpenFilter(null); }}
                >
                  {date}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="filter-dropdown-container">
          <div 
            className="filter-dropdown"
            onClick={() => setOpenFilter(openFilter === "type" ? null : "type")}
          >
            <span>{selectedType || "Tipo"}</span>
            {openFilter === "type" ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </div>
          {openFilter === "type" && (
            <div className="filter-options">
              <div 
                className="filter-option"
                onClick={() => { setSelectedType(null); setOpenFilter(null); }}
              >
                Todos os Tipos
              </div>
              {uniqueTypes.map(type => (
                <div 
                  key={type}
                  className="filter-option"
                  onClick={() => { setSelectedType(type); setOpenFilter(null); }}
                >
                  {type}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="activity-content">
        {Object.keys(groupedTransactions).length === 0 ? (
          <div className="no-transactions">Nenhuma transacção encontrada</div>
        ) : (
          Object.keys(groupedTransactions).map((date) => (
            <div key={date} className="date-group">
              <h3 className="date-label">{date}</h3>
              {groupedTransactions[date].map((tx) => (
                <TransactionItem key={tx.id} {...tx} />
              ))}
            </div>
          ))
        )}
      </div>

      <BottomNav />
    </div>
  );
}

export default Activity;
