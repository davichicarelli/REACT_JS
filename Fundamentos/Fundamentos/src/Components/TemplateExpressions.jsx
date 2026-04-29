import React from 'react'
import MyComponent from './MyComponent'

const TemplateExpressions = () => {
  const name = "Davi"
  const data = {
    age: 17,
    hobbie: "Jogar Futebol"
  }

  return (
    <>
    <h1>Template Expressions</h1>
      <h2>Oi, {name}</h2>
      <p>Você tem: {data.age} anos</p>
      <p>Seu hobbie é: {data.hobbie}</p>
      <hr />
      10 + 10 = {10 + 10}
      <hr />
      {"Hello Word"}
      <hr />
      <MyComponent />
    </>
  )
}

export default TemplateExpressions