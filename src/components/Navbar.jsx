// src/components/Navbar.jsx
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function Navbar() {
  const { darkMode, setDarkMode } = useContext(ThemeContext);

  return (
    <nav className={`flex justify-between items-center px-6 py-4
      bg-gradient-to-r from-blue-400 to-purple-500
      ${darkMode ? "from-gray-900 to-black text-white" : "text-white"} transition-all`}>
      <h1 className="text-xl font-bold">⌨️ Typing Speed Test</h1>
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="p-2 rounded-full bg-white hover:scale-105 transition"
      >
        {darkMode ? "☀️" : "🌙"}
      </button>
    </nav>
  );
}
