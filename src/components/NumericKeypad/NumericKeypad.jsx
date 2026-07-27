import "./NumericKeypad.css";

function NumericKeypad({ onKeyPress, onBackspace }) {
  return (
    <div className="keypad">

     
      
    

      <div  className="digitos"> 
        <button onClick={() => onKeyPress("1")}>1</button>
        <button onClick={() => onKeyPress("2")}>2</button>
        <button onClick={() => onKeyPress("3")}>3</button>
      </div> 

      
      <div className="digitos">

      <button onClick={() => onKeyPress("4")}>4</button>
      <button onClick={() => onKeyPress("5")}>5</button>
      <button onClick={() => onKeyPress("6")}>6</button>

      </div>
     

      <div  className="digitos">
       <button onClick={() => onKeyPress("7")}>7</button>
      <button onClick={() => onKeyPress("8")}>8</button>
      <button onClick={() => onKeyPress("9")}>9</button>
      </div>

      <div  className="digitos">
      
      <button disabled></button>

      <button onClick={() => onKeyPress("0")}>0</button>

      <button onClick={onBackspace}>⌫</button>

      </div>
     

      

    </div>
  );
}

export default NumericKeypad;