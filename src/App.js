import { useState } from 'react';

function Square({ value , onSquareClick, isWinning}) {
  return (
    <button 
    className={"square" + (isWinning ? " winning" : "")} 
    onClick={onSquareClick}
    >
      {value}
    </button>
  );
}

function Board({xIsNext, squares, onPlay}) {

  function handleClick(i) {
    if (squares[i] || calculateWinner(squares)) {
      return;
    }
    const nextSquares = squares.slice();
    if (xIsNext) {
      nextSquares[i] = "X";
    } else {
      nextSquares[i] = "O";
    }
    onPlay(nextSquares, i);
  }

  const result = calculateWinner(squares);
  const winner = result ? result.winner : null;
  const winningLine = result ? result.line : null;

  let status;
  if (winner) {
    status = "Winner: " + winner;
  } else if (!squares.includes(null)) {
    status = "It's a draw!";
  } else {
    status = "Next player: " + (xIsNext ? "X" : "O");
  }
  
  return (
    <>
      <div className='status'>{status}</div>
      
      <div className='board'>
        {squares.map((square, index) => (
          <Square 
            key={index} 
            value={square} 
            onSquareClick={() => handleClick(index)} 
            isWinning={winningLine && winningLine.includes(index)}
          />
        ))}
      </div>
    </>
  );
}

export default function Game() {
  const [history, setHistory] = useState([
    {
      squares: Array(9).fill(null),
      move: null
    }
  ]);
  const [currentMove, setCurrentMove] = useState(0);
  const [isAscending, setIsAscending] = useState(true);
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove].squares;

  function handlePlay(nextSquares, index) {
    const nextHistory = [...history.slice(0, currentMove + 1), {squares:nextSquares, move: index}];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  function toggleSortOrder() {
    setIsAscending(!isAscending);
  }

  const moves = history.map((squares, move) => {
      let description;
      if (move > 0) {
        const row = Math.floor(squares.move / 3);
        const col = squares.move % 3;
        if (move === currentMove) {
          description = `You are at move #${move} (${row}, ${col})`;
        } else {
          description = `Go to move #${move} (${row}, ${col})`;
        }
      } else {
        description = "Go to game start";
      }

      if (move === currentMove) {
        return (
          <li key={move}>{description}</li>
        );
      }

      return (
        <li key={move}>
          <button onClick={() => jumpTo(move)}>{description}</button>
        </li>
      )
  });

  return (
    <div className='game'>
      <div className='game-board'>
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
      </div>
      <div className='game-info'>
        <button onClick={toggleSortOrder}>
          {isAscending ? "Descending" : "Ascending"}
        </button>
        <ol>{isAscending ? moves : moves.slice().reverse()}</ol>
      </div>
    </div>
  )
}

function calculateWinner(squares) {
  for (let i = 0; i < 3; i++) {
    if (squares[i] && squares[i] === squares[i + 3] && squares[i] === squares[i + 6]) {
      return {
        winner: squares[i],
        line: [i, i + 3, i + 6]
      };
    } else if (squares[i * 3] && squares[i * 3] === squares[i * 3 + 1] && squares[i * 3] === squares[i * 3 + 2]) {
      return {
        winner: squares[i * 3],
        line: [i * 3, i * 3 + 1, i * 3 + 2]
      };
    }
  }

  if (squares[0] && squares[0] === squares[4] && squares[0] === squares[8]) {
    return {
      winner: squares[4],
      line: [0, 4, 8]
    };
  } else if (squares[2] && squares[2] === squares[4] && squares[2] === squares[6]) {
    return {
      winner: squares[4],
      line: [2, 4, 6]
    };
  }

  return null;
}
