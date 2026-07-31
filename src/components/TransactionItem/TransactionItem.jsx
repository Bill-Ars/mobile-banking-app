import "./TransactionItem.css";

function TransactionItem({ Icon, color, title, subtitle, date, amount }) {
  return (
    <div className="transaction-item">


      <div className="transaction-icon">

        <Icon size={20} color={color} />

      </div>

      
      
      <div className="transaction-info">

        <span className="transaction-title">{title}</span>

        <span className="transaction-subtitle">
          {subtitle}
        </span>

        <span className="transaction-date">
          {date}
        </span>

      </div>





      <span className="transaction-amount">
        MZN {amount}
      </span>
      
    </div>
  );
}

export default TransactionItem;