import React, { useState, useEffect } from 'react';
import { MapPin, Ruler, ArrowRightLeft } from 'lucide-react';

const CONVERSIONS: Record<string, { label: string; toMeters: number }> = {
  m: { label: 'Meters (m)', toMeters: 1 },
  km: { label: 'Kilometers (km)', toMeters: 1000 },
  cm: { label: 'Centimeters (cm)', toMeters: 0.01 },
  mm: { label: 'Millimeters (mm)', toMeters: 0.001 },
  ft: { label: 'Feet (ft)', toMeters: 0.3048 },
  in: { label: 'Inches (in)', toMeters: 0.0254 },
  yd: { label: 'Yards (yd)', toMeters: 0.9144 },
  mi: { label: 'Miles (mi)', toMeters: 1609.344 },
  nmi: { label: 'Nautical Miles (nmi)', toMeters: 1852 },
  ly: { label: 'Light Years (ly)', toMeters: 9.461e15 },
};

export default function DistanceCalculator() {
  const [value, setValue] = useState<string>('1');
  const [fromUnit, setFromUnit] = useState<string>('mi');
  const [toUnit, setToUnit] = useState<string>('km');
  const [result, setResult] = useState<number | null>(null);

  useEffect(() => {
    calculate();
  }, [value, fromUnit, toUnit]);

  const calculate = () => {
    const v = parseFloat(value);
    if (isNaN(v)) { setResult(null); return; }
    const inMeters = v * CONVERSIONS[fromUnit].toMeters;
    setResult(inMeters / CONVERSIONS[toUnit].toMeters);
  };

  const swap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  const formatResult = (r: number) => {
    if (Math.abs(r) < 0.0001 || Math.abs(r) > 1e12) return r.toExponential(6);
    if (Number.isInteger(r) || String(r).split('.')[1]?.length <= 6) return r.toLocaleString(undefined, { maximumFractionDigits: 6 });
    return r.toFixed(6);
  };

  // Show all conversions from the input value
  const allConversions = Object.entries(CONVERSIONS).map(([unit, info]) => {
    const v = parseFloat(value) || 0;
    const inMeters = v * CONVERSIONS[fromUnit].toMeters;
    const converted = inMeters / info.toMeters;
    return { unit, label: info.label, value: converted };
  });

  return (
    <div className="max-w-4xl mx-auto space-y-8">

      {/* Main Converter */}
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2 border-b pb-4 mb-8">
          <Ruler className="w-6 h-6 text-teal-500" /> Distance Converter
        </h2>

        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6">
          {/* Input */}
          <div className="w-full md:w-2/5 space-y-3">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">Amount</label>
            <input
              type="number"
              className="block w-full px-4 py-4 border-2 border-gray-200 rounded-2xl focus:ring-teal-500 focus:border-teal-500 font-black text-3xl text-gray-900 bg-gray-50 transition-all"
              value={value} onChange={(e) => setValue(e.target.value)}
            />
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">From</label>
            <select
              className="block w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-teal-500 focus:border-teal-500 font-bold text-gray-900 bg-white"
              value={fromUnit} onChange={(e) => setFromUnit(e.target.value)}
            >
              {Object.entries(CONVERSIONS).map(([key, c]) => (
                <option key={key} value={key}>{c.label}</option>
              ))}
            </select>
          </div>

          {/* Swap */}
          <button onClick={swap} className="w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-teal-400 transition-colors flex-shrink-0">
            <ArrowRightLeft className="w-5 h-5 transform rotate-90 md:rotate-0" />
          </button>

          {/* Output */}
          <div className="w-full md:w-2/5 space-y-3">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">To</label>
            <select
              className="block w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-teal-500 focus:border-teal-500 font-bold text-gray-900 bg-white"
              value={toUnit} onChange={(e) => setToUnit(e.target.value)}
            >
              {Object.entries(CONVERSIONS).map(([key, c]) => (
                <option key={key} value={key}>{c.label}</option>
              ))}
            </select>
            <div className="bg-teal-50 border-2 border-teal-200 rounded-2xl p-4 text-center">
              <div className="text-3xl font-black text-teal-700 break-all">
                {result !== null ? formatResult(result) : '—'}
              </div>
              <div className="text-sm text-teal-600 font-bold mt-1">{CONVERSIONS[toUnit].label}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Full Conversion Table */}
      {parseFloat(value) > 0 && (
        <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200 animate-in fade-in duration-500">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-gray-400" /> All Conversions from {value} {CONVERSIONS[fromUnit].label}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {allConversions.map(({ unit, label, value: converted }) => (
              <div key={unit} className={`flex justify-between items-center p-3 rounded-xl ${unit === toUnit ? 'bg-teal-50 border border-teal-200' : 'bg-gray-50'}`}>
                <span className="text-sm font-medium text-gray-600">{label}</span>
                <span className="font-bold text-gray-900 text-sm tabular-nums">{formatResult(converted)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
