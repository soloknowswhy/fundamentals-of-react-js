const animals = ['dog', 'cat', 'dog', 'bird', 'cat', 'dog'];

// Count how many times each animal appears
const count = animals.reduce((acc, animal) => {
  acc[animal] = (acc[animal] || 0) + 1;
  return acc;
}, {});

console.log(count); // { dog: 3, cat: 2, bird: 1 }

export default function App() {
  const formattedCount = `{ ${Object.entries(count)
    .map(([animal, total]) => `${animal}: ${total}`)
    .join(', ')} }`;

  return (
    <main>
      <pre>{formattedCount}</pre>
    </main>
  );
}
