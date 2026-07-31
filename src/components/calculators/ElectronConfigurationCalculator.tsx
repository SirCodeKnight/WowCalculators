import React, { useState, useMemo } from 'react';
import { FlaskConical } from 'lucide-react';

export default function ElectronConfigurationCalculator() {
  const [atomicNum, setAtomicNum] = useState('');

  const result = useMemo(() => {
    const z = parseInt(atomicNum);
    if (isNaN(z) || z < 1 || z > 118) return null;

    // Aufbau principle ordering
    const orbitals = [
      { n: 1, l: 's', max: 2 },
      { n: 2, l: 's', max: 2 }, { n: 2, l: 'p', max: 6 },
      { n: 3, l: 's', max: 2 }, { n: 3, l: 'p', max: 6 },
      { n: 4, l: 's', max: 2 }, { n: 3, l: 'd', max: 10 }, { n: 4, l: 'p', max: 6 },
      { n: 5, l: 's', max: 2 }, { n: 4, l: 'd', max: 10 }, { n: 5, l: 'p', max: 6 },
      { n: 6, l: 's', max: 2 }, { n: 4, l: 'f', max: 14 }, { n: 5, l: 'd', max: 10 }, { n: 6, l: 'p', max: 6 },
      { n: 7, l: 's', max: 2 }, { n: 5, l: 'f', max: 14 }, { n: 6, l: 'd', max: 10 }, { n: 7, l: 'p', max: 6 }
    ];

    // Known exceptions (simplified for common ones like Cr, Cu)
    if (z === 24) return '1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹ 3d⁵ (Chromium Exception)';
    if (z === 29) return '1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹ 3d¹⁰ (Copper Exception)';

    let electrons = z;
    let config = [];

    for (let orb of orbitals) {
      if (electrons === 0) break;
      const fill = Math.min(electrons, orb.max);
      config.push(`${orb.n}${orb.l}${fill}`);
      electrons -= fill;
    }

    // Convert numbers to superscript
    const toSuper = (str: string) => {
      const map: Record<string, string> = { '0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹' };
      return str.replace(/[0-9]/g, m => map[m]);
    };

    const finalConfig = config.map(s => {
      const match = s.match(/(\d[s,p,d,f])(\d+)/);
      if (match) return match[1] + toSuper(match[2]);
      return s;
    }).join(' ');

    return finalConfig;
  }, [atomicNum]);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <FlaskConical className="w-5 h-5 text-blue-600" /> Electron Configuration
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Atomic Number (1 - 118)</label>
              <input type="number" className="block w-full px-4 py-3 border border-gray-300 rounded-xl" value={atomicNum} onChange={e => setAtomicNum(e.target.value)} placeholder="e.g. 8 for Oxygen" />
            </div>
            <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl" onClick={() => setAtomicNum('')}>Clear</button>
          </div>
        </div>

        <div className="bg-blue-600 text-white p-8 rounded-2xl flex flex-col justify-center items-center text-center shadow-lg min-h-[300px]">
          <p className="text-blue-200 font-medium uppercase tracking-wider text-sm mb-2">Configuration</p>
          {result ? (
            <div className="text-3xl font-bold tracking-tight mb-2 break-all px-4">
              {result}
            </div>
          ) : (
            <p className="text-blue-100 mt-4">Enter a valid atomic number</p>
          )}
        </div>
      </div>
    </div>
  );
}
