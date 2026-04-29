import React from 'react'

const Event = () => {
const handleEvent = (e) =>{
    console.log(e)
    console.log("Evento 1 ativado!")
}

const renderSomething = (x) => {
    if (x === true) {
        return <h2>Renderizei</h2>
    }else{
        return <h2>Não renderizei</h2>
    }
}

return (
    <>
    <h1>Event</h1>
    <div>
        <div>
            <button onClick={handleEvent}>Função comum +1 Ação</button>
        </div>
        <div>
            <button onClick={() => console.log("Evento 2 ativado!")}>Função anônima +1 Ação</button>
        </div>

        <div>
            <button
                onClick={() => {
                    if (true) {
                        console.log("Evento 3 ativado!")
                    }
                }}>Não fazer dessa forma! Sobrecarrega o HTML</button>
        </div>
        {renderSomething(true)}
        {renderSomething(false)}
    </div>
  </>
)
}

export default Event