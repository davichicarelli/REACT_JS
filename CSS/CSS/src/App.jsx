import { useState } from 'react'
import './App.css'
import ExemploSemCss from './Components/ExemploSemCss'
import Exemplo from './Components/Exemplo'
import Luffy from './assets/Luffy.jpg'

function App() {
  const [name, setName] = useState("Luffy")

  return (
    <>
      <h1 className='h1-title'>H1 Normal</h1>
      <ExemploSemCss />
      <Exemplo />
      <hr />
      <h2>Estado: {name}</h2>
      <input 
        type="text" 
        value={name} 
        disabled
      />
      <div>
        <button onClick={() => setName("Zoro")}>Mudar para Zoro</button>
        <button onClick={() => setName("Luffy")}>Mudar para Luffy</button>
      </div>
      <br />
      <img 
        src={name === "Luffy" ? Luffy : "/zoro.jpg"} 
        alt={name} 
        style={{ width: '500px', marginTop: '10px' }} 
      />
    </>
  )
}

export default App