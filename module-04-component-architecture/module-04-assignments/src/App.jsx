import { useState } from "react";
import Parent from "./exercises/Parent.jsx";
import AuthStatus from "./exercises/AuthStatus.jsx";
import CounterParent from "./exercises/CounterParent.jsx";
import StyledBox from "./exercises/StyledBox.jsx";
import AddTask from "./todo/components/AddTask.jsx";
import TodoList from "./todo/components/TodoList.jsx";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Review component architecture", completed: false },
  ]);

  const handleAddTask = (text) => {
    setTasks((prev) => [
      ...prev,
      { id: Date.now(), text, completed: false },
    ]);
  };

  const handleToggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleRemoveTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  return (
    <main>
      <h1>Module 04 - Assignments</h1>
      <Parent userName="Solomon Ng'ang'a" />
      <AuthStatus />
      <CounterParent />
      <StyledBox />

      <section>
        <h2>To-Do List</h2>
        <AddTask onAddTask={handleAddTask} />
        <TodoList
          tasks={tasks}
          onToggleTask={handleToggleTask}
          onRemoveTask={handleRemoveTask}
        />
      </section>
    </main>
  );
}

export default App;
