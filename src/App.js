import React, { useState } from "react";
import Quiz from "./components/Quiz";
import { quizData } from "./data/questions";

function App() {
  const [category, setCategory] = useState(null);

  const handleCategorySelect = (selectedCategory) => {
    setCategory(selectedCategory);
  };

  return (
    <div className="App">
      <h1>Interactive Quiz App</h1>
      {!category ? (
        <div className="category-container">
          <h2>Select a Category</h2>
          {Object.keys(quizData).map((cat) => (
            <button key={cat} onClick={() => handleCategorySelect(cat)}>
              {cat}
            </button>
          ))}
        </div>
      ) : (
        <Quiz
          questions={quizData[category]}
          category={category}
          onBack={() => setCategory(null)}
        />
      )}
    </div>
  );
}

export default App;
