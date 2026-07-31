import React, { useState, useMemo } from 'react';
import { Calculator } from 'lucide-react';

export default function LogCalculator() {
  const [base, setBase] = useState('10');
  const [num, setNum] = useState('');

  const result = useMemo(() => {
    const b = parseFloat(base);
    const x = parseFloat(num);

    if (isNaN(b) || isNaN(x) || b <= 0 || b === 1 || x <= 0) return null;

    const logVal = Math.log(x) / Math.log(b);
    return logVal;
  }, [base, num]);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Calculator className="w-5 h-5 text-blue-600" /> Logarithm Calculator
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Base (b)</label>
              <input type="number" className="block w-full px-4 py-3 border border-gray-300 rounded-xl" value={base} onChange={e => setBase(e.target.value)} placeholder="e.g. 10 or 2.718" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Number (x)</label>
              <input type="number" className="block w-full px-4 py-3 border border-gray-300 rounded-xl" value={num} onChange={e => setNum(e.target.value)} placeholder="Enter x" />
            </div>
            <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl" onClick={() => {setBase('10'); setNum('');}}>Clear</button>
          </div>
        </div>

        <div className="bg-blue-600 text-white p-8 rounded-2xl flex flex-col justify-center items-center text-center shadow-lg min-h-[300px]">
          <p className="text-blue-200 font-medium uppercase tracking-wider text-sm mb-2">Result: log_b(x)</p>
          {result !== null ? (
            <div className="text-5xl font-extrabold tracking-tight mb-2 break-all">
              {result.toFixed(6)}
            </div>
          ) : (
            <p className="text-blue-100 mt-4">Enter a valid positive base (≠1) and positive number</p>
          )}
        </div>
      </div>
    </div>
  );
}
