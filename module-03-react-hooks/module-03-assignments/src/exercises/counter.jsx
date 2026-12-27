import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button type="button" onClick={() => setCount((prev) => prev + 1)}>
        + Increase
      </button>
      <button type="button" onClick={() => setCount((prev) => prev - 1)}>
        - Decrease
      </button>
    </div>
  );
};

export default Counter;
