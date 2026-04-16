import React, { useState } from "react";

export default function JamminJellies({ onComplete }: { onComplete: () => void }) {
  const [sequence, setSequence] = useState<string[]>([]);
  const correctTune = ["Red Jelly", "Blue Jelly", "Green Jelly"];

  const handleClick = (jar: string) => {
    if (sequence.length < correctTune.length) {
      setSequence([...sequence, jar]);
    }
  };

  const isCorrect =
    sequence.length === correctTune.length &&
    sequence.every((val, idx) => val === correctTune[idx]);

  return (
    <div style={{ textAlign: "center" }}>
      <h2>🎵 Level 4: Jammin’ Jellies</h2>
      <p>Click the jelly jars in the right order to play the tune!</p>

      <div style={{ marginTop: "20px" }}>
        {["Red Jelly", "Blue Jelly", "Green Jelly"].map((jar) => (
          <button
            key={jar}
            onClick={() => handleClick(jar)}
            disabled={sequence.includes(jar)}
            style={{
              margin: "10px",
              padding: "20px",
              borderRadius: "50%",
              backgroundColor:
                jar === "Red Jelly" ? "#f94144" : jar === "Blue Jelly" ? "#577590" : "#90be6d",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer",
              border: "3px solid #333",
            }}
          >
            {jar}
          </button>
        ))}
      </div>

      <div style={{ marginTop: "20px" }}>
        <h3>Selected Sequence:</h3>
        <p>{sequence.join(" → ") || "None"}</p>
      </div>

      {isCorrect && (
        <div style={{ marginTop: "20px", fontWeight: "bold", color: "green" }}>
          ✅ You played the jelly tune correctly!  
          <br />
          <button onClick={onComplete}>Next Level →</button>
        </div>
      )}

      {sequence.length === correctTune.length && !isCorrect && (
        <div style={{ marginTop: "20px", fontWeight: "bold", color: "red" }}>
          ❌ Wrong tune! Try again.  
          <br />
          <button onClick={() => setSequence([])}>Reset</button>
        </div>
      )}
    </div>
  );
}
