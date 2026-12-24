const names = ['alice', 'bob', 'carol'];

// Return a new array with names capitalized
const capitalized = names.map(
  (name) => name.charAt(0).toUpperCase() + name.slice(1).toLowerCase()
);

console.log(capitalized); // ['Alice', 'Bob', 'Carol']

export default function App() {
  return (
    <main>
      <p>{capitalized.join(', ')}</p>
    </main>
  );
}
