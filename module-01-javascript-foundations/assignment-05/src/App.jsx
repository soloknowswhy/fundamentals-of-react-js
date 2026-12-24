const users = [
  { name: 'Anna', active: true },
  { name: 'Tom', active: false },
  { name: 'Luna', active: true },
];

// Return only users who are active
const activeUsers = users.filter((user) => user.active);

console.log(activeUsers);
// [{ name: 'Anna', active: true }, { name: 'Luna', active: true }]

export default function App() {
  const formattedActiveUsers = activeUsers
    .map((user) => `{ name: '${user.name}', active: ${user.active} }`)
    .join(', ');

  return (
    <main>
      <pre>{formattedActiveUsers}</pre>
    </main>
  );
}
