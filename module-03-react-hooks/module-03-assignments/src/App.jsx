import Counter from "./exercises/counter.jsx";
import FocusInput from "./exercises/focusInput.jsx";
import { ThemeProvider } from "./exercises/ThemeContext.jsx";
import ThemeDisplay from "./exercises/ThemeDisplay.jsx";
import "./App.css";

function App() {
  return (
    <main>
      <h1>Module 03 - Assignments</h1>
      <Counter />
      <FocusInput />
      <ThemeProvider>
        <ThemeDisplay />
      </ThemeProvider>
    </main>
  );
}

export default App;
