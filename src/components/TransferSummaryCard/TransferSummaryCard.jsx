import "./TransferSummaryCard.css";

function TransferSummaryCard({ amount, contact }) {
  return (
    <div className="transfer-summary">

      <div className="summary-header">
        <span>Transferência M-Pesa</span>
        <h1>MZN {amount}</h1>
      </div>

      <div className="summary-body">

        <h4>Destinatário da Transferência</h4>

        <div className="recipient">

          <div className="recipient-avatar" style={{ backgroundColor: contact?.color }}>
            {contact?.initials}
          </div>

          <div>
            <h3>{contact?.name}</h3>
            <p>{contact?.phone}</p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default TransferSummaryCard;