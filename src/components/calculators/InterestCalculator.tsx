import React, { useState, useEffect } from 'react';
import { DollarSign, Landmark, TrendingUp } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function InterestCalculator() {
  const [principal, setPrincipal] = useState<string>('10000');
  const [rate, setRate] = useState<string>('5');
  const [years, setYears] = useState<string>('10');
  const [type, setType] = useState<'simple' | 'compound'>('compound');
  const [compoundFreq, setCompoundFreq] = useState<number>(12); // default monthly

  const [result, setResult] = useState<any>(null);
  const [chartData, setChartData] = useState<any[]>([]);

  useEffect(() => {
    const p = parseFloat(principal);
    const r = parseFloat(rate) / 100;
    const t = parseFloat(years);

    if (!p || !r || !t) return;

    let finalAmount = 0;
    let totalInterest = 0;
    const data = [];

    if (type === 'simple') {
      finalAmount = p * (1 + (r * t));
      totalInterest = finalAmount - p;

      for (let i = 0; i <= t; i++) {
        const amt = p * (1 + (r * i));
        data.push({
          year: `Year ${i}`,
          principal: p,
          interest: Math.round(amt - p)
        });
      }
    } else {
      // Compound Interest
      // A = P(1 + r/n)^(nt)
      
      const n = compoundFreq;
      
      if (n === 0) { // Continuous compounding A = Pe^(rt)
        finalAmount = p * Math.exp(r * t);
      } else {
        finalAmount = p * Math.pow(1 + (r / n), n * t);
      }
      
      totalInterest = finalAmount - p;

      for (let i = 0; i <= t; i++) {
        let amt = 0;
        if (n === 0) {
          amt = p * Math.exp(r * i);
        } else {
          amt = p * Math.pow(1 + (r / n), n * i);
        }
        data.push({
          year: `Year ${i}`,
          principal: p,
          interest: Math.round(amt - p)
        });
      }
    }

    setResult({
      principal: p,
      totalInterest,
      finalAmount
    });
    setChartData(data);
  }, [principal, rate, years, type, compoundFreq]);

  const formatCurrency = (val: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Controls */}
        <div className="lg:col-span-4 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200 space-y-6">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-6 border-b pb-4">
            <Landmark className="w-6 h-6 text-emerald-600" /> Loan/Investment
          </h2>

          <div className="flex bg-gray-100 p-1 rounded-xl mb-6">
            <button 
              className={`flex-1 py-2 rounded-lg text-sm font-bold transition-colors ${type === 'compound' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
              onClick={() => setType('compound')}
            >Compound</button>
            <button 
              className={`flex-1 py-2 rounded-lg text-sm font-bold transition-colors ${type === 'simple' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
              onClick={() => setType('simple')}
            >Simple</button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Principal Amount</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><DollarSign className="h-5 w-5 text-gray-400" /></div>
                <input type="number" className="block w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 font-bold text-lg" value={principal} onChange={(e) => setPrincipal(e.target.value)} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Rate (%)</label>
                <div className="relative">
                  <input type="number" step="0.1" className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 font-bold text-lg" value={rate} onChange={(e) => setRate(e.target.value)} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Time (Years)</label>
                <input type="number" className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 font-bold text-lg" value={years} onChange={(e) => setYears(e.target.value)} />
              </div>
            </div>

            {type === 'compound' && (
              <div className="animate-in fade-in slide-in-from-top-2 pt-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Compound Frequency</label>
                <select 
                  className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 bg-white"
                  value={compoundFreq}
                  onChange={(e) => setCompoundFreq(Number(e.target.value))}
                >
                  <option value={365}>Daily (365/yr)</option>
                  <option value={12}>Monthly (12/yr)</option>
                  <option value={4}>Quarterly (4/yr)</option>
                  <option value={2}>Semi-Annually (2/yr)</option>
                  <option value={1}>Annually (1/yr)</option>
                  <option value={0}>Continuously</option>
                </select>
              </div>
            )}
          </div>
        </div>

        {/* Results */}
        {result && (
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            <div className="bg-emerald-700 text-white p-8 rounded-3xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 opacity-10 pointer-events-none">
                <TrendingUp className="w-64 h-64" />
              </div>
              
              <div className="relative z-10 w-full text-center md:text-left">
                <p className="text-emerald-200 font-bold uppercase tracking-wider text-sm mb-2">Total Accumulated Balance</p>
                <div className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
                  {formatCurrency(result.finalAmount)}
                </div>
                
                <div className="grid grid-cols-2 gap-4 border-t border-emerald-600/50 pt-6">
                  <div>
                    <p className="text-emerald-300 text-xs font-bold uppercase tracking-wider mb-1">Principal</p>
                    <p className="text-xl font-bold">{formatCurrency(result.principal)}</p>
                  </div>
                  <div>
                    <p className="text-emerald-300 text-xs font-bold uppercase tracking-wider mb-1">Total Interest</p>
                    <p className="text-xl font-bold">{formatCurrency(result.totalInterest)}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200 flex-1 min-h-[350px]">
              <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-500" /> Balance Over Time
              </h3>
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorPrincipal" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#94a3b8" stopOpacity={0.2}/>
                      </linearGradient>
                      <linearGradient id="colorInterest" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0.2}/>
                      </linearGradient>
                    </defs>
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
                    />
                    <Area type="monotone" dataKey="principal" stackId="1" stroke="#64748b" fill="url(#colorPrincipal)" name="Principal" />
                    <Area type="monotone" dataKey="interest" stackId="1" stroke="#059669" fill="url(#colorInterest)" name="Interest" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>
        )}
      </div>

    </div>
  );
}
