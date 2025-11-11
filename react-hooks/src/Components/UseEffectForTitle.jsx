import { useState, useEffect } from "react";

function UseEffectForTitle() {
  // Step 1: Declare state variable and updater function
  const [count, setCount] = useState(0); // initial value 0

  // Step 2: Function to increase click count
  const increaseCount = () => {
    setCount(count + 1);
  };

  // Step 3: useEffect - runs once when component is first mounted
  useEffect(() => {
    alert("Component is mounted");
  }, []); // Empty array ensures it runs only once

  // Step 4: useEffect - runs every time count changes
  useEffect(() => {
    document.title = `Clicked ${count} times`;
  }, [count]);

  // Step 5: Return UI layout
  return (
    <div className="useeffect-container">
      <h1>useEffect Example</h1>
      <button onClick={increaseCount}>Click Me</button>
      <p>You clicked {count} times</p>
    </div>
  );
}

export default UseEffectForTitle;
