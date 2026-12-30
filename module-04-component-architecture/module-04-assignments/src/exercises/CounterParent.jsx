import { useState } from "react";

const Display = ({ count }) => {
  return <p>Current number: <strong>{count}</strong></p>;
};

const IncrementButton = ({ onIncrement }) => {
  return (
    <button type="button" onClick={onIncrement}>
      Increment
    </button>
  );
};

const CounterParent = () => {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount((prev) => prev + 1);
  };

  return (
    <section>
      <h2>Lifted Counter</h2>
      <Display count={count} />
      <IncrementButton onIncrement={handleIncrement} />
    </section>
  );
};

export default CounterParent;
