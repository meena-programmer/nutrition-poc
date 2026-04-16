import React from "react";

function Result({ score }) {
  return (
    <div className="result">
      <h2>Final Result</h2>
      <p>Your child’s total score is: {score}</p>
      {/* Add interpretation logic here if needed */}
    </div>
  );
}

export default Result;
