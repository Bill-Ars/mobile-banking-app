import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import "./Signup.css";

import Header from "../../components/Header/Header";
import Input from "../../components/Input/Input";
import Button from "../../components/Button/Button";



function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");


  const navigate = new useNavigate();

  const isFormValid =
    name.trim().length > 0 &&
    email.trim().length > 0 &&
    phone.trim().length > 0;


  const handleContinue = () => {
    navigate("/login");
  };



  return (
    <div className="signup">

      <Header />

      <div className="signup-container">

        <h1>Sign Up</h1>



        <p>
          Please fill out the form below to proceed with creating an account.
        </p>






        <div className="form-group">
          <label>Name</label>
          <Input
            type="text"
            placeholder="Input name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        


        <div className="form-group">
          <label>Email</label>
          <Input
            type="email"
            placeholder="Input email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>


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

        <div className="signup-footer">
          <span>Already have an account?</span>
          <Link to="/login">Log In</Link>

        </div>




      </div>

    </div>
  );
}

export default Signup;