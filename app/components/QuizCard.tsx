"use client";
import { useState, useEffect } from "react";
import { questions } from "../data/questions";
import ProgressBar from "./ProgressBar";
import ResultScreen from "./ResultScreen";

type Props = {
  nickname: string;
};

export default function QuizCard({ nickname }: Props) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15);
  const [quizQuestions, setQuizQuestions] = useState(() => getRandomQuestions(20));

  function getRandomQuestions(num: number) {
    const shuffled = [...questions].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, num); 
  }

  const handleAnswer = (option: string) => {
    if (option === quizQuestions[currentQuestion].answer) setScore(score + 1);
    nextQuestion();
  };

  const nextQuestion = () => {
    const next = currentQuestion + 1;
    if (next < quizQuestions.length) {
      setCurrentQuestion(next);
      setTimeLeft(15);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setQuizQuestions(getRandomQuestions(20))
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setTimeLeft(15);
  };

  
  useEffect(() => {
    if (showResult) return;
    if (timeLeft === 0) {
      nextQuestion();
      return;
    }
    const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, showResult]);

  if (showResult) {
    return (
      <ResultScreen
        score={score}
        total={quizQuestions.length}
        onRestart={restartQuiz}
        nickname={nickname}
      />
    );
  }

  const q = quizQuestions[currentQuestion];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-6">
      <div className="bg-gray-800 w-full max-w-xl p-6 rounded-2xl shadow-lg">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">{q.question}</h2>
          <span className="bg-gray-700 px-3 py-1 rounded">{timeLeft}s</span>
        </div>
        <div className="grid grid-cols-1 gap-3">
          {q.options.map((option, i) => (
            <button
              key={i}
              onClick={() => handleAnswer(option)}
              className="p-3 bg-blue-600 hover:bg-blue-700 rounded-xl transition"
            >
              {option}
            </button>
          ))}
        </div>
        <ProgressBar current={currentQuestion + 1} total={quizQuestions.length} />
        <p className="text-right text-sm text-gray-400 mt-1">
          Soru {currentQuestion + 1} / {quizQuestions.length}
        </p>
      </div>
    </div>
  );
}
