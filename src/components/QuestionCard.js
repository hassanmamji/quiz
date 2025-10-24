import React from "react";

export default function QuestionCard({ questionData, selected, setSelected, current, total }) {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">
        Q{current + 1}. {questionData.question}
      </h2>

      <div className="space-y-3">
        {questionData.options.map((opt, index) => (
          <button
            key={index}
            onClick={() => setSelected(opt)}
            className={`block w-full text-left px-4 py-3 border rounded-xl transition ${
              selected === opt
                ? "bg-indigo-600 text-white"
                : "hover:bg-gray-100 border-gray-300"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>

      <p className="mt-4 text-gray-500 text-sm">
        Question {current + 1} of {total}
      </p>
    </div>
  );
}
