"use client";
import { useEffect, useState } from "react";

type Props = {
  score: number;
  total: number;
  onRestart: () => void;
  nickname?: string;
};

type ScoreEntry = {
  nickname: string;
  score: number;
  total: number;
};

export default function ResultScreen({ score, total, onRestart, nickname = "Anonim" }: Props) {
  const [leaderboard, setLeaderboard] = useState<ScoreEntry[]>([]);
  const percentage = Math.round((score / total) * 100);

  useEffect(() => {
    const existing: ScoreEntry[] = JSON.parse(localStorage.getItem("leaderboard") || "[]");
    const alreadyExists = existing.some(
      (entry) => entry.nickname === nickname && entry.score === score && entry.total === total
    );

    let newScores: ScoreEntry[] = existing;

    if (!alreadyExists) {
      newScores = [...existing, { nickname, score, total }];
  
      if (newScores.length > 10) {
        newScores = [];
      }

      localStorage.setItem("leaderboard", JSON.stringify(newScores));
    }

    setLeaderboard([...newScores].reverse());
  }, [score, total, nickname]);

  const getMessage = () => {
    if (percentage === 100) return "Mükemmel! Tüm soruları bildin!";
    if (percentage >= 80) return "Harika iş çıkardın!";
    if (percentage >= 50) return "Fena değil, biraz daha pratik!";
    return "Biraz daha çalışmak gerek!";
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-4 gap-6">
      <div className="bg-gray-800 p-10 rounded-3xl shadow-2xl text-center w-full max-w-xl">
        <h1 className="text-3xl font-bold mb-4">Quiz Bitti 🎯</h1>
        <p className="text-lg mb-2">
          Skorun: <span className="font-semibold">{score}</span> / {total}
        </p>
        <p className="text-gray-400 mb-6">{getMessage()}</p>
        <button
          onClick={onRestart}
          className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl text-lg font-semibold shadow-md transform hover:scale-105 transition-all mb-6"
        >
          Tekrar Dene
        </button>
      </div>
      {leaderboard.length > 0 && (
        <div className="bg-gray-800 p-6 rounded-3xl shadow-xl w-full max-w-xl overflow-x-auto">
          <h2 className="text-2xl font-bold mb-4 text-center">Skor Tablosu 🏆</h2>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-600">
                <th className="pb-2">#</th>
                <th className="pb-2">Nickname</th>
                <th className="pb-2">Skor</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((entry, i) => (
                <tr
                  key={i}
                  className="border-t border-gray-700 hover:bg-gray-700 transition-colors"
                >
                  <td className="py-2">{i + 1}</td>
                  <td>{entry.nickname}</td>
                  <td>
                    {entry.score} / {entry.total}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
