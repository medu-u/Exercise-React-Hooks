import { useState } from "react";

function IncreaseDecreaseCount() {
  // Step 1: Declare state variable
  const [count, setCount] = useState(0);

  // Step 2: Define button functions
  const increase = () => setCount(count + 1);
  const decrease = () => setCount(count - 1);
  const reset = () => setCount(0);

  // Step 3: Return JSX layout
  return (
    <div className="counter-container">
      <h1>Increase / Decrease Counter</h1>
      <div className="display">Count: {count}</div>

      <div className="btn-group">
        <button onClick={increase}>Increase</button>
        <button onClick={decrease}>Decrease</button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
}

export default IncreaseDecreaseCount;

// import { useState } from "react";

// function IncreaseDecreaseCount() {
//   // Declare state variable
//   const [count, setCount] = useState(0);

//   // Handlers for button clicks
//   const increaseCount = () => setCount(count + 1);
//   const decreaseCount = () => setCount(count - 1);
//   const resetCount = () => setCount(0);

//   return (
//     <div className="increase-decrease-counter">
//       <h2>Increase / Decrease Counter</h2>
//       <div className="count-display">Count: {count}</div>

//       <div className="button-group">
//         <button onClick={increaseCount}>Increase</button>
//         <button onClick={decreaseCount}>Decrease</button>
//         <button onClick={resetCount}>Reset</button>
//       </div>
//     </div>
//   );
// }

// export default IncreaseDecreaseCount;
