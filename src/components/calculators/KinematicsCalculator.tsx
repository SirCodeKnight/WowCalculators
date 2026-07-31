import React, { useState, useMemo } from 'react';
import { Rocket } from 'lucide-react';

export default function KinematicsCalculator() {
  const [vi, setVi] = useState('');
  const [vf, setVf] = useState('');
  const [a, setA] = useState('');
  const [t, setT] = useState('');
  const [d, setD] = useState('');

  const results = useMemo(() => {
    let vars = {
      vi: vi !== '' ? parseFloat(vi) : null,
      vf: vf !== '' ? parseFloat(vf) : null,
      a: a !== '' ? parseFloat(a) : null,
      t: t !== '' ? parseFloat(t) : null,
      d: d !== '' ? parseFloat(d) : null,
    };

    let solved = { ...vars };
    
    // We need at least 3 knowns to solve kinematics
    const knowns = Object.values(vars).filter(v => v !== null).length;
    if (knowns < 3) return null;

    try {
      // Equation 1: vf = vi + at
      if (vars.vi !== null && vars.a !== null && vars.t !== null && vars.vf === null) solved.vf = vars.vi + (vars.a * vars.t);
      if (vars.vf !== null && vars.a !== null && vars.t !== null && vars.vi === null) solved.vi = vars.vf - (vars.a * vars.t);
      if (vars.vf !== null && vars.vi !== null && vars.t !== null && vars.a === null && vars.t !== 0) solved.a = (vars.vf - vars.vi) / vars.t;
      if (vars.vf !== null && vars.vi !== null && vars.a !== null && vars.t === null && vars.a !== 0) solved.t = (vars.vf - vars.vi) / vars.a;

      // Equation 2: d = vi*t + 0.5*a*t^2
      if (vars.vi !== null && vars.t !== null && vars.a !== null && vars.d === null) solved.d = (vars.vi * vars.t) + (0.5 * vars.a * Math.pow(vars.t, 2));
      
      // Equation 3: vf^2 = vi^2 + 2ad
      if (vars.vi !== null && vars.a !== null && vars.d !== null && vars.vf === null) solved.vf = Math.sqrt(Math.pow(vars.vi, 2) + (2 * vars.a * vars.d));
      if (vars.vf !== null && vars.a !== null && vars.d !== null && vars.vi === null) solved.vi = Math.sqrt(Math.pow(vars.vf, 2) - (2 * vars.a * vars.d));
      
      // Equation 4: d = ((vi + vf)/2) * t
      if (vars.vi !== null && vars.vf !== null && vars.t !== null && vars.d === null) solved.d = ((vars.vi + vars.vf) / 2) * vars.t;
      
      return solved;
    } catch {
      return null;
    }
  }, [vi, vf, a, t, d]);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Rocket className="w-5 h-5 text-blue-600" /> Kinematics Input
          </h2>
          <p className="text-sm text-gray-500 mb-4">Enter exactly 3 values to solve for the rest.</p>
          <div className="space-y-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Initial Velocity (v_i) [m/s]</label><input type="number" className="w-full px-4 py-2 border rounded-xl" value={vi} onChange={e => setVi(e.target.value)} /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Final Velocity (v_f) [m/s]</label><input type="number" className="w-full px-4 py-2 border rounded-xl" value={vf} onChange={e => setVf(e.target.value)} /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Acceleration (a) [m/s²]</label><input type="number" className="w-full px-4 py-2 border rounded-xl" value={a} onChange={e => setA(e.target.value)} /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Time (t) [s]</label><input type="number" className="w-full px-4 py-2 border rounded-xl" value={t} onChange={e => setT(e.target.value)} /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Displacement (d) [m]</label><input type="number" className="w-full px-4 py-2 border rounded-xl" value={d} onChange={e => setD(e.target.value)} /></div>
            <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl" onClick={() => {setVi(''); setVf(''); setA(''); setT(''); setD('');}}>Clear</button>
          </div>
        </div>

        <div className="bg-blue-600 text-white p-8 rounded-2xl flex flex-col shadow-lg">
          <p className="text-blue-200 font-medium uppercase tracking-wider text-sm mb-6 text-center">Solved Variables</p>
          {results ? (
            <div className="space-y-4 text-lg">
               <div className="flex justify-between border-b border-blue-400 pb-2"><span>Initial Velocity (v_i):</span> <span className="font-bold">{results.vi?.toFixed(2) ?? '-'} m/s</span></div>
               <div className="flex justify-between border-b border-blue-400 pb-2"><span>Final Velocity (v_f):</span> <span className="font-bold">{results.vf?.toFixed(2) ?? '-'} m/s</span></div>
               <div className="flex justify-between border-b border-blue-400 pb-2"><span>Acceleration (a):</span> <span className="font-bold">{results.a?.toFixed(2) ?? '-'} m/s²</span></div>
               <div className="flex justify-between border-b border-blue-400 pb-2"><span>Time (t):</span> <span className="font-bold">{results.t?.toFixed(2) ?? '-'} s</span></div>
               <div className="flex justify-between border-b border-blue-400 pb-2"><span>Displacement (d):</span> <span className="font-bold">{results.d?.toFixed(2) ?? '-'} m</span></div>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center text-center">
              <p className="text-blue-200">Enter at least 3 known variables to calculate the remaining kinematics.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
