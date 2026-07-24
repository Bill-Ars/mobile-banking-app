import "./TransactionItem.css";

function TransactionItem({ Icon, color, title, subtitle, date, amount }) {
  const isNegative = amount < 0;

  const formatted = Math.abs(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <div className="transaction-item">

      <div
        className="transaction-icon"
        style={{ background: `${color}22` }}
      >
        <Icon size={20} color={color} />
      </div>

      <div className="transaction-info">
        <span className="transaction-title">{title}</span>
        {subtitle && <span className="transaction-subtitle">{subtitle}</span>}
        <span className="transaction-date">{date}</span>
      </div>

      <span
        className={`transaction-amount ${
          isNegative ? "negative" : "positive"
        }`}
      >
        {isNegative ? "-" : "+"}MZN {formatted}
      </span>

    </div>
  );
}

export default TransactionItem;