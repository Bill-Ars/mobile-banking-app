import { ChevronRight } from "lucide-react";

import "./ContactListItem.css";

function ContactListItem({
  initials,
  color,
  name,
  phone,
  onClick,
}) {
  return (
    <div
      className="contact-item"
      onClick={onClick}
    >
      <div
        className="contact-avatar"
        style={{ backgroundColor: color }}
      >
        {initials}
      </div>

      <div className="contact-info">
        <h4>{name}</h4>
        <p>{phone}</p>
      </div>

      <ChevronRight
        size={18}
        className="contact-arrow"
      />
    </div>
  );
}

export default ContactListItem;