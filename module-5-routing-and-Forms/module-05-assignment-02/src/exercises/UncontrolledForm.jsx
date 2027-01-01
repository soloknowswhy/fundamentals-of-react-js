import { useRef, useState } from "react";

const UncontrolledForm = () => {
  const inputRef = useRef(null);
  const [displayValue, setDisplayValue] = useState("");
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const handleShowValue = () => {
    const currentValue = inputRef.current?.value.trim() ?? "";
    setDisplayValue(currentValue);
    setHasSubmitted(true);
  };

  return (
    <section>
      <h2>Uncontrolled Form</h2>
      <label htmlFor="uncontrolled-input">Input value</label>
      <input
        id="uncontrolled-input"
        type="text"
        ref={inputRef}
        placeholder="Type something..."
      />
      <button type="button" onClick={handleShowValue}>
        Show Value
      </button>

      {hasSubmitted && (
        <p>{displayValue ? displayValue : "Nothing to display"}</p>
      )}
    </section>
  );
};

export default UncontrolledForm;
