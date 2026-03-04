import React, { useMemo, useState } from "react";
import "./App.css";

/**
 * Calculates the winner for a 3x3 tic-tac-toe board.
 * Returns the winning symbol ("X" or "O") and the winning line indices, or null.
 */
function calculateWinner(squares) {
  const lines = [
    // rows
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    // cols
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    // diagonals
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (const [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a, b, c] };
    }
  }

  return null;
}

function isDraw(squares, winnerInfo) {
  if (winnerInfo) return false;
  return squares.every((v) => v !== null);
}

// PUBLIC_INTERFACE
function App() {
  /**
   * Board squares are stored as 9 entries: "X" | "O" | null
   * X always goes first.
   */
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const winnerInfo = useMemo(() => calculateWinner(squares), [squares]);
  const nextPlayer = xIsNext ? "X" : "O";
  const gameIsOver = Boolean(winnerInfo) || isDraw(squares, winnerInfo);

  const status = useMemo(() => {
    if (winnerInfo) return `Winner: ${winnerInfo.winner}`;
    if (isDraw(squares, winnerInfo)) return "It's a draw.";
    return `Turn: ${nextPlayer}`;
  }, [winnerInfo, squares, nextPlayer]);

  function handleSquareClick(index) {
    // Ignore clicks when game ended or square already filled.
    if (gameIsOver || squares[index]) return;

    setSquares((prev) => {
      const next = prev.slice();
      next[index] = nextPlayer;
      return next;
    });
    setXIsNext((prev) => !prev);
  }

  // PUBLIC_INTERFACE
  function handleRestart() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  return (
    <div className="App">
      <main className="ttt-page">
        <section className="ttt-card" aria-label="Tic Tac Toe">
          <header className="ttt-header">
            <div>
              <h1 className="ttt-title">Tic Tac Toe</h1>
              <p className="ttt-subtitle">Local 2‑player (X vs O)</p>
            </div>

            <button className="ttt-restart" type="button" onClick={handleRestart}>
              Restart
            </button>
          </header>

          <div className="ttt-status" role="status" aria-live="polite">
            <span className={`ttt-statusBadge ${winnerInfo ? "is-win" : ""}`}>
              {status}
            </span>
            {!gameIsOver && (
              <span className="ttt-hint">Tap a square to place {nextPlayer}.</span>
            )}
            {winnerInfo && (
              <span className="ttt-hint">
                Winning line highlighted. Press Restart to play again.
              </span>
            )}
            {!winnerInfo && isDraw(squares, winnerInfo) && (
              <span className="ttt-hint">No more moves left. Press Restart.</span>
            )}
          </div>

          <div className="ttt-boardWrap">
            <div className="ttt-board" role="grid" aria-label="Game board">
              {squares.map((value, idx) => {
                const isWinningSquare = winnerInfo?.line?.includes(idx);
                const isX = value === "X";
                const isO = value === "O";

                return (
                  <button
                    key={idx}
                    type="button"
                    className={[
                      "ttt-square",
                      isWinningSquare ? "is-winning" : "",
                      isX ? "is-x" : "",
                      isO ? "is-o" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    onClick={() => handleSquareClick(idx)}
                    role="gridcell"
                    aria-label={`Square ${idx + 1}${value ? `: ${value}` : ""}`}
                    disabled={Boolean(value) || gameIsOver}
                  >
                    <span className="ttt-squareValue" aria-hidden="true">
                      {value}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <footer className="ttt-footer">
            <div className="ttt-legend" aria-label="Legend">
              <span className="ttt-chip is-x" aria-label="Player X">
                X
              </span>
              <span className="ttt-vs" aria-hidden="true">
                vs
              </span>
              <span className="ttt-chip is-o" aria-label="Player O">
                O
              </span>
            </div>

            <p className="ttt-footnote">
              First player is <strong>X</strong>. Game ends on win or draw.
            </p>
          </footer>
        </section>
      </main>
    </div>
  );
}

export default App;
