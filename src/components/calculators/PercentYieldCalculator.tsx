import React, { useState, useMemo } from 'react';
import { FlaskConical } from 'lucide-react';

export default function PercentYieldCalculator() {
  const [actual, setActual] = useState('');
  const [theoretical, setTheoretical] = useState('');

  const result = useMemo(() => {
    const a = parseFloat(actual);
    const t = parseFloat(theoretical);

    if (isNaN(a) || isNaN(t) || t === 0) return null;

    return (a / t) * 100;
  }, [actual, theoretical]);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <FlaskConical className="w-5 h-5 text-blue-600" /> Percent Yield Calculator
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Actual Yield (g or mol)</label>
              <input type="number" className="block w-full px-4 py-3 border border-gray-300 rounded-xl" value={actual} onChange={e => setActual(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Theoretical Yield (g or mol)</label>
              <input type="number" className="block w-full px-4 py-3 border border-gray-300 rounded-xl" value={theoretical} onChange={e => setTheoretical(e.target.value)} />
            </div>
            <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl" onClick={() => {setActual(''); setTheoretical('');}}>Clear</button>
          </div>
        </div>

        <div className="bg-blue-600 text-white p-8 rounded-2xl flex flex-col justify-center items-center text-center shadow-lg min-h-[300px]">
          <p className="text-blue-200 font-medium uppercase tracking-wider text-sm mb-2">Percent Yield</p>
          {result !== null ? (
            <div className="text-5xl font-extrabold tracking-tight mb-2 break-all">
              {result.toFixed(2)} <span className="text-2xl font-normal text-blue-200">%</span>
            </div>
          ) : (
            <p className="text-blue-100 mt-4">Enter Actual and Theoretical Yields</p>
          )}
        </div>
      </div>
    </div>
  );
}
