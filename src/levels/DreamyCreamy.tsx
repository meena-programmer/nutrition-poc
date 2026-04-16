import React, { useState } from "react";

export default function DreamyCreamy({ onComplete }: { onComplete: () => void }) {
  const [scoops, setScoops] = useState<number>(0);
  const targetScoops = 3; // number of scoops needed

  const addScoop = () => {
    if (scoops < targetScoops) {
      setScoops(scoops + 1);
    }
  };

  const isComplete = scoops === targetScoops;

  return (
    <div style={{ textAlign: "center" }}>
      <h2>🍦 Level 6: Dreamy Creamy</h2>
      <p>Click to add cream scoops until the dessert is ready!</p>

      <div style={{ marginTop: "30px" }}>
        <button
          onClick={addScoop}
          disabled={isComplete}
          style={{
            padding: "20px",
            backgroundColor: "#fff0f5",
            border: "3px solid #ff69b4",
            borderRadius: "12px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Add Scoop
        </button>
      </div>

      <div style={{ marginTop: "30px", fontSize: "24px" }}>
        {Array.from({ length: scoops }).map((_, idx) => (
          <span key={idx} style={{ margin: "5px" }}>🍨</span>
        ))}
      </div>

      {isComplete && (
        <div style={{ marginTop: "20px", fontWeight: "bold", color: "green" }}>
          ✅ Dessert is creamy and dreamy!  
          <br />
          <button onClick={onComplete}>Final Level →</button>
        </div>
      )}
    </div>
  );
}
