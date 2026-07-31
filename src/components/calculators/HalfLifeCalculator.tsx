import React, { useState, useMemo } from 'react';
import { FlaskConical } from 'lucide-react';

export default function HalfLifeCalculator() {
  const [n0, setN0] = useState('');
  const [nt, setNt] = useState('');
  const [t, setT] = useState('');
  const [hl, setHl] = useState('');

  const result = useMemo(() => {
    let vars = {
      n0: n0 !== '' ? parseFloat(n0) : null,
      nt: nt !== '' ? parseFloat(nt) : null,
      t: t !== '' ? parseFloat(t) : null,
      hl: hl !== '' ? parseFloat(hl) : null,
    };

    const knowns = Object.values(vars).filter(val => val !== null).length;
    if (knowns !== 3) return null;

    if (vars.nt === null && vars.n0 !== null && vars.t !== null && vars.hl !== null) {
      return { type: 'Final Amount (N_t)', value: vars.n0 * Math.pow(0.5, vars.t / vars.hl) };
    }
    if (vars.n0 === null && vars.nt !== null && vars.t !== null && vars.hl !== null) {
      return { type: 'Initial Amount (N_0)', value: vars.nt / Math.pow(0.5, vars.t / vars.hl) };
    }
    if (vars.t === null && vars.n0 !== null && vars.nt !== null && vars.hl !== null && vars.nt !== 0 && vars.n0 !== 0) {
      return { type: 'Elapsed Time (t)', value: vars.hl * (Math.log(vars.nt / vars.n0) / Math.log(0.5)) };
    }
    if (vars.hl === null && vars.n0 !== null && vars.nt !== null && vars.t !== null && vars.nt !== 0 && vars.n0 !== 0) {
      return { type: 'Half-Life (t_½)', value: vars.t / (Math.log(vars.nt / vars.n0) / Math.log(0.5)) };
    }
    
    return null;
  }, [n0, nt, t, hl]);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <FlaskConical className="w-5 h-5 text-blue-600" /> Half-Life (Radioactive Decay)
          </h2>
          <p className="text-sm text-gray-500 mb-4">Enter 3 values to calculate the 4th.</p>
          <div className="space-y-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Initial Amount (N_0)</label><input type="number" className="w-full px-4 py-2 border rounded-xl" value={n0} onChange={e => setN0(e.target.value)} /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Final Amount (N_t)</label><input type="number" className="w-full px-4 py-2 border rounded-xl" value={nt} onChange={e => setNt(e.target.value)} /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Elapsed Time (t)</label><input type="number" className="w-full px-4 py-2 border rounded-xl" value={t} onChange={e => setT(e.target.value)} /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Half-Life (t_½)</label><input type="number" className="w-full px-4 py-2 border rounded-xl" value={hl} onChange={e => setHl(e.target.value)} /></div>
            <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl" onClick={() => {setN0(''); setNt(''); setT(''); setHl('');}}>Clear</button>
          </div>
        </div>

        <div className="bg-blue-600 text-white p-8 rounded-2xl flex flex-col justify-center items-center text-center shadow-lg min-h-[300px]">
          <p className="text-blue-200 font-medium uppercase tracking-wider text-sm mb-2">Result</p>
          {result ? (
            <>
               <div className="text-5xl font-extrabold tracking-tight mb-2 break-all">
                 {result.value.toPrecision(6)}
               </div>
               <p className="text-blue-100 text-sm mt-4">Solved for {result.type}</p>
            </>
          ) : (
            <p className="text-blue-100 mt-4">Provide exactly three inputs</p>
          )}
        </div>
      </div>
    </div>
  );
}
