import React, { useState } from "react";

export default function HandWash({ onComplete }: { onComplete: () => void }) {
  const [bubbles, setBubbles] = useState([
    { id: 1, label: "Bubble 1" },
    { id: 2, label: "Bubble 2" },
    { id: 3, label: "Bubble 3" },
    { id: 4, label: "Bubble 4" },
    { id: 5, label: "Bubble 5" },
  ]);

  const handlePop = (id: number) => {
    setBubbles((prev) => prev.filter((b) => b.id !== id));
  };

  const allCleared = bubbles.length === 0;

  return (
    <div style={{ textAlign: "center" }}>
      <h2>🧼 Level 2: Wash Up</h2>
      <p>Click all the bubbles to wash your hands!</p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          flexWrap: "wrap",
          marginTop: "30px",
        }}
      >
        {bubbles.map((bubble) => (
          <button
            key={bubble.id}
            onClick={() => handlePop(bubble.id)}
            style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              backgroundColor: "#aee",
              border: "2px solid #66c",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            {bubble.label}
          </button>
        ))}
      </div>

      {allCleared && (
        <div style={{ marginTop: "20px", fontWeight: "bold", color: "green" }}>
          ✅ Hands are clean! Ready for the factory.
          <br />
          <button onClick={onComplete}>Next Level →</button>
        </div>
      )}
    </div>
  );
}
