import React, { useState } from "react";

export default function SweetSyrup({ onComplete }: { onComplete: () => void }) {
  const [selected, setSelected] = useState<string[]>([]);
  const correctOrder = ["Bottle A", "Bottle B", "Bottle C"];

  const handleSelect = (bottle: string) => {
    if (selected.length < correctOrder.length) {
      setSelected([...selected, bottle]);
    }
  };

  const isCorrect =
    selected.length === correctOrder.length &&
    selected.every((val, idx) => val === correctOrder[idx]);

  return (
    <div style={{ textAlign: "center" }}>
      <h2>🍯 Level 3: Sweet Syrup</h2>
      <p>Mix the syrup bottles in the correct order!</p>

      <div style={{ marginTop: "20px" }}>
        {["Bottle A", "Bottle B", "Bottle C"].map((bottle) => (
          <button
            key={bottle}
            onClick={() => handleSelect(bottle)}
            disabled={selected.includes(bottle)}
            style={{
              margin: "10px",
              padding: "15px",
              backgroundColor: "#f9c74f",
              border: "2px solid #f9844a",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            {bottle}
          </button>
        ))}
      </div>

      <div style={{ marginTop: "20px" }}>
        <h3>Selected Order:</h3>
        <p>{selected.join(" → ") || "None"}</p>
      </div>

      {isCorrect && (
        <div style={{ marginTop: "20px", fontWeight: "bold", color: "green" }}>
          ✅ Syrup mixed correctly!  
          <br />
          <button onClick={onComplete}>Next Level →</button>
        </div>
      )}

      {selected.length === correctOrder.length && !isCorrect && (
        <div style={{ marginTop: "20px", fontWeight: "bold", color: "red" }}>
          ❌ Wrong order! Try again.
          <br />
          <button onClick={() => setSelected([])}>Reset</button>
        </div>
      )}
    </div>
  );
}
