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

        <h1>Entrar</h1>


        <p>
          <strong>Por favor, insira o seu número de telefone para continuar a entrar na aplicação.</strong>
        </p>


        <div className="form-group">

          <label>Número de Telefone</label>

          <Input
            type="text"
            placeholder="Digite o número de telefone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

        </div>



        <Button
          text="Continuar"
          disabled={!isFormValid}
          onClick={handleContinue}
        />



        <div className="login-footer">


          <span>Não tem uma conta?</span>

          <Link to="/signup">Criar Conta</Link>

        </div>

      </div>

    </div>
  );
}

export default Login;