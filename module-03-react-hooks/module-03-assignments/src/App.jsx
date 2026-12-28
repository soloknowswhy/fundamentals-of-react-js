import Counter from "./exercises/counter.jsx";
import FocusInput from "./exercises/focusInput.jsx";
import { ThemeProvider } from "./exercises/ThemeContext.jsx";
import ThemeDisplay from "./exercises/ThemeDisplay.jsx";
import useTimer from "./exercises/useTimer.jsx";
import "./App.css";

function App() {
  const currentTime = useTimer();

  return (
    <main>
      <h1>Module 03 - Assignments</h1>
      <p>Current time: <strong>{currentTime}</strong></p>
      <Counter />
      <FocusInput />
      <ThemeProvider>
        <ThemeDisplay />
      </ThemeProvider>
    </main>
  );
}

export default App;
