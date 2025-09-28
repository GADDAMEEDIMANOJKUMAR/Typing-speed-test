// src/components/TypingBox.jsx
import { useState, useEffect, useRef, useContext } from "react";
import { prompts } from "../data/prompts";
import ScoreCard from "./ScoreCard";
import { ThemeContext } from "../context/ThemeContext";

export default function TypingBox() {
  const { darkMode } = useContext(ThemeContext);

  const [difficulty, setDifficulty] = useState("easy");
  const [started, setStarted] = useState(false);
  const [text, setText] = useState("");
  const [currentPrompt, setCurrentPrompt] = useState("");
  const [timeLeft, setTimeLeft] = useState(0);
  const [result, setResult] = useState(null);

  const intervalRef = useRef(null);
  const durations = { easy: 30, medium: 60, hard: 90 };

  const handleStart = () => {
    const promptList = prompts[difficulty];
    const randomPrompt = promptList[Math.floor(Math.random() * promptList.length)];
    setCurrentPrompt(randomPrompt);
    setText("");
    setStarted(true);
    setTimeLeft(durations[difficulty]);
    setResult(null);

    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          finishTest();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const finishTest = () => {
    setStarted(false);
    if (intervalRef.current) clearInterval(intervalRef.current);

    const totalChars = text.length;
    const correctChars = text.split("").filter((ch, i) => ch === currentPrompt[i]).length;
    const mistakes = totalChars - correctChars;

    const wordsTyped = Math.round(totalChars / 5);
    const minutes = durations[difficulty] / 60;
    const wpm = Math.round(wordsTyped / minutes);

    const accuracy = totalChars ? Math.round((correctChars / totalChars) * 100) : 0;

    setResult({ wpm, accuracy, mistakes });
  };

  const handleReset = () => {
    setStarted(false);
    setText("");
    setCurrentPrompt("");
    setTimeLeft(0);
    setResult(null);
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  const renderPrompt = () => {
    return currentPrompt.split("").map((char, index) => {
      let colorClass = "text-gray-500";
      if (index < text.length) {
        colorClass = text[index] === char ? "text-green-500" : "text-red-500";
      }
      return (
        <span key={index} className={`${colorClass} font-mono`}>
          {char}
        </span>
      );
    });
  };

  return (
    <div className={`w-full max-w-3xl mx-auto mt-10 p-6 rounded-2xl shadow-md
      ${darkMode ? "bg-gray-800 text-white" : "bg-white text-gray-900"} transition-all`}>
      
      {/* Difficulty */}
      <div className="flex justify-between items-center mb-4">
        <label className="font-medium">Choose Difficulty:</label>
        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          className={`p-2 border rounded-md ${darkMode ? "bg-gray-700 text-white" : ""}`}
          disabled={started}
        >
          <option value="easy">Easy (30s)</option>
          <option value="medium">Medium (60s)</option>
          <option value="hard">Hard (90s)</option>
        </select>
      </div>

      {/* Timer */}
      {started && (
        <div className="mb-4 text-center text-xl font-semibold">
          ⏳ Time Left: {timeLeft}s
        </div>
      )}

      {/* Prompt */}
      {started && (
        <div className={`mb-4 p-4 border rounded-lg ${darkMode ? "bg-gray-700" : "bg-gray-100"}`}>
          <p className="text-lg">{renderPrompt()}</p>
        </div>
      )}

      {/* Typing Input */}
      {started && (
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Start typing here..."
          rows={4}
          className={`w-full p-3 border rounded-lg focus:outline-none font-mono
            ${darkMode ? "bg-gray-900 text-white" : ""}`}
        />
      )}

      {/* Buttons */}
      <div className="flex justify-end gap-3 mt-4">
        {!started && !result && (
          <button
            onClick={handleStart}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
          >
            Start
          </button>
        )}

        {started && (
          <>
            <button
              onClick={finishTest}
              className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
            >
              ✅ Submit
            </button>
            <button
              onClick={handleReset}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
            >
              Reset
            </button>
          </>
        )}
      </div>

      {/* ScoreCard */}
      <ScoreCard result={result} onReset={handleReset} />
    </div>
  );
}
