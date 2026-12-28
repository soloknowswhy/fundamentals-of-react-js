import { useRef } from "react";

const FocusInput = () => {
  const inputRef = useRef(null);

  const handleFocus = () => {
    inputRef.current?.focus();
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="text"
        placeholder="Click Focus to place cursor here"
      />
      <button type="button" onClick={handleFocus}>
        Focus
      </button>
    </div>
  );
};

export default FocusInput;
