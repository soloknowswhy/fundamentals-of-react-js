import { useState } from "react";

const ToggleButton = () => {
  const [isOn, setIsOn] = useState(false);

  const handleToggle = () => {
    setIsOn((prev) => !prev);
  };

  return (
    <button type="button" onClick={handleToggle}>
      {isOn ? "ON" : "OFF"}
    </button>
  );
};

export default ToggleButton;
