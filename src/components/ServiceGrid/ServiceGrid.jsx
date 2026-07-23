import { Zap, FileText, CreditCard, Droplet, GraduationCap, Wifi, Shield, MoreHorizontal } from "lucide-react";
import "./ServiceGrid.css";

const services = [
  { id: "electricity", label: "Electricity", Icon: Zap, color: "#F5A623" },
  { id: "bills", label: "Bills", Icon: FileText, color: "#E24C7A" },
  { id: "credit", label: "Credit", Icon: CreditCard, color: "#8E5CE8" },
  { id: "water", label: "Water", Icon: Droplet, color: "#3498DB" },
  { id: "education", label: "Education", Icon: GraduationCap, color: "#2ECC71" },
  { id: "internet", label: "Internet", Icon: Wifi, color: "#F5A623" },
  { id: "insurance", label: "Insurance", Icon: Shield, color: "#E74C3C" },
  { id: "more", label: "More", Icon: MoreHorizontal, color: "#7F8C8D" },
];

function ServiceGrid({ onServiceClick }) {
  return (
    <div className="service-card">
      <h3 className="service-title">Services</h3>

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