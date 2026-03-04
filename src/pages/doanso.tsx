import React, { useState } from "react";

const DoanSo: React.FC = () => {
  const generateRandomNumber = () =>
    Math.floor(Math.random() * 100) + 1;

  const [randomNumber, setRandomNumber] = useState<number>(
    generateRandomNumber()
  );
  const [guess, setGuess] = useState<string>("");
  const [attempts, setAttempts] = useState<number>(10);
  const [message, setMessage] = useState<string>("");
  const [gameOver, setGameOver] = useState<boolean>(false);

  const handleGuess = () => {
    if (guess.trim() === "") return;

    const value = Number(guess);

    if (value < 1 || value > 100) {
      setMessage("Vui lòng nhập số từ 1 đến 100!");
      return;
    }

    if (value === randomNumber) {
      setMessage(`🎉 Chúc mừng! Bạn đã đoán đúng số ${randomNumber}`);
      setGameOver(true);
      return;
    }

    setAttempts((prev) => {
      const newAttempts = prev - 1;

      if (newAttempts === 0) {
        setMessage(`❌ Hết lượt! Số đúng là ${randomNumber}`);
        setGameOver(true);
      } else if (value < randomNumber) {
        setMessage("⬇️ Bạn đoán quá thấp!");
      } else {
        setMessage("⬆️ Bạn đoán quá cao!");
      }

      return newAttempts;
    });

    setGuess("");
  };

  const resetGame = () => {
    setRandomNumber(generateRandomNumber());
    setAttempts(10);
    setMessage("");
    setGameOver(false);
    setGuess("");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>🎮 Trò chơi đoán số (1 - 100)</h2>
      <p>Còn <strong>{attempts}</strong> lượt</p>

      {!gameOver && (
        <>
          <input
            type="number"
            value={guess}
            min="1"
            max="100"
            onChange={(e) => setGuess(e.target.value)}
            style={{ padding: "5px", marginRight: "10px" }}
          />
          <button onClick={handleGuess}>Đoán</button>
        </>
      )}

      <p style={{ marginTop: "20px", fontWeight: "bold" }}>{message}</p>

      {gameOver && (
        <button onClick={resetGame} style={{ marginTop: "10px" }}>
          🔄 Chơi lại
        </button>
      )}
    </div>
  );
};

export default DoanSo;