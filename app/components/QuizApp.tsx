"use client";
import { useState } from "react";
import QuizCard from "./QuizCard";

export default function QuizApp() {
  const [nickname, setNickname] = useState("");
  const [startQuiz, setStartQuiz] = useState(false);

  const handleStart = () => {
    if (nickname.trim() !== "") setStartQuiz(true);
    else alert("Lütfen bir nickname girin!");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-6">
      {!startQuiz ? (
        <div className="bg-gray-800 p-10 rounded-3xl shadow-2xl text-center w-full max-w-md">
          <h1 className="text-3xl font-bold mb-8">QUİZ'la Gardaş</h1>

          <input
            type="text"
            placeholder="Nickname"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            className="w-full p-4 rounded-xl text-white text-lg placeholder-gray-500 shadow-lg border-2 border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400 mb-6 transition-all"
          />

          <button
            onClick={handleStart}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 rounded-xl text-lg font-semibold shadow-lg transform hover:scale-105 transition-all"
          >
            Başla
          </button>
        </div>
      ) : (
        <QuizCard nickname={nickname} />
      )}
    </div>
  );
}
