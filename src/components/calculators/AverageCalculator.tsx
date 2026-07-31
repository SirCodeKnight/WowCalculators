import React, { useState, useEffect } from 'react';
import { BarChart2, Plus, Trash2, ArrowRight } from 'lucide-react';

export default function AverageCalculator() {
  const [numbers, setNumbers] = useState<string>('10, 20, 30, 40, 50');
  const [results, setResults] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [numbers]);

  const calculate = () => {
    const raw = numbers.split(/[\s,;\n]+/).filter(s => s.trim() !== '');
    const parsed = raw.map(s => parseFloat(s.trim())).filter(n => !isNaN(n));

    if (parsed.length === 0) { setResults(null); return; }

    const count = parsed.length;
    const sum = parsed.reduce((a, b) => a + b, 0);
    const mean = sum / count;

    // Median
    const sorted = [...parsed].sort((a, b) => a - b);
    const mid = Math.floor(count / 2);
    const median = count % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;

    // Mode
    const freq: Record<number, number> = {};
    parsed.forEach(n => { freq[n] = (freq[n] || 0) + 1; });
    const maxFreq = Math.max(...Object.values(freq));
    const modes = maxFreq > 1 ? Object.keys(freq).filter(k => freq[parseFloat(k)] === maxFreq).map(Number) : [];

    // Range
    const range = sorted[sorted.length - 1] - sorted[0];

    // Geometric mean
    const allPositive = parsed.every(n => n > 0);
    const geometricMean = allPositive
      ? Math.pow(parsed.reduce((product, n) => product * n, 1), 1 / count)
      : null;

    // Variance & Std Dev
    const variance = parsed.reduce((acc, n) => acc + Math.pow(n - mean, 2), 0) / count;
    const stdDev = Math.sqrt(variance);

    const round = (v: number, d = 4) => Math.round(v * Math.pow(10, d)) / Math.pow(10, d);

    setResults({
      count,
      sum: round(sum),
      mean: round(mean),
      median: round(median),
      modes,
      range: round(range),
      min: sorted[0],
      max: sorted[sorted.length - 1],
      stdDev: round(stdDev),
      variance: round(variance),
      geometricMean: geometricMean !== null ? round(geometricMean) : null,
    });
  };

  const stats = results ? [
    { label: 'Count', value: results.count, highlight: false },
    { label: 'Sum', value: results.sum, highlight: false },
    { label: 'Mean (Average)', value: results.mean, highlight: true },
    { label: 'Median', value: results.median, highlight: true },
    { label: 'Mode', value: results.modes.length > 0 ? results.modes.join(', ') : 'No mode', highlight: false },
    { label: 'Range', value: results.range, highlight: false },
    { label: 'Minimum', value: results.min, highlight: false },
    { label: 'Maximum', value: results.max, highlight: false },
    { label: 'Std. Deviation (σ)', value: results.stdDev, highlight: false },
    { label: 'Variance (σ²)', value: results.variance, highlight: false },
    { label: 'Geometric Mean', value: results.geometricMean ?? 'N/A (negative/zero value)', highlight: false },
  ] : [];

  return (
    <div className="max-w-4xl mx-auto space-y-8">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Input */}
        <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200 space-y-6">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2 border-b pb-4">
            <BarChart2 className="w-6 h-6 text-violet-500" /> Average Calculator
          </h2>

          <div>
            <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Enter Your Numbers</label>
            <p className="text-xs text-gray-400 mb-3">Separate by commas, spaces, or new lines.</p>
            <textarea
              rows={10}
              className="block w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:ring-violet-500 focus:border-violet-500 font-mono text-gray-900 bg-gray-50 text-sm resize-none transition-all"
              value={numbers}
              onChange={(e) => setNumbers(e.target.value)}
              placeholder="Enter numbers here..."
            />
          </div>

          <div className="bg-violet-50 border border-violet-100 rounded-xl p-4">
            <p className="text-sm font-bold text-violet-800 mb-1 flex items-center gap-1">
              <ArrowRight className="w-4 h-4" /> Quick Tips
            </p>
            <ul className="text-xs text-violet-700 space-y-1 list-disc list-inside">
              <li>Supports integers and decimals</li>
              <li>Paste data from spreadsheets directly</li>
              <li>Negative numbers are supported</li>
            </ul>
          </div>
        </div>

        {/* Results */}
        {results && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-500 space-y-4">

            <div className="bg-violet-900 p-8 md:p-10 rounded-3xl text-white shadow-xl text-center">
              <p className="text-violet-300 font-bold uppercase tracking-widest text-sm mb-2">Mean (Average)</p>
              <div className="text-6xl md:text-7xl font-black text-white tracking-tighter">{results.mean}</div>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden">
              {stats.map((s, i) => (
                <div key={s.label} className={`flex justify-between items-center px-6 py-3 ${i % 2 === 0 ? 'bg-gray-50' : 'bg-white'} ${s.highlight ? 'border-l-4 border-violet-400' : ''}`}>
                  <span className={`font-medium text-sm ${s.highlight ? 'text-violet-800 font-bold' : 'text-gray-600'}`}>{s.label}</span>
                  <span className={`font-bold ${s.highlight ? 'text-violet-900 text-lg' : 'text-gray-900'}`}>{s.value}</span>
                </div>
              ))}
            </div>

          </div>
        )}
      </div>

    </div>
  );
}
