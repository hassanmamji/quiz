import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-indigo-500 to-purple-500 text-white">
      <h1 className="text-5xl font-bold mb-8">🎯 Welcome to the Quiz App</h1>
      <button
        onClick={() => navigate("/quiz")}
        className="px-8 py-4 bg-white text-indigo-600 font-semibold rounded-2xl shadow-lg hover:bg-indigo-100 transition"
      >
        Start Quiz
      </button>
    </div>
  );
}

