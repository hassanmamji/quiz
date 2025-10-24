import { useState } from "react";
import { useNavigate } from "react-router-dom";
import questions from "../data/questions";
import QuestionCard from "../components/QuestionCard";

export default function Quiz() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const navigate = useNavigate();

  const handleNext = () => {
    if (selected === questions[current].answer) {
      setScore(score + 1);
    }

    if (current + 1 < questions.length) {
      setCurrent(current + 1);
      setSelected(null);
    } else {
      navigate("/result", { state: { score, total: questions.length } });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-[90%] md:w-[600px] bg-white shadow-lg rounded-2xl p-8">
        <QuestionCard
          questionData={questions[current]}
          selected={selected}
          setSelected={setSelected}
          current={current}
          total={questions.length}
        />
        <button
          onClick={handleNext}
          className="mt-6 w-full py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition"
          disabled={!selected}
        >
          {current + 1 === questions.length ? "Finish Quiz" : "Next"}
        </button>
      </div>
    </div>
  );
}
