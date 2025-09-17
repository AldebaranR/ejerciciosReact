import './App.css'
import { useEffect, useState} from 'react'

function App() {

  //hook para manejar el estado
  const [enabled, setEnabled] = useState(false)
  const [position, setPosition] = useState({x:0, y:0})

  //hook para manejar el efecto
  useEffect(() => {

    console.log('Efecto', enabled)

    const handleMove = (event) => {
      const {clientX, clientY} = event
      console.log(clientX, clientY)

      console.log(enabled)
      setPosition({x: clientX, y: clientY})

    }

    if (enabled) {
      window.addEventListener('pointermove', handleMove)
    }

    //cleanup
    //se ejecuta cuando el componente se desmonta
    //o antes de ejecutar el efecto de nuevo
    return () => {
      window.removeEventListener('pointermove', handleMove)
    }
  }, [enabled])



  //elemento que sigue al mouse
  return (
    <main>
      <div style={{
        position:'absolute',
        backgroundColor: 'red',
        borderRadius: '50%',
        opacity: 0.8,
        pointerEvents: 'none',
        left:-20,
        top:-20,
        width: 40,
        height: 40,
        transform: `translate(${position.x}px, ${position.y}px)`
        }}/>

        <button onClick={() => setEnabled(!enabled)}>
          {enabled ? 'Desactivar' : 'Activar'} Seguidor
        </button>

    </main>
  )
}

export default App
