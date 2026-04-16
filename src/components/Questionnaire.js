import React, { useState } from "react";

function Questionnaire({ questions, onAnswer }) {
  const allQuestions = [
    ...questions.focus,
    ...questions.thinking,
    ...questions.learning,
  ];
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleOptionClick = (value) => {
    onAnswer(value);
    if (currentIndex < allQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  return (
    <div className="questionnaire">
      <h2>Question {currentIndex + 1} of {allQuestions.length}</h2>
      <p>{allQuestions[currentIndex]}</p>
      <div className="options">
        <button onClick={() => handleOptionClick(0)}>Option 1</button>
        <button onClick={() => handleOptionClick(1)}>Option 2</button>
        <button onClick={() => handleOptionClick(2)}>Option 3</button>
      </div>
    </div>
  );
}

export default Questionnaire;
