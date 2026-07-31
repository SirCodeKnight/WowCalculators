import React, { useState, useMemo } from 'react';
import { BarChart2 } from 'lucide-react';

export default function PermutationCombinationCalculator() {
  const [nStr, setNStr] = useState('');
  const [rStr, setRStr] = useState('');

  const factorial = (num: number): number => {
    if (num <= 1) return 1;
    let res = 1;
    for (let i = 2; i <= num; i++) res *= i;
    return res;
  };

  const results = useMemo(() => {
    const n = parseInt(nStr);
    const r = parseInt(rStr);

    if (isNaN(n) || isNaN(r) || n < 0 || r < 0 || r > n) return null;

    // To prevent extremely large factorial crashes
    if (n > 170) return { error: "Values too large (n > 170)" };

    const nFact = factorial(n);
    const rFact = factorial(r);
    const nMinusRFact = factorial(n - r);

    const nPr = nFact / nMinusRFact;
    const nCr = nFact / (rFact * nMinusRFact);

    return { nPr, nCr };
  }, [nStr, rStr]);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <BarChart2 className="w-5 h-5 text-blue-600" /> Permutation (nPr) & Combination (nCr)
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Total Objects (n)</label>
              <input type="number" className="block w-full px-4 py-3 border border-gray-300 rounded-xl" value={nStr} onChange={e => setNStr(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Selected Objects (r)</label>
              <input type="number" className="block w-full px-4 py-3 border border-gray-300 rounded-xl" value={rStr} onChange={e => setRStr(e.target.value)} />
            </div>
            <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl" onClick={() => {setNStr(''); setRStr('');}}>Clear</button>
          </div>
        </div>

        <div className="bg-blue-600 text-white p-8 rounded-2xl flex flex-col justify-center shadow-lg min-h-[300px]">
          <p className="text-blue-200 font-medium uppercase tracking-wider text-sm mb-6 text-center">Results</p>
          {results ? (
            results.error ? (
               <p className="text-red-300 text-center">{results.error}</p>
            ) : (
               <div className="space-y-6">
                 <div>
                   <p className="text-sm text-blue-200">Permutations (nPr)</p>
                   <p className="text-3xl font-bold break-all bg-black/20 py-2 px-4 rounded-xl mt-1">{results.nPr.toLocaleString()}</p>
                 </div>
                 <div>
                   <p className="text-sm text-blue-200">Combinations (nCr)</p>
                   <p className="text-3xl font-bold break-all bg-black/10 py-2 px-4 rounded-xl mt-1">{results.nCr.toLocaleString()}</p>
                 </div>
               </div>
            )
          ) : (
            <div className="flex-1 flex items-center justify-center text-center">
              <p className="text-blue-200">Enter valid positive integers where r ≤ n</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
