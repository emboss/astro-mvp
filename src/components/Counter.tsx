import { useState } from 'react';

interface CounterProps {
  initialValue?: number;
}

export default function Counter({ initialValue = 0 }: CounterProps) {
  const [count, setCount] = useState<number>(initialValue);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(initialValue);

  return (
    <div className="flex flex-col items-center justify-center gap-4 p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
      <h3 className="text-2xl font-bold text-gray-800">Interactive Counter</h3>
      <p className="text-gray-600">A simple React component showcasing state management</p>

      <div className="text-5xl font-bold text-blue-600 tabular-nums min-w-24 text-center">
        {count}
      </div>

      <div className="flex gap-2">
        <button
          onClick={decrement}
          className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition-colors"
        >
          −
        </button>
        <button
          onClick={reset}
          className="px-6 py-2 bg-gray-500 hover:bg-gray-600 text-white font-semibold rounded-lg transition-colors"
        >
          Reset
        </button>
        <button
          onClick={increment}
          className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-colors"
        >
          +
        </button>
      </div>

      <p className="text-sm text-gray-500 mt-4">
        This component only loads JavaScript where needed—the rest of the site is pure HTML & CSS.
      </p>
    </div>
  );
}
