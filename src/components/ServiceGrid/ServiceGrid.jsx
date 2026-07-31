import {
  Zap,
  FileText,
  CreditCard,
  Droplet,
  GraduationCap,
  Wifi,
  Shield,
  MoreHorizontal,
} from "lucide-react";

import "./ServiceGrid.css";

function ServiceGrid() {
  return (
    <div className="service-card">

      <h3 className="service-title">Serviços</h3>

      <div className="service-grid">


        {/* primeiro servico */}

        <button className="service-item">
          
          
          <span
            className="service-icon"
            style={{ background: "#1a0b4222", color: "#F5A623" }}
          >
            <Zap size={20} />
          </span>
          <span className="service-label">Electricidade</span>
        </button>




          {/* segundo servico */}

        <button className="service-item">
          <span
            className="service-icon"
            style={{ background: "#E24C7A22", color: "#139634" }}
          >
            <FileText size={20} />
          </span>
          <span className="service-label">Contas</span>
        </button>




          {/* terceiro servico */}
        <button className="service-item">
          <span
            className="service-icon"
            style={{ background: "#8E5CE822", color: "#8E5CE8" }}
          >
            <CreditCard size={20} />
          </span>
          <span className="service-label">Crédito</span>
        </button>




          {/* quarto servico */}
        <button className="service-item">
          <span
            className="service-icon"
            style={{ background: "#3498DB22", color: "#3498DB" }}
          >
            <Droplet size={20} />
          </span>
          <span className="service-label">Água</span>
        </button>



        {/* quinto servico */}
        <button className="service-item">
          <span
            className="service-icon"
            style={{ background: "#2ECC7122", color: "#2ECC71" }}
          >
            <GraduationCap size={20} />
          </span>
          <span className="service-label">Educação</span>
        </button>




        {/* sexto servico */}


        <button className="service-item">
          <span
            className="service-icon"
            style={{ background: "#F5A62322", color: "#F5A623" }}
          >
            <Wifi size={20} />
          </span>
          <span className="service-label">Internet</span>
        </button>


        <button className="service-item">
          <span
            className="service-icon"
            style={{ background: "#E74C3C22", color: "#E74C3C" }}
          >
            <Shield size={20} />
          </span>
          <span className="service-label">Seguro</span>
        </button>





        <button className="service-item">
          <span
            className="service-icon"
            style={{ background: "#7F8C8D22", color: "#7F8C8D" }}
          >
            <MoreHorizontal size={20} />
          </span>
          <span className="service-label">Mais</span>
        </button>


      </div>

    </div>
  );
}

export default ServiceGrid;