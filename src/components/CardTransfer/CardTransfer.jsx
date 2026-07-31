import "./CardTransfer.css";

function CardTransfer({ Icon, texto, onClick }) {
  return (
    <div className="cardC" onClick={onClick}>

      <div className="iconC">
        <Icon size={28} />
      </div>

      <h3 className="text">{texto}</h3>

    </div>
  );
}

export default CardTransfer;