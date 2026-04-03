import { useState } from 'react'
import CuentaAtras from './componets/cuentaAtras'
import './styles/App.css'




function App() {
  var [tiempo, setTiempo] = useState(300)
  var [text,setText] = useState("click here")
  var [record, setrecord] = useState(0)
  var [contador, setContador] = useState(0)
  var [jugando,setjugando] = useState(false)

  function controladorClick()
    {
      setContador((contadoranterior) => contadoranterior+1)
      setText(contador)
    }

  function restartJuego(intervalo){
    setjugando(false)
            setTiempo(5)
            setText("click here")
            if(contador > record){
              setrecord(contador)
            }
            setContador(300) 
            clearInterval(intervalo);
  }

  function iniciarJuego() {
    setText(contador)
    var intervalo = setInterval(() => {
          if(tiempo < 0){
               restartJuego(intervalo)    
      } 
          setTiempo((tiempoAnterior) => tiempoAnterior - 1);
          
    }, 1000);
    }
  
  function cuentaAtras() {
    return new Promise((terminar) => {
      var textos = ["preparados", "listos", "ya!"]
      var intervalo = setInterval(() => {
        if(textos.length > 0){
          setText(textos[0])
          textos.shift()
        }
        else{
          clearInterval(intervalo)
          terminar()
        }
      }, 1000)
    })
  }
  async function manejarCambioJuego(){
    if(!jugando){
      await cuentaAtras()
      setjugando(true)
      iniciarJuego()
    }
    else{
      controladorClick()
    }
  }
  
  return (
    <div>
      <h1>{record}</h1>
        <button className='button'  onClick={() => manejarCambioJuego()}>{text}</button>
      <CuentaAtras tiempo={tiempo} />
    </div>
  )
  
}

export default App