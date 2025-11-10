"use client";
import { useEffect, useState } from "react";

type Score = {
  nickname: string;
  score: number;
  total: number;
};

export default function Leaderboard() {
  const [scores, setScores] = useState<Score[]>([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("leaderboard") || "[]");
    setScores(data.reverse()); 
  }, []);

  if (scores.length === 0) return null;

  return (
    <div className="bg-gray-800 p-6 rounded-2xl shadow-lg mt-6 max-w-xl w-full text-white">
      <h2 className="text-2xl font-bold mb-4">Skor Tablosu 🏆</h2>
      <table className="w-full text-left">
        <thead>
          <tr>
            <th className="pb-2">#</th>
            <th className="pb-2">Nickname</th>
            <th className="pb-2">Skor</th>
          </tr>
        </thead>
        <tbody>
          {scores.map((s, i) => (
            <tr key={i} className="border-t border-gray-700">
              <td className="py-2">{i + 1}</td>
              <td>{s.nickname}</td>
              <td>
                {s.score} / {s.total}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
