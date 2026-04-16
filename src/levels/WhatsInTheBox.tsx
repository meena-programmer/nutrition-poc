import React, { useRef, useState } from "react";
import { DndProvider, useDrag, useDrop } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";

const Product = ({ id, name }: { id: string; name: string }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: "product",
    item: { id },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  const divRef = useRef<HTMLDivElement>(null);
  drag(divRef)

  return (
    <div
      ref={divRef}
      style={{
        opacity: isDragging ? 0.5 : 1,
        cursor: "grab",
        margin: "10px",
        padding: "15px",
        backgroundColor: "#f9c74f",
        border: "2px solid #f9844a",
        borderRadius: "8px",
        fontWeight: "bold",
      }}
    >
      {name}
    </div>
  );
};

export default function WhatsInTheBox({ onComplete }: { onComplete: () => void }) {
  const [packed, setPacked] = useState<string[]>([]);
  const products = ["Syrup Bottle", "Jelly Jar", "Cream Pack"];

  const [{ isOver }, drop] = useDrop(() => ({
    accept: "product",
    drop: (item: { id: string }) => {
      if (!packed.includes(item.id)) {
        setPacked((prev) => [...prev, item.id]);
      }
    },
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
    }),
  }));

  const allPacked = packed.length === products.length;

  const divRef = useRef<HTMLDivElement>(null);

  drop(divRef);

  return (
    <DndProvider backend={HTML5Backend}>
      <div style={{ textAlign: "center" }}>
        <h2>📦 Level 5: What’s in the Box?</h2>
        <p>Drag all products into the box to complete packaging!</p>

        <div style={{ display: "flex", justifyContent: "center", marginTop: "20px" }}>
          {products.map((p) => (
            <Product key={p} id={p} name={p} />
          ))}
        </div>

        <div
          ref={divRef}
          style={{
            marginTop: "40px",
            width: "300px",
            height: "200px",
            border: "4px dashed #333",
            borderRadius: "12px",
            backgroundColor: isOver ? "#d9f9d9" : "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: "bold",
          }}
        >
          {packed.length === 0 ? "Drop products here" : `Packed: ${packed.join(", ")}`}
        </div>

        {allPacked && (
          <div style={{ marginTop: "20px", fontWeight: "bold", color: "green" }}>
            ✅ All products packed!
            <br />
            <button onClick={onComplete}>Next Level →</button>
          </div>
        )}
      </div>
    </DndProvider>
  );
}
