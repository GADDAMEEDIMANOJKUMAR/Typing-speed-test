export default function AttemptsList({ attempts }) {
  if (!attempts || attempts.length === 0) {
    return <p className="text-center mt-4 text-gray-500">No attempts yet.</p>;
  }

  return (
    <div className="mt-6 p-4 border rounded-lg bg-gray-50 dark:bg-gray-700">
      <h2 className="text-lg font-bold mb-2 text-center">📝 Past Attempts</h2>
      <ul className="space-y-2">
        {attempts.map((a, index) => (
          <li
            key={index}
            className="flex justify-between px-3 py-2 bg-white dark:bg-gray-800 rounded-lg shadow-sm"
          >
            <span>{new Date(a.timestamp).toLocaleString()}</span>
            <span>{a.difficulty}</span>
            <span>WPM: {a.wpm}</span>
            <span>Acc: {a.accuracy}%</span>
            <span>Mistakes: {a.mistakes}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
