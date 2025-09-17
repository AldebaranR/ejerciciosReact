import { useState } from 'react'
import './App.css'
import { Children } from 'react'

const turns = {
  R: 'red',
  W: 'white'
}

const Square = ({ index, updateBoard, isSelected, turn }) => {

  const handleBoard = () => {
    updateBoard(index)
  }

  return (

    <div className={`cell ${isSelected ? 'selected' : ''}`} onClick={handleBoard}>
      {index.index}
    </div>

  )
}




function App() {

  const [board, setBoard] = useState(Array(42).fill(null))
  const [turn, setTurn] = useState(turns.R)

  const updateBoard = (index) => {
    const newBoard = [...board]
    newBoard[index] = turn
    setBoard(newBoard)
    setTurn(turn === turns.R ? turns.W : turns.R)



  }

  return (
    <>
      <h1>Conecta 4</h1>
      <section className="game">
        {board.map((value, index) => (
          <Square key={index} index={index} updateBoard={updateBoard} turn={turn}>
            {board[index]}
          </Square>
        ))}
      </section>

    </>
  )

}


export default App
