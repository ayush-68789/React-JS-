import { useEffect, useState } from "react";

const App = () => {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);

  const aChange = () => {
    console.log("Value of a is changing...");
  };

  const bChange = () => {
    console.log("Value of B is changing....");
  };

  useEffect(() => {
    aChange();
    console.log("Use Effect is running");
  }, [a]); // which ever value is passed in this useEffect Array when the value of the variable changes this function runs

  useEffect(() => {
    bChange();
    console.log("Use Effect is running");
  }, [b]); // which ever value is passed in this useEffect Array when the value of the variable changes this function runs

  return (
    <div>
      <ul>
        <li>Value of A is {a}</li>
        <li>Value of B is {b}</li>
      </ul>
      <button
        onClick={() => {
          setA(a + 1);
        }}
      >
        Change A
      </button>
      <button
        onClick={() => {
          setB(b - 1);
        }}
      >
        Change B
      </button>
    </div>
  );
};

export default App;
