import React, { useState, useEffect } from "react";
import QuestionCard from "./QuestionCard";

function Quiz({ questions, category, onBack }) {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15);

  useEffect(() => {
    if (timeLeft <= 0) {
      handleNext();
      return;
    }
    const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft]);

  const handleAnswer = (isCorrect) => {
    if (isCorrect) setScore(score + 1);
    handleNext();
  };

  const handleNext = () => {
    const next = current + 1;
    if (next < questions.length) {
      setCurrent(next);
      setTimeLeft(15);
    } else {
      setShowScore(true);
    }
  };

  return (
    <div className="quiz-container">
      <h2>{category} Quiz</h2>
      {showScore ? (
        <div className="score-section">
          <h3>Your Score: {score} / {questions.length}</h3>
          <button onClick={onBack}>Go Back</button>
        </div>
      ) : (
        <>
          <div className="timer">⏳ Time Left: {timeLeft}s</div>
          <QuestionCard
            question={questions[current]}
            onAnswer={handleAnswer}
          />
        </>
      )}
    </div>
  );
}

export default Quiz;
