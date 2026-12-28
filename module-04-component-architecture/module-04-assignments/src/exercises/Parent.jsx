import Child from "./Child.jsx";

const Parent = ({ userName }) => {
  return (
    <section>
      <h2>Parent Component</h2>
      <Child userName={userName} />
    </section>
  );
};

export default Parent;
