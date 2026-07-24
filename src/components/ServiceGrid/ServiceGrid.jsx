import { Zap, FileText, CreditCard, Droplet, GraduationCap, Wifi, Shield, MoreHorizontal } from "lucide-react";
import "./ServiceGrid.css";

const services = [
  { id: "electricity", label: "Electricidade", Icon: Zap, color: "#F5A623" },
  { id: "bills", label: "Contas", Icon: FileText, color: "#E24C7A" },
  { id: "credit", label: "Crédito", Icon: CreditCard, color: "#8E5CE8" },
  { id: "water", label: "Água", Icon: Droplet, color: "#3498DB" },
  { id: "education", label: "Educação", Icon: GraduationCap, color: "#2ECC71" },
  { id: "internet", label: "Internet", Icon: Wifi, color: "#F5A623" },
  { id: "insurance", label: "Seguro", Icon: Shield, color: "#E74C3C" },
  { id: "more", label: "Mais", Icon: MoreHorizontal, color: "#7F8C8D" },
];

function ServiceGrid({ onServiceClick }) {
  return (
    <div className="service-card">
      <h3 className="service-title">Serviços</h3>

      <div className="service-grid">
        {services.map((service) => {
          const { Icon } = service;

          return (
            <button
              key={service.id}
              className="service-item"
              onClick={() => onServiceClick?.(service.id)}
            >
              <span
                className="service-icon"
                style={{ background: `${service.color}22`, color: service.color }}
              >
                <Icon size={20} />
              </span>
              <span className="service-label">{service.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default ServiceGrid;