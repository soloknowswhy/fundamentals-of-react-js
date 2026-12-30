import TodoItem from "./TodoItem.jsx";

const TodoList = ({ tasks, onToggleTask, onRemoveTask }) => {
  if (tasks.length === 0) {
    return <p>No tasks yet. Add one above.</p>;
  }

  return (
    <ul>
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          task={task}
          onToggle={onToggleTask}
          onRemove={onRemoveTask}
        />
      ))}
    </ul>
  );
};

export default TodoList;
