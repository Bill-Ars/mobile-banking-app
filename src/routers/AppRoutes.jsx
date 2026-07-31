import { Routes, Route } from "react-router-dom";

import Signup from "../pages/Signup/Signup";
import Login from "../pages/Login/Login";
import EnterPin from "../pages/EnterPin/EnterPin";


import Home from "../pages/Home/Home";
import Activity from "../pages/Activity/Activity";

import Transfer from "../pages/Transfer/Transfer";
import TransferAmount from "../pages/TransferAmount/TransferAmount";
import TransferReview from "../pages/TransferReview/TransferReview";
import TransactionSuccess from "../pages/TransactionSuccess/TransactionSuccess";
import EWalletTransfer 
from "../pages/EWalletTransfer/EWalletTransfer";



function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Signup />} />

      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/enter-pin" element={<EnterPin />} />
      <Route path="/home" element={<Home />} />
      <Route path="/activity" element={<Activity />} />

      <Route path="/transfer" element={<Transfer />} />
      <Route path="/transfer-amount" element={<TransferAmount />} />
      <Route path="/transfer-review" element={<TransferReview />} />
      <Route 
        path="/transaction-success" 
        element={<TransactionSuccess />} 
      />

      <Route 
        path="/ewallet-transfer"
        element={<EWalletTransfer/>}
      />
      
    </Routes>
  );
}

export default AppRoutes;