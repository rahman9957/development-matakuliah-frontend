import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [score, setScore] = useState(0);

  // Debug log to confirm component is rendering and state is updating
  useEffect(() => {
    console.log("Current score:", score);
  }, [score]);

  const handleIncrement = () => {
    console.log("Increment button clicked");
    setScore((prevScore) => prevScore + 1);
  };

  const handleDecrement = () => {
    console.log("Decrement button clicked");
    setScore((prevScore) => (prevScore > 0 ? prevScore - 1 : 0));
  };

  const handleReset = () => {
    console.log("Reset button clicked");
    setScore(0);
  };

  return (
    <div className="container">
      <h1 className="title">Aplikasi Pencatat Skor</h1>

      <div className="score-display">
        <h2>Skor Saat Ini</h2>
        <div className="score-number">{score}</div>
      </div>

      <div className="button-group">
        <button className="btn btn-add" onClick={handleIncrement}>
          Tambah +1
        </button>

        <button className="btn btn-subtract" onClick={handleDecrement}>
          Kurang -1
        </button>

        <button className="btn btn-reset" onClick={handleReset}>
          Reset
        </button>
      </div>

      {score >= 10 && (
        <div className="achievement">
          <p>🎉 Selamat! Anda mencapai target! 🎉</p>
        </div>
      )}
    </div>
  );
}

export default App;