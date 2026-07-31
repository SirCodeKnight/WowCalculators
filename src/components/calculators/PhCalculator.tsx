import React, { useState, useMemo } from 'react';
import { FlaskConical } from 'lucide-react';

export default function PhCalculator() {
  const [val, setVal] = useState('');
  const [type, setType] = useState('pH');

  const results = useMemo(() => {
    const v = parseFloat(val);
    if (isNaN(v)) return null;

    let pH, pOH, hPlus, ohMinus;

    try {
      if (type === 'pH') {
        pH = v; pOH = 14 - v; hPlus = Math.pow(10, -pH); ohMinus = Math.pow(10, -pOH);
      } else if (type === 'pOH') {
        pOH = v; pH = 14 - v; hPlus = Math.pow(10, -pH); ohMinus = Math.pow(10, -pOH);
      } else if (type === '[H+]') {
        hPlus = v; pH = -Math.log10(hPlus); pOH = 14 - pH; ohMinus = Math.pow(10, -pOH);
      } else if (type === '[OH-]') {
        ohMinus = v; pOH = -Math.log10(ohMinus); pH = 14 - pOH; hPlus = Math.pow(10, -pH);
      }
      return { pH, pOH, hPlus, ohMinus };
    } catch { return null; }
  }, [val, type]);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <FlaskConical className="w-5 h-5 text-blue-600" /> pH Calculator
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Known Value Type</label>
              <select className="block w-full px-4 py-3 border border-gray-300 rounded-xl bg-white" value={type} onChange={e => setType(e.target.value)}>
                <option value="pH">pH</option>
                <option value="pOH">pOH</option>
                <option value="[H+]">[H+] Concentration (M)</option>
                <option value="[OH-]">[OH-] Concentration (M)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Value</label>
              <input type="number" className="block w-full px-4 py-3 border border-gray-300 rounded-xl" value={val} onChange={e => setVal(e.target.value)} />
            </div>
          </div>
        </div>

        <div className="bg-blue-600 text-white p-8 rounded-2xl flex flex-col justify-center shadow-lg min-h-[300px]">
          <p className="text-blue-200 font-medium uppercase tracking-wider text-sm mb-6 text-center">Chemical Properties</p>
          {results ? (
            <div className="space-y-4 text-lg">
               <div className="flex justify-between border-b border-blue-400 pb-2"><span>pH:</span> <span className="font-bold">{results.pH?.toFixed(4)}</span></div>
               <div className="flex justify-between border-b border-blue-400 pb-2"><span>pOH:</span> <span className="font-bold">{results.pOH?.toFixed(4)}</span></div>
               <div className="flex justify-between border-b border-blue-400 pb-2"><span>[H+]:</span> <span className="font-bold">{results.hPlus?.toExponential(4)} M</span></div>
               <div className="flex justify-between border-b border-blue-400 pb-2"><span>[OH-]:</span> <span className="font-bold">{results.ohMinus?.toExponential(4)} M</span></div>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center text-center">
              <p className="text-blue-200">Enter a known value to calculate the rest.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
