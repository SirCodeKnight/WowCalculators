import React, { useState, useEffect } from 'react';
import { DollarSign, LineChart, Target } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export default function InvestmentCalculator() {
  const [startingAmount, setStartingAmount] = useState<string>('10000');
  const [contribution, setContribution] = useState<string>('500');
  const [contributionFreq, setContributionFreq] = useState<number>(12); // 12 = monthly, 1 = annually
  const [timing, setTiming] = useState<'end' | 'beginning'>('end');
  
  const [years, setYears] = useState<string>('20');
  const [returnRate, setReturnRate] = useState<string>('7');
  
  const [result, setResult] = useState<any>(null);
  const [chartData, setChartData] = useState<any[]>([]);

  useEffect(() => {
    const p = parseFloat(startingAmount) || 0;
    const pmt = parseFloat(contribution) || 0;
    const r = (parseFloat(returnRate) || 0) / 100;
    const t = parseFloat(years) || 0;
    const n = contributionFreq;

    if (t <= 0) return;

    let currentBalance = p;
    let totalPrincipal = p;
    let totalContributions = 0;
    const data = [];

    // Push year 0
    data.push({
      year: 'Year 0',
      Principal: p,
      Contributions: 0,
      Interest: 0
    });

    for (let i = 1; i <= t; i++) {
      let yearInterest = 0;
      let yearContributions = 0;

      for (let j = 0; j < n; j++) {
        // One period
        let periodInterest = 0;
        
        if (timing === 'beginning') {
          // Add contribution at start of period, then calculate interest on the whole sum
          currentBalance += pmt;
          yearContributions += pmt;
          totalContributions += pmt;
          
          periodInterest = currentBalance * (r / n);
          currentBalance += periodInterest;
          yearInterest += periodInterest;
        } else {
          // Calculate interest on balance, then add contribution at end
          periodInterest = currentBalance * (r / n);
          currentBalance += periodInterest;
          yearInterest += periodInterest;
          
          currentBalance += pmt;
          yearContributions += pmt;
          totalContributions += pmt;
        }
      }

      data.push({
        year: `Year ${i}`,
        Principal: Math.round(totalPrincipal),
        Contributions: Math.round(totalContributions),
        Interest: Math.round(currentBalance - totalPrincipal - totalContributions)
      });
    }

    setResult({
      finalBalance: currentBalance,
      totalPrincipal,
      totalContributions,
      totalInterest: currentBalance - totalPrincipal - totalContributions
    });
    setChartData(data);

  }, [startingAmount, contribution, contributionFreq, timing, years, returnRate]);

  const formatCurrency = (val: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Controls */}
        <div className="lg:col-span-4 bg-white p-6 rounded-3xl shadow-sm border border-gray-200 space-y-6">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-6 border-b pb-4">
            <Target className="w-6 h-6 text-indigo-600" /> Investment Plan
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Starting Amount</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><DollarSign className="h-5 w-5 text-gray-400" /></div>
                <input type="number" className="block w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 font-bold text-lg" value={startingAmount} onChange={(e) => setStartingAmount(e.target.value)} />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">After that, I will contribute...</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><DollarSign className="h-5 w-5 text-gray-400" /></div>
                <input type="number" className="block w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 font-bold text-lg" value={contribution} onChange={(e) => setContribution(e.target.value)} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Frequency</label>
                <select 
                  className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 bg-white"
                  value={contributionFreq}
                  onChange={(e) => setContributionFreq(Number(e.target.value))}
                >
                  <option value={12}>Monthly</option>
                  <option value={1}>Annually</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Timing</label>
                <select 
                  className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 bg-white"
                  value={timing}
                  onChange={(e) => setTiming(e.target.value as 'end' | 'beginning')}
                >
                  <option value="end">End</option>
                  <option value="beginning">Beginning</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Years to Grow</label>
                <input type="number" className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 font-bold text-lg" value={years} onChange={(e) => setYears(e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Est. Return (%)</label>
                <input type="number" step="0.1" className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 font-bold text-lg" value={returnRate} onChange={(e) => setReturnRate(e.target.value)} />
              </div>
            </div>

          </div>
        </div>

        {/* Results */}
        {result && (
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            <div className="bg-indigo-900 text-white p-6 md:p-8 rounded-3xl shadow-xl flex flex-col relative overflow-hidden">
              <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
                <LineChart className="w-96 h-96" />
              </div>
              
              <div className="relative z-10 w-full mb-8 border-b border-indigo-700 pb-8">
                <p className="text-indigo-200 font-bold uppercase tracking-wider text-sm mb-2">Future Balance</p>
                <div className="text-5xl md:text-7xl font-extrabold tracking-tight">
                  {formatCurrency(result.finalBalance)}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
                <div className="bg-white/10 rounded-2xl p-4">
                  <p className="text-indigo-300 text-xs font-bold uppercase tracking-wider mb-1">Starting Principal</p>
                  <p className="text-2xl font-bold">{formatCurrency(result.totalPrincipal)}</p>
                </div>
                <div className="bg-white/10 rounded-2xl p-4">
                  <p className="text-indigo-300 text-xs font-bold uppercase tracking-wider mb-1">Your Contributions</p>
                  <p className="text-2xl font-bold">{formatCurrency(result.totalContributions)}</p>
                </div>
                <div className="bg-white/10 rounded-2xl p-4 border border-indigo-400">
                  <p className="text-indigo-300 text-xs font-bold uppercase tracking-wider mb-1">Interest Earned</p>
                  <p className="text-2xl font-bold text-indigo-100">{formatCurrency(result.totalInterest)}</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200 flex-1 min-h-[400px]">
              <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
                <LineChart className="w-5 h-5 text-indigo-500" /> Wealth Accumulation Over Time
              </h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 20, right: 0, left: 20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{fill: '#64748b', fontSize: 12}}
                      tickFormatter={(value) => `$${value >= 1000 ? (value/1000).toFixed(0) + 'k' : value}`}
                    />
                    <Tooltip 
                      formatter={(value: number) => formatCurrency(value)}
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      cursor={{fill: 'transparent'}}
                    />
                    <Legend iconType="circle" />
                    <Bar dataKey="Principal" stackId="a" fill="#cbd5e1" />
                    <Bar dataKey="Contributions" stackId="a" fill="#818cf8" />
                    <Bar dataKey="Interest" stackId="a" fill="#4f46e5" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>
        )}
      </div>

    </div>
  );
}
