import styles from "../styles/TodoItem.module.css";

const TodoItem = ({ task, onToggle, onRemove }) => {
  return (
    <li className={styles.item}>
      <label className={styles.content}>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <span className={task.completed ? styles.completed : ""}>
          {task.text}
        </span>
      </label>
      <button
        type="button"
        className={styles.removeBtn}
        onClick={() => onRemove(task.id)}
      >
        Remove
      </button>
    </li>
  );
};

export default TodoItem;
