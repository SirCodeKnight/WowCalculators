import React, { useState, useMemo } from 'react';
import { BarChart2 } from 'lucide-react';

export default function ZScoreCalculator() {
  const [x, setX] = useState('');
  const [mean, setMean] = useState('');
  const [sd, setSd] = useState('');

  const result = useMemo(() => {
    const numX = parseFloat(x);
    const numMean = parseFloat(mean);
    const numSd = parseFloat(sd);

    if (isNaN(numX) || isNaN(numMean) || isNaN(numSd) || numSd === 0) return null;

    const z = (numX - numMean) / numSd;
    return z;
  }, [x, mean, sd]);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <BarChart2 className="w-5 h-5 text-blue-600" /> Z-Score Formula (z = (x - μ) / σ)
          </h2>
          <div className="space-y-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Raw Score (x)</label><input type="number" className="w-full px-4 py-2 border rounded-xl" value={x} onChange={e => setX(e.target.value)} /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Population Mean (μ)</label><input type="number" className="w-full px-4 py-2 border rounded-xl" value={mean} onChange={e => setMean(e.target.value)} /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Standard Deviation (σ)</label><input type="number" className="w-full px-4 py-2 border rounded-xl" value={sd} onChange={e => setSd(e.target.value)} /></div>
            <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl" onClick={() => {setX(''); setMean(''); setSd('');}}>Clear</button>
          </div>
        </div>

        <div className="bg-blue-600 text-white p-8 rounded-2xl flex flex-col justify-center items-center text-center shadow-lg min-h-[300px]">
          <p className="text-blue-200 font-medium uppercase tracking-wider text-sm mb-2">Z-Score Result</p>
          {result !== null ? (
             <div className="text-5xl font-extrabold tracking-tight mb-2 break-all">
               {result.toFixed(4)}
             </div>
          ) : (
            <p className="text-blue-100 mt-4">Provide x, μ, and a non-zero σ</p>
          )}
        </div>
      </div>
    </div>
  );
}
