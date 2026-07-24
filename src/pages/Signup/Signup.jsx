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


  const navigate = useNavigate();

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

        <h1>Criar Conta</h1>

        <p>
          Por favor, preencha o formulário abaixo para criar uma conta.
        </p>

        <div className="form-group">
          <label>Nome</label>
          <Input
            type="text"
            placeholder="Digite o nome"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>


        <div className="form-group">
          <label>Email</label>
          <Input
            type="email"
            placeholder="Digite o email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>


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

        <div className="signup-footer">
          <span>Já tem uma conta?</span>
          <Link to="/login">Entrar</Link>
        </div>

      </div>

    </div>
  );
}

export default Signup;