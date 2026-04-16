import React, { useEffect, useRef, useState } from "react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import DressUpGame from "./levels/DressUpGame";
import HandWash from "./levels/HandWash";
import SweetSyrup from "./levels/SweetSyrup";
import JamminJellies from "./levels/JamminJellies";
import WhatsInTheBox from "./levels/WhatsInTheBox";
import DreamyCreamy from "./levels/DreamyCreamy";
import ClaraOleStore from "./levels/ClaraOleStore";

export default function App() {
  const [level, setLevel] = useState(0); // start at 0 until user clicks
  const audioInstance = useRef<HTMLAudioElement | null>(null);

  const mp3Url =
    "https://eu-assets.contentstack.com/v3/assets/bltfd11845e39dafaec/blt1d87df1a3c409457/69c3fae89e9713c56b6ab7c4/Happy-Kids-(chosic.com).mp3";

  const startGame = () => {
    // Init audio
    audioInstance.current = new Audio(mp3Url);
    audioInstance.current.loop = true;
    audioInstance.current.volume = 0.5;
    audioInstance.current.play().catch((err) =>
      console.warn("Playback blocked:", err)
    );

    // Narration
    const utterance = new SpeechSynthesisUtterance(
      "Welcome to the Clara Ole Food Factory Game. Equip all safety gear to enter the factory. Start with the shoes!"
    );
    utterance.lang = "en-US";
    utterance.rate = 1.2;
    utterance.pitch = 1.3;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);

    // Move to level 1
    setLevel(1);
  };

  const nextLevel = () => setLevel((prev) => prev + 1);

  return (
    <DndProvider backend={HTML5Backend}>
      <div style={{ textAlign: "center", padding: "20px" }}>
        <h1>🍴 Clara Ole Food Factory Game</h1>

        {level === 0 && (
          <button onClick={startGame} style={{ padding: "12px 24px" }}>
            ▶️ Start Game
          </button>
        )}

        {level > 0 && <p>Level {level} of 7</p>}

        {level === 1 && <DressUpGame onComplete={nextLevel} />}
        {level === 2 && <HandWash onComplete={nextLevel} />}
        {level === 3 && <SweetSyrup onComplete={nextLevel} />}
        {level === 4 && <JamminJellies onComplete={nextLevel} />}
        {level === 5 && <WhatsInTheBox onComplete={nextLevel} />}
        {level === 6 && <DreamyCreamy onComplete={nextLevel} />}
        {level === 7 && <ClaraOleStore />}
      </div>
    </DndProvider>
  );
}
