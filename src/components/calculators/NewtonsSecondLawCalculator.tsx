import React, { useState, useMemo } from 'react';
import { Zap } from 'lucide-react';

export default function NewtonsSecondLawCalculator() {
  const [f, setF] = useState('');
  const [m, setM] = useState('');
  const [a, setA] = useState('');

  const result = useMemo(() => {
    let vars = {
      f: f !== '' ? parseFloat(f) : null,
      m: m !== '' ? parseFloat(m) : null,
      a: a !== '' ? parseFloat(a) : null,
    };

    const knowns = Object.values(vars).filter(val => val !== null).length;
    if (knowns !== 2) return null;

    if (vars.f === null && vars.m !== null && vars.a !== null) {
      return { type: 'Force', value: vars.m * vars.a, unit: 'Newtons (N)' };
    }
    if (vars.m === null && vars.f !== null && vars.a !== null && vars.a !== 0) {
      return { type: 'Mass', value: vars.f / vars.a, unit: 'kg' };
    }
    if (vars.a === null && vars.f !== null && vars.m !== null && vars.m !== 0) {
      return { type: 'Acceleration', value: vars.f / vars.m, unit: 'm/s²' };
    }
    
    return null;
  }, [f, m, a]);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Zap className="w-5 h-5 text-blue-600" /> Newton's 2nd Law (F = ma)
          </h2>
          <p className="text-sm text-gray-500 mb-4">Enter 2 values to calculate the 3rd.</p>
          <div className="space-y-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Force (F) [Newtons]</label><input type="number" className="w-full px-4 py-2 border rounded-xl" value={f} onChange={e => setF(e.target.value)} /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Mass (m) [kg]</label><input type="number" className="w-full px-4 py-2 border rounded-xl" value={m} onChange={e => setM(e.target.value)} /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Acceleration (a) [m/s²]</label><input type="number" className="w-full px-4 py-2 border rounded-xl" value={a} onChange={e => setA(e.target.value)} /></div>
            <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl" onClick={() => {setF(''); setM(''); setA('');}}>Clear</button>
          </div>
        </div>

        <div className="bg-blue-600 text-white p-8 rounded-2xl flex flex-col justify-center items-center text-center shadow-lg min-h-[300px]">
          <p className="text-blue-200 font-medium uppercase tracking-wider text-sm mb-2">Calculation Result</p>
          {result ? (
            <>
               <div className="text-5xl font-extrabold tracking-tight mb-2 break-all">
                 {result.value.toFixed(2)} <span className="text-2xl font-normal text-blue-200">{result.unit}</span>
               </div>
               <p className="text-blue-100 text-sm mt-4">Solved for {result.type}</p>
            </>
          ) : (
            <p className="text-blue-100 mt-4">Provide exactly two inputs</p>
          )}
        </div>
      </div>
    </div>
  );
}
