import React, { useState, useMemo } from 'react';
import { Rocket } from 'lucide-react';

export default function VelocityCalculator() {
  const [v, setV] = useState('');
  const [d, setD] = useState('');
  const [t, setT] = useState('');

  const result = useMemo(() => {
    let vars = {
      v: v !== '' ? parseFloat(v) : null,
      d: d !== '' ? parseFloat(d) : null,
      t: t !== '' ? parseFloat(t) : null,
    };

    const knowns = Object.values(vars).filter(val => val !== null).length;
    if (knowns !== 2) return null;

    if (vars.v === null && vars.d !== null && vars.t !== null && vars.t !== 0) {
      return { type: 'Velocity', value: vars.d / vars.t, unit: 'm/s' };
    }
    if (vars.d === null && vars.v !== null && vars.t !== null) {
      return { type: 'Distance', value: vars.v * vars.t, unit: 'm' };
    }
    if (vars.t === null && vars.v !== null && vars.d !== null && vars.v !== 0) {
      return { type: 'Time', value: vars.d / vars.v, unit: 's' };
    }
    
    return null;
  }, [v, d, t]);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Rocket className="w-5 h-5 text-blue-600" /> Velocity Formula (v = d/t)
          </h2>
          <p className="text-sm text-gray-500 mb-4">Enter 2 values to calculate the 3rd.</p>
          <div className="space-y-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Velocity (v) [m/s]</label><input type="number" className="w-full px-4 py-2 border rounded-xl" value={v} onChange={e => setV(e.target.value)} /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Distance (d) [m]</label><input type="number" className="w-full px-4 py-2 border rounded-xl" value={d} onChange={e => setD(e.target.value)} /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Time (t) [s]</label><input type="number" className="w-full px-4 py-2 border rounded-xl" value={t} onChange={e => setT(e.target.value)} /></div>
            <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl" onClick={() => {setV(''); setD(''); setT('');}}>Clear</button>
          </div>
        </div>

        <div className="bg-blue-600 text-white p-8 rounded-2xl flex flex-col justify-center items-center text-center shadow-lg min-h-[300px]">
          <p className="text-blue-200 font-medium uppercase tracking-wider text-sm mb-2">Calculation Result</p>
          {result ? (
            <>
               <div className="text-5xl font-extrabold tracking-tight mb-2">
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
