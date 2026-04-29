import React from 'react'

const Challenge = () => {
    const a = 10
    const b = 25

    return (
        <div style={{ border: '1px solid blue', padding: '10px', margin: '10px' }}>
            <h1>Soma de Valores</h1>
            <p>Valor A: {a}</p>
            <p>Valor B: {b}</p>
            <button onClick={() => console.log(`A soma de ${a} + ${b} é: ${a + b}`)}>
                Somar Valores (Console)
            </button>
        </div>
    )
}

export default Challenge