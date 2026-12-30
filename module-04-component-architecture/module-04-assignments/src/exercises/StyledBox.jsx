import styles from "./StyledBox.module.css";

const StyledBox = () => {
  const inlineStyle = {
    backgroundColor: "#fef3c7",
    borderStyle: "dashed",
  };

  return (
    <div className={styles.box} style={inlineStyle}>
      Combined CSS Module (.box) + inline style
    </div>
  );
};

export default StyledBox;
