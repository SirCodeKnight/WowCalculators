import React, { useState, useMemo } from 'react';
import { FlaskConical, Plus, Trash2 } from 'lucide-react';

const atomicWeights: Record<string, number> = {
  "H": 1.008, "C": 12.011, "N": 14.007, "O": 15.999, "Na": 22.990, "Mg": 24.305, 
  "Al": 26.982, "Si": 28.085, "P": 30.974, "S": 32.06, "Cl": 35.45, "K": 39.098, 
  "Ca": 40.078, "Fe": 55.845, "Cu": 63.546, "Zn": 65.38
};

export default function EmpiricalFormulaCalculator() {
  const [elements, setElements] = useState([{ symbol: 'C', percent: '40' }, { symbol: 'H', percent: '6.7' }, { symbol: 'O', percent: '53.3' }]);

  const updateElement = (index: number, field: string, value: string) => {
    const newEls = [...elements];
    newEls[index] = { ...newEls[index], [field]: value };
    setElements(newEls);
  };

  const addElement = () => setElements([...elements, { symbol: '', percent: '' }]);
  const removeElement = (index: number) => setElements(elements.filter((_, i) => i !== index));

  const result = useMemo(() => {
    if (elements.length === 0) return null;

    let totalPercent = 0;
    const moles = elements.map(el => {
      const p = parseFloat(el.percent);
      const w = atomicWeights[el.symbol];
      if (isNaN(p) || !w) return null;
      totalPercent += p;
      return { symbol: el.symbol, moles: p / w };
    });

    if (moles.some(m => m === null) || Math.abs(totalPercent - 100) > 2) {
      return { error: 'Ensure valid symbols (H, C, N, O etc) and total % is near 100.' };
    }

    // Find smallest mole value
    const validMoles = moles as { symbol: string, moles: number }[];
    const minMoles = Math.min(...validMoles.map(m => m.moles));

    // Divide all by smallest
    const ratios = validMoles.map(m => ({ symbol: m.symbol, ratio: m.moles / minMoles }));

    // Find multiplier to make them all close to integers (try up to 10)
    let multiplier = 1;
    for (let i = 1; i <= 10; i++) {
      const isCloseToInt = ratios.every(r => {
        const val = r.ratio * i;
        return Math.abs(val - Math.round(val)) < 0.15;
      });
      if (isCloseToInt) {
        multiplier = i;
        break;
      }
    }

    const toSuper = (str: string) => {
        const map: Record<string, string> = { '0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉' };
        return str.split('').map(c => map[c] || c).join('');
    };

    let formula = '';
    ratios.forEach(r => {
      const count = Math.round(r.ratio * multiplier);
      formula += r.symbol + (count > 1 ? toSuper(count.toString()) : '');
    });

    return { formula };
  }, [elements]);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <FlaskConical className="w-5 h-5 text-blue-600" /> Empirical Formula
          </h2>
          <div className="space-y-4">
            {elements.map((el, i) => (
              <div key={i} className="flex items-center gap-2">
                <input type="text" className="w-1/2 px-4 py-2 border rounded-xl" placeholder="Symbol (e.g. C)" value={el.symbol} onChange={e => updateElement(i, 'symbol', e.target.value)} />
                <input type="number" className="w-1/2 px-4 py-2 border rounded-xl" placeholder="% Mass" value={el.percent} onChange={e => updateElement(i, 'percent', e.target.value)} />
                <button onClick={() => removeElement(i)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 className="w-5 h-5" /></button>
              </div>
            ))}
            <button onClick={addElement} className="w-full flex justify-center items-center gap-2 py-3 border-2 border-dashed border-gray-300 rounded-xl text-gray-600 hover:border-gray-400 hover:text-gray-800 font-medium">
              <Plus className="w-4 h-4" /> Add Element
            </button>
          </div>
        </div>

        <div className="bg-blue-600 text-white p-8 rounded-2xl flex flex-col justify-center items-center text-center shadow-lg min-h-[300px]">
          <p className="text-blue-200 font-medium uppercase tracking-wider text-sm mb-2">Calculated Formula</p>
          {result ? (
            result.error ? (
              <p className="text-red-300 px-4">{result.error}</p>
            ) : (
              <div className="text-5xl font-extrabold tracking-tight mb-2 break-all">
                {result.formula}
              </div>
            )
          ) : (
            <p className="text-blue-100 mt-4">Add elements and their mass percentages.</p>
          )}
        </div>
      </div>
    </div>
  );
}
