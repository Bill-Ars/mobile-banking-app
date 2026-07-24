import { Link, useLocation } from "react-router-dom";

import {
  House,
  ChartNoAxesColumn,
  Bell,
  UserRound,
  ArrowRightLeft,
} from "lucide-react";

import "./BottomNav.css";

const navItems = [
  {
    id: "home",
    label: "Início",
    path: "/home",
    icon: House,
  },

  {
    id: "activity",
    label: "Actividade",
    path: "/activity",
    icon: ChartNoAxesColumn,
  },
];

const navItemsRight = [
  {
    id: "inbox",
    label: "Caixa de Entrada",
    path: "/inbox",
    icon: Bell,
  },

  {
    id: "profile",
    label: "Perfil",
    path: "/profile",
    icon: UserRound,
  },
];

function BottomNav() {
  const location = useLocation();

  const renderItem = (item) => {
    const Icon = item.icon;

    return (
      <Link
        key={item.id}
        to={item.path}
        className={`nav-item ${
          location.pathname === item.path ? "active" : ""
        }`}
      >
        <Icon size={22} />

        <span className="nav-label">
          {item.label}
        </span>
      </Link>
    );
  };

  return (
    <nav className="bottom-nav">

      {navItems.map(renderItem)}

      <Link to="/transfer" className="nav-fab">
        <ArrowRightLeft size={26} />
      </Link>

      {navItemsRight.map(renderItem)}

    </nav>
  );
}

export default BottomNav;