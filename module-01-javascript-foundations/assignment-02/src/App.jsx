const movie = { title: "Inception", year: 2010, director: "Nolan" };

const { title, year } = movie;

console.log(`The movie "${title}" was released in ${year}.`);

export default function App() {
  return (
    <main>
      <p>The movie &ldquo;{title}&rdquo; was released in {year}.</p>
    </main>
  );
}
