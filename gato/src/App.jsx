import { useState } from "react"
import './App.css'


const turns = {
  X: '❌',
  O: '⭕️'
}

// componente de celda
const Square = ({ children, isSelected, updateBoard, index }) => {
  const handleClick = () => {
    if (updateBoard) updateBoard(index)
  }

  return (
    <div
      className={`cell ${isSelected ? 'selected' : ''}`}
      onClick={handleClick}
    >
      {children}
    </div>
  )
}

const WINNER_COMBOS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
]

function App() {
  const [board, setBoard] = useState(() => {
    const boardFromStorage = window.localStorage.getItem('board')
    if (boardFromStorage) return JSON.parse(boardFromStorage)
    return Array(9).fill(null)
  })

  const [turn, setTurn] = useState(() => {
    const turnFromStorage = window.localStorage.getItem('turn')
    return turnFromStorage ?? turns.X
  })
  const [winner, setWinner] = useState(null)




  const checkWinner = (boardToCheck) => {
    for (const combo of WINNER_COMBOS) {
      const [a, b, c] = combo
      if (
        boardToCheck[a] &&
        boardToCheck[a] === boardToCheck[b] &&
        boardToCheck[a] === boardToCheck[c]
      ) {
        return boardToCheck[a]
      }
    }
    // si no hay ganador
    return null
  }

  const updateBoard = (index) => {
    // no actualizar si ya hay algo o ya hay ganador
    if (board[index] || winner) return


    const newBoard = [...board]
    newBoard[index] = turn
    setBoard(newBoard)



    // revisar si hay ganador
    const newWinner = checkWinner(newBoard)

    if (newWinner) {
      setWinner(newWinner)
      return
    }

    // cambiar el turno si no hay ganador
    const newTurn = turn === turns.X ? turns.O : turns.X
    setTurn(newTurn)

    //guardar partida en localStorage
    window.localStorage.setItem('board', JSON.stringify(newBoard))
    window.localStorage.setItem('turn', newTurn)
  }

  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setTurn(turns.X)
    setWinner(null)

    window.localStorage.removeItem('board')
    window.localStorage.removeItem('turn')
  }

  return (
    <main className="board">
      <h1>GATO</h1>

      <section className="game">
        {board.map((_, index) => (
          <Square key={index} index={index} updateBoard={updateBoard}>
            {board[index]}
          </Square>
        ))}
      </section>

      <section className="turn">
        <Square isSelected={turn === turns.X}>{turns.X}</Square>
        <Square isSelected={turn === turns.O}>{turns.O} {console.log(turn)}</Square>
      </section>

      {winner && (
        <p className="winner">Ganador: {winner}</p>
      )}

      <button onClick={resetGame}>Reiniciar juego</button>
    </main>
  )
}

export default App
