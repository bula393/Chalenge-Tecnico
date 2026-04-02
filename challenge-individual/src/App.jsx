import { useState } from 'react'

import './App.css'

let text = 'Click me'



let record = 0







function App() {
  function cuentaAtras() {
    function empezar() {
    var [contador, setContador] = useState(0)
    function subir() {
      setContador(contador + 1)
      console.log(contador)
    }
   var inicio = Date.now()
   text = 'Sube'
   return (
   <button onClick={() => subir()}>{contador}</button>
      )
 }

  setTimeout(() => {
  empezar()
}, 1000);}
  return (
    <div>
      <h1>{record}</h1>
      <button onClick={() => cuentaAtras()}>{text}</button>
      <h1>Cuenta atras</h1>
    </div>
  )
}

export default App