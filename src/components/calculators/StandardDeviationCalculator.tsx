import React, { useState, useEffect } from 'react';
import { Sigma, BarChart3, Info, Users, UserCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

export default function StandardDeviationCalculator() {
  const [dataInput, setDataInput] = useState<string>('10, 12, 23, 23, 16, 23, 21, 16');
  const [isSample, setIsSample] = useState<boolean>(true);
  
  const [results, setResults] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [dataInput, isSample]);

  const calculate = () => {
    // Parse input
    const rawStrs = dataInput.split(/[\s,]+/);
    const nums: number[] = [];
    
    for (let s of rawStrs) {
      if (s.trim() !== '') {
        const val = parseFloat(s);
        if (!isNaN(val)) nums.push(val);
      }
    }

    if (nums.length < 2) {
      setResults(null);
      return;
    }

    const n = nums.length;
    const sum = nums.reduce((a, b) => a + b, 0);
    const mean = sum / n;

    // Squared differences
    const squaredDiffs = nums.map(x => Math.pow(x - mean, 2));
    const sumSquaredDiffs = squaredDiffs.reduce((a, b) => a + b, 0);

    // Variance & Std Dev
    const denominator = isSample ? (n - 1) : n;
    const variance = sumSquaredDiffs / denominator;
    const stdDev = Math.sqrt(variance);

    // Prepare chart data (group into bins for better visualization if many points)
    // For simplicity, just sort and plot individual points to show spread around mean
    const sortedNums = [...nums].sort((a, b) => a - b);
    
    // Create simple histogram bins
    const min = sortedNums[0];
    const max = sortedNums[n - 1];
    
    const chartData = sortedNums.map((val, i) => ({
      index: i + 1,
      value: val,
    }));

    // Calculate how many fall within 1 Std Dev
    const lowerBound = mean - stdDev;
    const upperBound = mean + stdDev;
    const within1SD = nums.filter(x => x >= lowerBound && x <= upperBound).length;
    const percentWithin1SD = Math.round((within1SD / n) * 100);

    const round = (num: number) => Math.round(num * 10000) / 10000;

    setResults({
      count: n,
      sum: round(sum),
      mean: round(mean),
      sumSquaredDiffs: round(sumSquaredDiffs),
      variance: round(variance),
      stdDev: round(stdDev),
      lowerBound: round(lowerBound),
      upperBound: round(upperBound),
      within1SD,
      percentWithin1SD,
      chartData,
      min,
      max
    });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200">
        
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Input Section */}
          <div className="w-full md:w-1/2 space-y-6">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-4 border-b pb-4">
              <Sigma className="w-6 h-6 text-sky-500" /> Data Set
            </h2>
            
            <div>
              <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Enter numbers (comma separated)</label>
              <textarea 
                className="block w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-sky-500 focus:border-sky-500 font-medium text-lg bg-gray-50 min-h-[150px] resize-y" 
                value={dataInput} 
                onChange={(e) => setDataInput(e.target.value)}
                placeholder="e.g. 10, 12, 14, 15, 18"
              ></textarea>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-3">Data Type</label>
              <div className="flex gap-4">
                <button
                  className={`flex-1 py-4 rounded-xl border-2 font-bold transition-colors flex flex-col items-center gap-2 ${isSample ? 'bg-sky-50 border-sky-500 text-sky-700' : 'bg-white border-gray-200 text-gray-500 hover:border-gray-300'}`}
                  onClick={() => setIsSample(true)}
                >
                  <UserCircle className="w-6 h-6" />
                  Sample (n-1)
                </button>
                <button
                  className={`flex-1 py-4 rounded-xl border-2 font-bold transition-colors flex flex-col items-center gap-2 ${!isSample ? 'bg-sky-50 border-sky-500 text-sky-700' : 'bg-white border-gray-200 text-gray-500 hover:border-gray-300'}`}
                  onClick={() => setIsSample(false)}
                >
                  <Users className="w-6 h-6" />
                  Population (N)
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2 text-center">If your data is only a subset of the total group, use Sample. If it is the entire group, use Population.</p>
            </div>
          </div>

          {/* Results Overview */}
          <div className="w-full md:w-1/2">
            {results ? (
              <div className="h-full bg-gray-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl flex flex-col justify-center animate-in fade-in zoom-in-95 duration-300">
                <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
                  <BarChart3 className="w-64 h-64 text-sky-400" />
                </div>
                
                <div className="relative z-10 space-y-6">
                  
                  <div>
                    <p className="text-sky-300 font-bold uppercase tracking-wider text-xs mb-1">Standard Deviation (σ)</p>
                    <div className="text-6xl md:text-7xl font-black tracking-tighter text-white">
                      {results.stdDev}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/10">
                    <div>
                      <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Mean (μ)</p>
                      <p className="text-2xl font-bold">{results.mean}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Variance (σ²)</p>
                      <p className="text-2xl font-bold">{results.variance}</p>
                    </div>
                  </div>

                  <div className="bg-white/10 p-4 rounded-2xl border border-white/10">
                     <p className="text-sm font-medium text-gray-300">
                       <strong className="text-white">{results.percentWithin1SD}%</strong> of your data points fall within one standard deviation of the mean ({results.lowerBound} to {results.upperBound}).
                     </p>
                  </div>

                </div>
              </div>
            ) : (
              <div className="h-full min-h-[300px] border-2 border-dashed border-gray-200 rounded-3xl flex flex-col items-center justify-center text-gray-400 p-8 text-center">
                 <Sigma className="w-16 h-16 mb-4 opacity-50" />
                 <p className="font-medium text-lg">Enter at least two numbers to calculate standard deviation</p>
              </div>
            )}
          </div>

        </div>

      </div>

      {results && (
        <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
             <BarChart3 className="w-5 h-5 text-sky-500" /> Data Spread (Sorted)
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={results.chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="index" tick={false} axisLine={false} tickLine={false} />
                <YAxis domain={['auto', 'auto']} axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  formatter={(value: number) => [value, 'Value']}
                  labelFormatter={(label) => `Data Point ${label}`}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                
                {/* Mean Line */}
                <ReferenceLine y={results.mean} stroke="#f43f5e" strokeWidth={2} strokeDasharray="5 5" label={{ position: 'top', value: 'Mean', fill: '#f43f5e', fontSize: 12, fontWeight: 'bold' }} />
                
                {/* +1 SD */}
                <ReferenceLine y={results.upperBound} stroke="#0ea5e9" strokeWidth={1} strokeDasharray="3 3" label={{ position: 'insideTopLeft', value: '+1 SD', fill: '#0ea5e9', fontSize: 12 }} />
                
                {/* -1 SD */}
                <ReferenceLine y={results.lowerBound} stroke="#0ea5e9" strokeWidth={1} strokeDasharray="3 3" label={{ position: 'insideBottomLeft', value: '-1 SD', fill: '#0ea5e9', fontSize: 12 }} />
                
                <Bar dataKey="value" fill="#bae6fd" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          <div className="mt-8 pt-8 border-t border-gray-100">
             <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Step-by-Step Math</h4>
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                  <p className="text-xs font-bold text-gray-400 mb-1">Count (n)</p>
                  <p className="font-bold text-gray-900">{results.count}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                  <p className="text-xs font-bold text-gray-400 mb-1">Sum (Σx)</p>
                  <p className="font-bold text-gray-900">{results.sum}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                  <p className="text-xs font-bold text-gray-400 mb-1">Sum of Squared Diffs</p>
                  <p className="font-bold text-gray-900">{results.sumSquaredDiffs}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                  <p className="text-xs font-bold text-gray-400 mb-1">Denominator</p>
                  <p className="font-bold text-gray-900">{isSample ? 'n - 1' : 'N'} = {isSample ? results.count - 1 : results.count}</p>
                </div>
             </div>
          </div>
        </div>
      )}

    </div>
  );
}
