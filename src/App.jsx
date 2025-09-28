import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import TypingBox from "./components/TypingBox";

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen transition-all duration-500">
        <Navbar />
        <TypingBox />
      </div>
    </ThemeProvider>
  );
}

export default App;
