import React, { useState, useMemo } from 'react';
import { FlaskConical } from 'lucide-react';

export default function MoleCalculator() {
  const [val, setVal] = useState('');
  const [mm, setMm] = useState('');
  const [type, setType] = useState('moles_to_mass');

  const result = useMemo(() => {
    const v = parseFloat(val);
    const m = parseFloat(mm); // Molar mass
    const NA = 6.022e23;

    if (isNaN(v)) return null;

    if (type === 'moles_to_mass') {
      if (isNaN(m) || m <= 0) return null;
      return { val: v * m, unit: 'g' };
    }
    if (type === 'mass_to_moles') {
      if (isNaN(m) || m <= 0) return null;
      return { val: v / m, unit: 'mol' };
    }
    if (type === 'moles_to_particles') {
      return { val: v * NA, unit: 'particles/atoms/molecules' };
    }
    if (type === 'particles_to_moles') {
      return { val: v / NA, unit: 'mol' };
    }
    return null;
  }, [val, mm, type]);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <FlaskConical className="w-5 h-5 text-blue-600" /> Mole Calculator
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Calculation Type</label>
              <select className="block w-full px-4 py-3 border border-gray-300 rounded-xl bg-white" value={type} onChange={e => setType(e.target.value)}>
                <option value="moles_to_mass">Moles ➔ Mass (g)</option>
                <option value="mass_to_moles">Mass (g) ➔ Moles</option>
                <option value="moles_to_particles">Moles ➔ Particles</option>
                <option value="particles_to_moles">Particles ➔ Moles</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Given Value</label>
              <input type="number" className="block w-full px-4 py-3 border border-gray-300 rounded-xl" value={val} onChange={e => setVal(e.target.value)} />
            </div>
            {(type === 'moles_to_mass' || type === 'mass_to_moles') && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Molar Mass (g/mol)</label>
                <input type="number" className="block w-full px-4 py-3 border border-gray-300 rounded-xl" value={mm} onChange={e => setMm(e.target.value)} />
              </div>
            )}
          </div>
        </div>

        <div className="bg-blue-600 text-white p-8 rounded-2xl flex flex-col justify-center items-center text-center shadow-lg min-h-[300px]">
          <p className="text-blue-200 font-medium uppercase tracking-wider text-sm mb-2">Converted Result</p>
          {result !== null ? (
            <div className="text-4xl font-extrabold tracking-tight mb-2 break-all">
              {result.val.toPrecision(5)} <span className="text-xl font-normal text-blue-200 block mt-2">{result.unit}</span>
            </div>
          ) : (
            <p className="text-blue-100 mt-4">Provide valid inputs and Molar Mass if required</p>
          )}
        </div>
      </div>
    </div>
  );
}
