import "./App.css" 

import { useState } from "react";


function App() {
  const [name, setName] = useState("Matheus");
  const [inputName, setInputName] = useState(""); 

  return (
    <div className="App">
      
      <h1>Projeto useState - Troca de Nome</h1>
      <h2>Meu nome é: {name}</h2>

      <input 
        type="text" 
        className="input-nome" 
        placeholder="Digite um novo nome"
        value={inputName} 
        onChange={(e) => setInputName(e.target.value)} 
      />

      <button 
        className="btn-mudar-nome" 
        onClick={() => {
          if (inputName.trim() !== "") { 
            setName(inputName);           
            setInputName('');             
          }
        }}
      >
        Atualizar Nome
      </button>
      
    </div>
  );
}

export default App;