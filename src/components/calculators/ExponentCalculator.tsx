import React, { useState, useMemo } from 'react';
import { Calculator } from 'lucide-react';

export default function ExponentCalculator() {
  const [base, setBase] = useState('');
  const [exp, setExp] = useState('');

  const result = useMemo(() => {
    const b = parseFloat(base);
    const e = parseFloat(exp);

    if (isNaN(b) || isNaN(e)) return null;

    const res = Math.pow(b, e);
    return res;
  }, [base, exp]);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Calculator className="w-5 h-5 text-blue-600" /> Exponent (xʸ)
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Base (x)</label>
              <input type="number" className="block w-full px-4 py-3 border border-gray-300 rounded-xl" value={base} onChange={e => setBase(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Exponent (y)</label>
              <input type="number" className="block w-full px-4 py-3 border border-gray-300 rounded-xl" value={exp} onChange={e => setExp(e.target.value)} />
            </div>
            <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl" onClick={() => {setBase(''); setExp('');}}>Clear</button>
          </div>
        </div>

        <div className="bg-blue-600 text-white p-8 rounded-2xl flex flex-col justify-center items-center text-center shadow-lg min-h-[300px]">
          <p className="text-blue-200 font-medium uppercase tracking-wider text-sm mb-2">Result</p>
          {result !== null ? (
            <div className="text-5xl font-extrabold tracking-tight mb-2 break-all">
              {result.toLocaleString('fullwide', { maximumFractionDigits: 10 })}
            </div>
          ) : (
            <p className="text-blue-100 mt-4">Enter a base and exponent</p>
          )}
        </div>
      </div>
    </div>
  );
}
