import React from "react";

export default function ClaraOleStore() {
  const products = ["Cap", "Shoes", "Gloves", "Syrup Bottle", "Jelly Jar", "Cream Pack"];

  return (
    <div style={{ textAlign: "center" }}>
      <h2>🏬 Final Level: Clara Ole Store</h2>
      <p>Congratulations! You’ve completed all tasks and the store is now open.</p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          flexWrap: "wrap",
          marginTop: "30px",
        }}
      >
        {products.map((p) => (
          <div
            key={p}
            style={{
              width: "120px",
              height: "120px",
              backgroundColor: "#f1f1f1",
              border: "3px solid #333",
              borderRadius: "12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "bold",
            }}
          >
            {p}
          </div>
        ))}
      </div>

      <div style={{ marginTop: "40px", fontWeight: "bold", color: "green", fontSize: "20px" }}>
        🎉 Store is open! Customers can now enjoy your products.
      </div>
    </div>
  );
}
