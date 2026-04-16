import React, { useState } from "react";
import Welcome from "./components/Landing";
import FormPage from "./components/FormPage";
import Questionnaire from "./components/Questionnaire";
import Result from "./components/Result";
import questionsData from "./final_questions.json";
import "./App.css";

function App() {
  const [step, setStep] = useState(0); // 0=welcome, 1=form, 2=questions, 3=result
  const [childData, setChildData] = useState({ name: "", dob: "" });
  const [ageGroup, setAgeGroup] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);

  const calculateMonths = (dob) => {
    const birth = new Date(dob);
    const now = new Date();
    return (now.getFullYear() - birth.getFullYear()) * 12 +
           (now.getMonth() - birth.getMonth());
  };

  const getAgeGroup = (months) => {
    if (months >= 12 && months <= 17) return "12-17";
    if (months >= 18 && months <= 23) return "18-23";
    if (months >= 24 && months <= 29) return "24-29";
    if (months >= 30 && months <= 35) return "30-35";
    if (months >= 36 && months <= 41) return "36-41";
    if (months >= 42 && months <= 47) return "42-47";
    if (months >= 48 && months <= 59) return "48-59";
    if (months >= 60 && months <= 71) return "60-71";
    if (months >= 72 && months <= 83) return "72-83";
    if (months >= 84 && months <= 95) return "84-95";
    return null;
  };

  const handleFormSubmit = () => {
    const months = calculateMonths(childData.dob);
    const group = getAgeGroup(months);

    setAgeGroup(group);
    setQuestions(questionsData[group].questions);
    setStep(2);
  };

  const handleAnswer = (value) => {
    const newAnswers = [...answers, value];
    setAnswers(newAnswers);
    const totalQuestions = [
      ...questions.focus,
      ...questions.thinking,
      ...questions.learning,
    ].length;
    if (newAnswers.length === totalQuestions) {
      setStep(3);
    }
  };

  const totalScore = answers.reduce((a, b) => a + b, 0);

  return (
    <div>
      {step === 0 && <Welcome onNext={() => setStep(1)} />}
      {step === 1 && (
        <FormPage
          childData={childData}
          setChildData={setChildData}
          onSubmit={handleFormSubmit}
        />
      )}
      {step === 2 && (
        <Questionnaire questions={questions} onAnswer={handleAnswer} />
      )}
      {step === 3 && <Result score={totalScore} />}
    </div>
  );
}

export default App;
