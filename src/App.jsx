import { BrowserRouter } from "react-router-dom";

import PhoneMockup from "./components/PhoneMockup/PhoneMockup";
import AppRoutes from "./routers/AppRoutes";


function App() {
  return (
     <BrowserRouter>
      <PhoneMockup>
        <AppRoutes />
      </PhoneMockup>
    </BrowserRouter>
  );
}

export default App;