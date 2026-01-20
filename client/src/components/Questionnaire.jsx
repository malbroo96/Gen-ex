import { useState, useMemo } from "react";
import { questions } from "../data/questions";
import QuestionCard from "./QuestionCard";
import Result from "./Result";
import { getRandomQuestions } from "../utils/getRandomQuestions";

export default function Questionnaire() {
  const quizQuestions = useMemo(() => getRandomQuestions(questions, 30), []);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);

  const handleSelect = (option) => {
    setAnswers((prev) => ({
      ...prev,
      [currentIndex]: option,
    }));
  };

  const handleNext = () => {
    if (currentIndex < quizQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  if (showResult) {
    return <Result questions={quizQuestions} answers={answers} />;
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-xl space-y-4">
        <QuestionCard
          questionData={quizQuestions[currentIndex]}
          selectedAnswer={answers[currentIndex]}
          onSelect={handleSelect}
          current={currentIndex + 1}
          total={quizQuestions.length}
        />

        <button
          onClick={handleNext}
          disabled={!answers[currentIndex]}
          className="w-full bg-blue-600 text-white py-2 rounded disabled:opacity-50"
        >
          {currentIndex === quizQuestions.length - 1 ? "Submit Test" : "Next"}
        </button>
      </div>
    </div>
  );
}
