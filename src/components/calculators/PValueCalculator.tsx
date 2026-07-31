import React, { useState, useMemo } from 'react';
import { BarChart2 } from 'lucide-react';

export default function PValueCalculator() {
  const [zScore, setZScore] = useState('');

  // Approximation for standard normal CDF (accuracy ~1e-7)
  const normalCDF = (z: number) => {
    const t = 1 / (1 + 0.2316419 * Math.abs(z));
    const d = 0.3989423 * Math.exp(-z * z / 2);
    const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
    return z > 0 ? 1 - p : p;
  };

  const results = useMemo(() => {
    const z = parseFloat(zScore);
    if (isNaN(z)) return null;

    const leftTailed = normalCDF(z);
    const rightTailed = 1 - leftTailed;
    const twoTailed = 2 * Math.min(leftTailed, rightTailed);

    return { leftTailed, rightTailed, twoTailed };
  }, [zScore]);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <BarChart2 className="w-5 h-5 text-blue-600" /> P-Value from Z-Score
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Z-Score</label>
              <input type="number" className="block w-full px-4 py-3 border border-gray-300 rounded-xl" value={zScore} onChange={e => setZScore(e.target.value)} placeholder="e.g. 1.96" />
            </div>
            <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl" onClick={() => setZScore('')}>Clear</button>
          </div>
        </div>

        <div className="bg-blue-600 text-white p-8 rounded-2xl flex flex-col justify-center shadow-lg min-h-[300px]">
          <p className="text-blue-200 font-medium uppercase tracking-wider text-sm mb-6 text-center">P-Value Results</p>
          {results ? (
            <div className="space-y-6">
              <div>
                <p className="text-sm text-blue-200">Left-Tailed P-value (P(X &lt; Z))</p>
                <p className="text-3xl font-bold">{results.leftTailed.toFixed(5)}</p>
              </div>
              <div>
                <p className="text-sm text-blue-200">Right-Tailed P-value (P(X &gt; Z))</p>
                <p className="text-3xl font-bold">{results.rightTailed.toFixed(5)}</p>
              </div>
              <div>
                <p className="text-sm text-blue-200">Two-Tailed P-value</p>
                <p className="text-3xl font-bold">{results.twoTailed.toFixed(5)}</p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center text-center">
              <p className="text-blue-200">Enter a valid Z-score</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
