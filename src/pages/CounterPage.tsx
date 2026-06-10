import { useState, useEffect } from 'react';
import { Plus, Minus, RotateCcw } from 'lucide-react';
import clsx from 'clsx';

const STORAGE_KEY = 'counter-app:value';
const STEP_KEY = 'counter-app:step';

export default function CounterPage() {
  const [count, setCount] = useState<number>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? parseInt(saved, 10) : 0;
  });

  const [step, setStep] = useState<number>(() => {
    const saved = localStorage.getItem(STEP_KEY);
    return saved ? parseInt(saved, 10) : 1;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(count));
  }, [count]);

  useEffect(() => {
    localStorage.setItem(STEP_KEY, String(step));
  }, [step]);

  const increment = () => setCount((c) => c + step);
  const decrement = () => setCount((c) => c - step);
  const reset = () => setCount(0);

  const handleStepChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10);
    setStep(isNaN(val) ? 1 : Math.max(1, val));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-6">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 space-y-8">
        <header className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-gray-900">Counter App</h1>
          <p className="text-gray-500 text-sm">Click the buttons to count up or down</p>
        </header>

        <div className="flex items-center justify-center">
          <div
            className={clsx(
              'text-7xl font-extrabold tabular-nums transition-colors duration-200',
              count > 0 && 'text-emerald-600',
              count < 0 && 'text-rose-600',
              count === 0 && 'text-gray-800'
            )}
          >
            {count}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={decrement}
            className="flex items-center justify-center gap-2 py-4 rounded-xl bg-rose-500 hover:bg-rose-600 active:scale-95 transition text-white font-semibold shadow-md"
          >
            <Minus className="w-5 h-5" />
          </button>
          <button
            onClick={reset}
            className="flex items-center justify-center gap-2 py-4 rounded-xl bg-gray-200 hover:bg-gray-300 active:scale-95 transition text-gray-800 font-semibold shadow-md"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
          <button
            onClick={increment}
            className="flex items-center justify-center gap-2 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 active:scale-95 transition text-white font-semibold shadow-md"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2">
          <label htmlFor="step" className="text-sm font-medium text-gray-700">
            Step size
          </label>
          <input
            id="step"
            type="number"
            min={1}
            value={step}
            onChange={handleStepChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
          <p className="text-xs text-gray-500">
            Each click will add or subtract by {step}.
          </p>
        </div>

        <footer className="text-center text-xs text-gray-400">
          Value persists in your browser via localStorage.
        </footer>
      </div>
    </div>
  );
}
