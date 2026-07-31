import React, { useState, useMemo } from 'react';
import { FlaskConical } from 'lucide-react';

const atomicWeights: Record<string, number> = {
  "H": 1.008, "He": 4.0026, "Li": 6.94, "Be": 9.0122, "B": 10.81, "C": 12.011, "N": 14.007,
  "O": 15.999, "F": 18.998, "Ne": 20.180, "Na": 22.990, "Mg": 24.305, "Al": 26.982,
  "Si": 28.085, "P": 30.974, "S": 32.06, "Cl": 35.45, "K": 39.098, "Ca": 40.078,
  "Fe": 55.845, "Cu": 63.546, "Zn": 65.38, "Br": 79.904, "Ag": 107.87, "I": 126.90,
  "Au": 196.97, "Pb": 207.2
};

export default function MolarMassCalculator() {
  const [formula, setFormula] = useState('');

  const result = useMemo(() => {
    if (!formula.trim()) return null;

    let totalMass = 0;
    try {
      const regex = /([A-Z][a-z]*)(\d*)/g;
      let match;
      while ((match = regex.exec(formula)) !== null) {
        const element = match[1];
        const count = match[2] === '' ? 1 : parseInt(match[2]);
        
        if (!atomicWeights[element]) return { error: `Unknown element: ${element}` };
        totalMass += atomicWeights[element] * count;
      }
      if (totalMass === 0) return { error: 'Invalid formula' };
      return { mass: totalMass };
    } catch {
      return { error: 'Parse error' };
    }
  }, [formula]);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <FlaskConical className="w-5 h-5 text-blue-600" /> Molar Mass Calculator
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Chemical Formula (e.g. H2O, C6H12O6)</label>
              <input type="text" className="block w-full px-4 py-3 border border-gray-300 rounded-xl" value={formula} onChange={e => setFormula(e.target.value)} placeholder="H2O" />
              <p className="text-xs text-gray-400 mt-2">Note: Supports common elements (H, C, N, O, Na, Mg, S, Cl, Fe, Cu, etc). Case-sensitive.</p>
            </div>
            <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl" onClick={() => setFormula('')}>Clear</button>
          </div>
        </div>

        <div className="bg-blue-600 text-white p-8 rounded-2xl flex flex-col justify-center items-center text-center shadow-lg min-h-[300px]">
          <p className="text-blue-200 font-medium uppercase tracking-wider text-sm mb-2">Molar Mass</p>
          {result ? (
            result.error ? (
               <p className="text-red-300 font-semibold text-lg">{result.error}</p>
            ) : (
               <div className="text-5xl font-extrabold tracking-tight mb-2 break-all">
                 {result.mass?.toFixed(3)} <span className="text-2xl font-normal text-blue-200">g/mol</span>
               </div>
            )
          ) : (
            <p className="text-blue-100 mt-4">Enter a valid chemical formula</p>
          )}
        </div>
      </div>
    </div>
  );
}
