import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [mode, setMode] = useState(null); // 'easy', 'medium', 'hard', 'friend'

  const winner = calculateWinner(squares);
  const isBoardFull = squares.every((square) => square !== null);


  useEffect(() => {
    if (
      mode !== "friend" &&
      !xIsNext &&
      !winner &&
      !isBoardFull &&
      squares.includes(null)
    ) {
      const timer = setTimeout(() => computerMove(), 500);
      return () => clearTimeout(timer);
    }
  }, [xIsNext, squares, mode, winner, isBoardFull]);

  const handleClick = (index) => {
    if (squares[index] || winner) return;
    const newSquares = squares.slice();
    newSquares[index] = xIsNext ? "X" : "O";
    setSquares(newSquares);
    setXIsNext(!xIsNext);
  };

  const computerMove = () => {
    let index;
    if (mode === "easy") index = getRandomMove(squares);
    else if (mode === "medium") index = getMediumMove(squares);
    else if (mode === "hard") index = getBestMove(squares, "O").index;

    if (index !== null && squares[index] === null) {
      const newSquares = squares.slice();
      newSquares[index] = "O";
      setSquares(newSquares);
      setXIsNext(true);
    }
  };

  const resetGame = () => {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  };

  if (!mode) {
    return (
      <div className="App">
        <div className="menu-container">
          <h1>Tic Tac Toe</h1>
          <h2>Select Game Mode</h2>
          <div className="mode-buttons">
            <button onClick={() => setMode("friend")}>Play with Friend</button>
            <button onClick={() => setMode("easy")}>Easy</button>
            <button onClick={() => setMode("medium")}>Medium</button>
            <button onClick={() => setMode("hard")}>Hard</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <h1>Tic Tac Toe</h1>
      <h3 className={isBoardFull && !winner ? "tie-message" : ""}>
        {winner
        ? `Winner: ${winner}`
        : isBoardFull
        ? "It's a Tie!"
        : `Next Player: ${xIsNext ? "X" : "O"}`}
      </h3>


      <div className="board">
        {squares.map((value, i) => (
          <button
            key={i}
            className="square"
            onClick={() => handleClick(i)}
          >
            {value}
          </button>
        ))}
      </div>

      {(winner || isBoardFull) && (
        <div className="popup">
          <div className="popup-content">
            <h2>
              {winner
              ? `🎉 Winner: ${winner}`
              : "🤝 It's a Tie!"}
            </h2>
            <button onClick={resetGame}>Restart</button>
            <button
            onClick={() => {
              setMode(null);
              setSquares(Array(9).fill(null));
              setXIsNext(true);
            }}
            >
              Back to Menu
            </button>
    </div>
  </div>
)}

    </div>
  );
}

// 🧩 --- Helper Functions ---
function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
      return squares[a];
  }
  return null;
}

function getRandomMove(squares) {
  const empty = squares
    .map((val, idx) => (val === null ? idx : null))
    .filter((val) => val !== null);
  return empty.length ? empty[Math.floor(Math.random() * empty.length)] : null;
}

function getMediumMove(squares) {
  // Try to win
  for (let i = 0; i < 9; i++) {
    const copy = squares.slice();
    if (!copy[i]) {
      copy[i] = "O";
      if (calculateWinner(copy) === "O") return i;
    }
  }
  // Try to block
  for (let i = 0; i < 9; i++) {
    const copy = squares.slice();
    if (!copy[i]) {
      copy[i] = "X";
      if (calculateWinner(copy) === "X") return i;
    }
  }
  return getRandomMove(squares);
}

// --- Hard mode (Minimax algorithm) ---
function getBestMove(squares, player) {
  const winner = calculateWinner(squares);
  const isBoardFull = squares.every((square) => square !== null);
  if (winner === "O") return { score: 1 };
  if (winner === "X") return { score: -1 };
  if (!squares.includes(null)) return { score: 0 };

  const moves = [];
  for (let i = 0; i < 9; i++) {
    if (squares[i] === null) {
      const newSquares = squares.slice();
      newSquares[i] = player;
      const result = getBestMove(newSquares, player === "O" ? "X" : "O");
      moves.push({ index: i, score: result.score });
    }
  }

  if (player === "O") {
    return moves.reduce((best, move) => (move.score > best.score ? move : best));
  } else {
    return moves.reduce((best, move) => (move.score < best.score ? move : best));
  }
}

export default App;
