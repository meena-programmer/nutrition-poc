import React from "react";

function Welcome({ onNext }) {
  return (
    <div className="welcome">
      <h1>Welcome to the Iron Calculator</h1>
      <p>Check your child’s developmental milestones.</p>
      {/* <img src="/welcome.png" alt="Welcome" /> */}
      <button onClick={onNext}>Start</button>
    </div>
  );
}

export default Welcome;

