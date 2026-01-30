import { useState, useRef, useEffect } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [inputValue, setInputValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  const handleSetValue = () => {
    const num = parseInt(inputValue);
    if (!isNaN(num)) setCount(num);
    setInputValue("");
    inputRef.current?.focus();
  };

  return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
        <h1 className="text-4xl font-bold mb-6">React Counter</h1>
        <h2 className="text-6xl mb-6">{count}</h2>

        <div className="flex space-x-4 mb-6">
          <button
            className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            onClick={() => setCount(count + 1)}
          >
            +
          </button>
          <button
            className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            onClick={() => setCount(count - 1)}
          >
            -
          </button>
          <button
            className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            onClick={() => setCount(0)}
          >
            Reset
          </button>
        </div>
        <div className="flex space-x-2">
          <input
            type="number"
            ref={inputRef}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="px-4 py-2 border rounded w-40"
            placeholder="Set value"
          />
          <button
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            onClick={handleSetValue}
          >
            Set
          </button>
      </div>
      <div>
      </div>
      </div>
      
  );
}

export default App;
