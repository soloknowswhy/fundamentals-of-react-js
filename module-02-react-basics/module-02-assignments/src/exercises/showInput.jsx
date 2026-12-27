import { useState } from "react";

function NameForm() {
  const [name, setName] = useState("");

  const handleClick = () => {
    alert(`Hello, ${name}!`);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button type="button" onClick={handleClick}>
        Show Name
      </button>
    </div>
  );
}

export default NameForm;
