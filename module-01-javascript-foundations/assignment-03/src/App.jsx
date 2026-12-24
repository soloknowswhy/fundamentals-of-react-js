const calculate = (a, b) => {
  const add = a + b;
  const subtract = a - b;
  const multiply = a * b;
  const divide = b !== 0 ? a / b : null;

  return [add, subtract, multiply, divide];
};

const a = 6;
const b = 8;
const [add, subtract, multiply, divide] = calculate(a, b);

console.log(`${a} * ${b} = ${multiply}`);

export default function App() {
  return (
    <main>
      <p>{a} * {b} = {multiply}</p>
      <p>Add: {add} | Subtract: {subtract} | Divide: {divide}</p>
    </main>
  );
}
