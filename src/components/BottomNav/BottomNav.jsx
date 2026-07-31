import { Link, useLocation } from "react-router-dom";

import {
  House,
  ChartNoAxesColumn,
  Bell,
  UserRound,
  ArrowRightLeft,
} from "lucide-react";

import "./BottomNav.css";

function BottomNav() {
  const location = useLocation();

  return (
    <nav className="bottom-nav">

      <Link
        to="/home"
        className={
          location.pathname === "/home"
            ? "nav-item active"
            : "nav-item"
        }
      >
        <House size={22} />
        <span className="nav-label">Início</span>
      </Link>

      <Link
        to="/activity"
        className={
          location.pathname === "/activity"
            ? "nav-item active"
            : "nav-item"
        }
      >
        <ChartNoAxesColumn size={22} />
        <span className="nav-label">Actividade</span>
      </Link>



      <Link to="/transfer" className="nav-fab">
        <ArrowRightLeft size={26} />
      </Link>



      <Link
        to="/inbox"
        className={
          location.pathname === "/inbox"
            ? "nav-item active"
            : "nav-item"
        }
      >
        <Bell size={22} />
        <span className="nav-label">Caixa de Entrada</span>
      </Link>

      <Link
        to="/profile"
        className={
          location.pathname === "/profile"
            ? "nav-item active"
            : "nav-item"
        }
      >
        <UserRound size={22} />
        <span className="nav-label">Perfil</span>
      </Link>

    </nav>
  );
}

export default BottomNav;