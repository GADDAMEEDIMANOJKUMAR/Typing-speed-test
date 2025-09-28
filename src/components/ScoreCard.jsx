// src/components/ScoreCard.jsx
export default function ScoreCard({ result, onReset }) {
  if (!result) return null;

  return (
    <div className="flex flex-col items-center mt-4 gap-3">
      <div className="mt-6 p-4 border rounded-lg bg-green-100 dark:bg-green-800 text-center transition">
        <h2 className="text-xl font-bold mb-2">📊 Your Results</h2>
        <p className="text-lg">WPM: {result.wpm}</p>
        <p className="text-lg">Accuracy: {result.accuracy}%</p>
        <p className="text-lg">Mistakes: {result.mistakes}</p>
      </div>
      <button
        onClick={onReset}
        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
      >
        🔄 Try Again
      </button>
    </div>
  );
}
