import { useNavigate, Link } from "react-router-dom";
import {
  Car,
  Clapperboard,
  UtensilsCrossed,
  ShoppingBag,
  Shield,
} from "lucide-react";

import "./Home.css";

import BalanceCard from "../../components/BalanceCard/BalanceCard";
import ServiceGrid from "../../components/ServiceGrid/ServiceGrid";
import TransactionItem from "../../components/TransactionItem/TransactionItem";
import BottomNav from "../../components/BottomNav/BottomNav";

function Home() {
  const navigate = useNavigate();

  const handleAction = (action) => {
    if (action === "transfer") {
      navigate("/transfer");
    }
  };

  return (
    <div className="home">

      <BalanceCard
        userName="Bill Arsenio!"
        balance={70732.51}
        onAction={handleAction}
      />


      <div className="home-content">

        <ServiceGrid />

        <div className="activity-card">
          <div className="activity-header">
            <h3>Actividade Recente</h3>

              <Link to="/activity" className="see-all">
                Ver Tudo
              </Link>
          </div>




          <TransactionItem
            Icon={Car}
            color="#3498DB"
            title="Transporte"
            subtitle="Pagamento com QR Code"
            date="Hoje, 08:31"
            amount={-27}
          />


          <TransactionItem
            Icon={Clapperboard}
            color="#8E5CE8"
            title="Entretenimento"
            subtitle="Pagamento a Carlos Mucavele"
            date="Ter 28, 11:23"
            amount={-45}
          />



          <TransactionItem
            Icon={UtensilsCrossed}
            color="#F5A623"
            title="Comida & Bebidas"
            subtitle="Pagamento com QR Code"
            date="Seg 27, 13:18"
            amount={-200.24}
          />



          <TransactionItem
            Icon={ShoppingBag}
            color="#F5A623"
            title="Compras"
            subtitle="Transferência para BIM"
            date="Seg 27, 10:42"
            amount={-120}
          />


          <TransactionItem
            Icon={Shield}
            color="#E74C3C"
            title="Seguro"
            subtitle="Transferência para Seguradora Moçambique"
            date="Dom 26, 11:07"
            amount={-55}
          />


        </div>
      </div>


      <BottomNav />
    </div>
  );
}

export default Home;