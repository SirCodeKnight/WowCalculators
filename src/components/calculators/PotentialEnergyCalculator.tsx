import React, { useState, useMemo } from 'react';
import { Zap } from 'lucide-react';

export default function PotentialEnergyCalculator() {
  const [pe, setPe] = useState('');
  const [m, setM] = useState('');
  const [h, setH] = useState('');
  const [g, setG] = useState('9.81');

  const result = useMemo(() => {
    let vars = {
      pe: pe !== '' ? parseFloat(pe) : null,
      m: m !== '' ? parseFloat(m) : null,
      h: h !== '' ? parseFloat(h) : null,
      g: g !== '' ? parseFloat(g) : null,
    };

    if (vars.g === null) return null; // Gravity must be provided

    const coreVars = [vars.pe, vars.m, vars.h];
    const knowns = coreVars.filter(val => val !== null).length;
    if (knowns !== 2) return null;

    if (vars.pe === null && vars.m !== null && vars.h !== null) {
      return { type: 'Potential Energy', value: vars.m * vars.g * vars.h, unit: 'Joules' };
    }
    if (vars.m === null && vars.pe !== null && vars.h !== null && vars.h !== 0 && vars.g !== 0) {
      return { type: 'Mass', value: vars.pe / (vars.g * vars.h), unit: 'kg' };
    }
    if (vars.h === null && vars.pe !== null && vars.m !== null && vars.m !== 0 && vars.g !== 0) {
      return { type: 'Height', value: vars.pe / (vars.m * vars.g), unit: 'm' };
    }
    
    return null;
  }, [pe, m, h, g]);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Zap className="w-5 h-5 text-blue-600" /> Potential Energy (PE = mgh)
          </h2>
          <p className="text-sm text-gray-500 mb-4">Enter 2 core values to calculate the 3rd.</p>
          <div className="space-y-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Potential Energy (PE) [Joules]</label><input type="number" className="w-full px-4 py-2 border rounded-xl" value={pe} onChange={e => setPe(e.target.value)} /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Mass (m) [kg]</label><input type="number" className="w-full px-4 py-2 border rounded-xl" value={m} onChange={e => setM(e.target.value)} /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Height (h) [m]</label><input type="number" className="w-full px-4 py-2 border rounded-xl" value={h} onChange={e => setH(e.target.value)} /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Gravity (g) [m/s²] (Default: 9.81)</label><input type="number" className="w-full px-4 py-2 border rounded-xl bg-gray-50" value={g} onChange={e => setG(e.target.value)} /></div>
            <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl" onClick={() => {setPe(''); setM(''); setH(''); setG('9.81');}}>Clear</button>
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
            <p className="text-blue-100 mt-4">Provide exactly two inputs from PE, m, h</p>
          )}
        </div>
      </div>
    </div>
  );
}
