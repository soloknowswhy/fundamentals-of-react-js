import { useTheme } from "./ThemeContext.jsx";

const ThemeDisplay = () => {
  const { theme, toggleTheme } = useTheme();

  const styles = {
    padding: "1rem",
    marginTop: "1rem",
    borderRadius: "8px",
    backgroundColor: theme === "light" ? "#f4f4f5" : "#18181b",
    color: theme === "light" ? "#18181b" : "#f4f4f5",
    border: "1px solid currentColor",
  };

  return (
    <div style={styles}>
      <p>Current theme: <strong>{theme}</strong></p>
      <button type="button" onClick={toggleTheme}>
        Switch to {theme === "light" ? "dark" : "light"}
      </button>
    </div>
  );
};

export default ThemeDisplay;
