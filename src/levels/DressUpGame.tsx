import React, { useEffect, useRef, useState } from "react";
import { Stage, Layer, Image as KonvaImage, Rect } from "react-konva";
import useImage from "use-image";
import { DndProvider, useDrag, useDrop } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import "./DressUpGame.scss";

import character_init from "./images/character.png";
import cap from "./images/cap.png";
import boots from "./images/boots.png";
import character_boots from "./images/with_boots.png";
import character_cap from "./images/with_cap.png";

import { useSpeech } from "react-text-to-speech";

// Character base
const Character = ({ src }: { src: string }) => {
  const [image] = useImage(src);
  return <KonvaImage image={image} x={75} y={20} width={250} height={360} />;
};

// Draggable item
const DraggableItem = ({ id, name, img, equipped }: { id: string; name: string; img: string, equipped: boolean }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: "item",
    item: { id },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  const divRef = useRef<HTMLDivElement>(null);
  drag(divRef);

  return (
    <div
      ref={divRef}
      className={`${isDragging ? "dragging" : ""}`}
    >
      <img src={img} alt={name} style={{ visibility: equipped ? 'hidden' : 'visible' }} />
    </div>
  );
};

export default function DressUpGame({ onComplete }: { onComplete: () => void }) {
  const [equipped, setEquipped] = useState<{ [key: string]: boolean }>({
    cap: false,
    shoes: false,
  });

  const [character, setCharacter] = useState(character_init);

  const items = [
    { id: "cap", name: "", img: cap },
    { id: "shoes", name: "", img: boots },
  ];

  const allEquipped = Object.values(equipped).every(Boolean);

  const [{ isOver }, drop] = useDrop(() => ({
    accept: "item",
    drop: (item: { id: string }) => {
      if (item.id === "cap") {
        setCharacter(character_cap);
      }
      if (item.id === "shoes") {
        setCharacter(character_boots);
      }
      setEquipped((prev) => ({ ...prev, [item.id]: true }));
    },
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
    }),
  }));

  const divRef = useRef<HTMLDivElement>(null);
  drop(divRef);

  return (
    <div className="dressing-room">
      <h2 className="bubble-text anim">👕 Level 1: Dressing Room</h2>
      <p className="bubble-text">Equip all safety gear to enter the factory. Start with the shoes!</p>

      <div className="game-area">
        <div ref={divRef} className="character-stage">
          <Stage width={400} height={400}>
            <Layer>
              {isOver && (
                <Rect
                  x={70}
                  y={10}
                  width={260}
                  height={380}
                  stroke="gold"
                  strokeWidth={6}
                  cornerRadius={12}
                />
              )}
              <Character src={character} />
            </Layer>
          </Stage>
        </div>

        <div className="cupboard">
          <div className="rack">
            {items.map((i) => (
              <div className="draggable-item"> <DraggableItem key={i.id} id={i.id} name={i.name} img={i.img} equipped={equipped[i.id]} /></div>
            ))}
          </div>
        </div>
      </div>

      {allEquipped && (
        <div className="completion-message">
          ✅ All gear equipped! Ready to enter the factory.
          <br />
          <button onClick={onComplete}>Next Level →</button>
        </div>
      )}
    </div>
  );
}
