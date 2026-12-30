import Parent from "./exercises/Parent.jsx";
import AuthStatus from "./exercises/AuthStatus.jsx";
import CounterParent from "./exercises/CounterParent.jsx";
import StyledBox from "./exercises/StyledBox.jsx";
import "./App.css";

function App() {
  return (
    <main>
      <h1>Module 04 - Assignments</h1>
      <Parent userName="Solomon Ng'ang'a" />
      <AuthStatus />
      <CounterParent />
      <StyledBox />
    </main>
  );
}

export default App;
