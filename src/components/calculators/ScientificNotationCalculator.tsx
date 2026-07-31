import React, { useState, useMemo } from 'react';
import { Calculator } from 'lucide-react';

export default function ScientificNotationCalculator() {
  const [inputVal, setInputVal] = useState('');

  const result = useMemo(() => {
    if (!inputVal) return null;
    
    // Check if it's already in scientific notation (e.g. 1.2e5 or 1.2 * 10^5)
    let num = Number(inputVal);
    
    if (isNaN(num)) {
       // try to parse "x * 10^y"
       const parts = inputVal.split('* 10^');
       if (parts.length === 2) {
          num = parseFloat(parts[0].trim()) * Math.pow(10, parseFloat(parts[1].trim()));
       } else {
          return { error: 'Invalid number format' };
       }
    }

    if (isNaN(num)) return { error: 'Invalid number format' };

    // Standard notation (up to 15 decimal places to avoid e notation)
    let standard = num.toLocaleString('fullwide', { useGrouping: false, maximumFractionDigits: 15 });
    
    // Scientific notation
    let scientific = num.toExponential(4);
    let [base, exponent] = scientific.split('e');
    let scPrint = `${base} × 10^${exponent.replace('+', '')}`;

    return { standard, scientific: scPrint };
  }, [inputVal]);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Calculator className="w-5 h-5 text-blue-600" /> Scientific Notation Converter
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Decimal Number or Scientific (e.g., 5e6)</label>
              <input type="text" className="block w-full px-4 py-3 border border-gray-300 rounded-xl" value={inputVal} onChange={e => setInputVal(e.target.value)} placeholder="0.00045 or 4.5e-4" />
            </div>
            <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl" onClick={() => setInputVal('')}>Clear</button>
          </div>
        </div>

        <div className="bg-blue-600 text-white p-8 rounded-2xl flex flex-col justify-center items-center text-center shadow-lg min-h-[300px]">
          <p className="text-blue-200 font-medium uppercase tracking-wider text-sm mb-6">Converted Output</p>
          {result && !result.error ? (
            <div className="space-y-6 w-full">
               <div>
                 <p className="text-sm text-blue-200">Scientific Notation</p>
                 <div className="text-3xl font-bold break-all bg-black/20 py-2 px-4 rounded-xl mt-1">{result.scientific}</div>
               </div>
               <div>
                 <p className="text-sm text-blue-200">Standard Decimal</p>
                 <div className="text-2xl font-semibold break-all bg-black/10 py-2 px-4 rounded-xl mt-1">{result.standard}</div>
               </div>
            </div>
          ) : (
            <p className="text-blue-100">{result?.error || 'Enter a valid number'}</p>
          )}
        </div>
      </div>
    </div>
  );
}
