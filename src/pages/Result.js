import { useLocation, useNavigate } from "react-router-dom";

export default function Result() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) return navigate("/");

  const { score, total } = state;
  const percentage = ((score / total) * 100).toFixed(2);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-green-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-[90%] md:w-[500px] text-center">
        <h1 className="text-4xl font-bold mb-4 text-green-600">🎉 Quiz Completed!</h1>
        <p className="text-xl font-semibold mb-2">Your Score: {score} / {total}</p>
        <p className="text-lg mb-4">Percentage: {percentage}%</p>
        <p className="text-lg mb-6">
          {percentage >= 70 ? "Excellent Work! 🏆" :
           percentage >= 50 ? "Good Job 👍" :
           "Keep Practicing 💪"}
        </p>
        <button
          onClick={() => navigate("/")}
          className="px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition"
        >
          Play Again
        </button>
      </div>
    </div>
  );
}
