import { useState } from "react";

const MyButton = () => {
  const [count, setCount] = useState(0);
  // It returns two things:
  // variable and a function

  const handleIncrement = () => {
    setCount(count + 1);
  };

  const handleDecrement = () => {
    setCount(count - 1);
  };

  return (
    <>
      <h2>Button Clicked {count} times</h2>
      <div className="flex items-center gap-3">
        <button
          onClick={handleIncrement}
          type="button"
          className="cursor-pointer rounded-lg bg-blue-500 px-5 py-2.5 font-medium text-white shadow-sm transition hover:bg-blue-600 focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:outline-none active:bg-blue-700"
        >
          Increment
        </button>
        <button
          onClick={handleDecrement}
          type="button"
          className="cursor-pointer rounded-lg bg-red-500 px-5 py-2.5 font-medium text-white shadow-sm transition hover:bg-red-600 focus:ring-2 focus:ring-red-400 focus:ring-offset-2 focus:outline-none active:bg-red-700"
        >
          Decrement
        </button>
      </div>
    </>
  );
};

export default MyButton;