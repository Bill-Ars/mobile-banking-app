import "./PhoneMockup.css";

function PhoneMockup({ children }) {
  return (
    <div className="phone-wrapper">
      <div className="phone">
        {children}
      </div>
    </div>
  );
}

export default PhoneMockup;