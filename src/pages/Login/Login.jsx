import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";



import "./Login.css";

import Header from "../../components/Header/Header";
import Input from "../../components/Input/Input";
import Button from "../../components/Button/Button";

function Login() {
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();

  const isFormValid = phone.trim().length > 0;



  const handleContinue = () => {
    navigate("/enter-pin");
  };



  return (
    <div className="login">

      <Header />

    
      
      <div className="login-container">

        <h1>Log In</h1>


        <p>

          <strong>
            
            Please enter your phone number to proceed with logging into the app.

          </strong>

        </p>


       


        <div className="form-group">

          <label>Phone Number</label>

          <Input
            type="text"
            placeholder="Input phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

        </div>



        <Button
          text="Continue"
          disabled={!isFormValid}
          onClick={handleContinue}
        />



        <div className="login-footer">


          <span>Don't have an account?</span>

          <Link to="/signup">Sign Up</Link>

        </div>

      </div>

    </div>
  );
}

export default Login;


