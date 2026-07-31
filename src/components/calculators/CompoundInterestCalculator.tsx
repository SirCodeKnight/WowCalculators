import React, { useState, useEffect } from 'react';
import { TrendingUp, DollarSign, Plus, ArrowUpRight, BarChart3, Info } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function CompoundInterestCalculator() {
  const [initialInvestment, setInitialInvestment] = useState<string>('10000');
  const [monthlyContribution, setMonthlyContribution] = useState<string>('500');
  const [years, setYears] = useState<string>('10');
  const [interestRate, setInterestRate] = useState<string>('7');
  const [compoundFreq, setCompoundFreq] = useState<'annually' | 'monthly' | 'daily'>('annually');

  const [results, setResults] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [initialInvestment, monthlyContribution, years, interestRate, compoundFreq]);

  const calculate = () => {
    const p = parseFloat(initialInvestment) || 0;
    const pmt = parseFloat(monthlyContribution) || 0;
    const t = parseInt(years) || 0;
    const r = (parseFloat(interestRate) || 0) / 100;

    if (t <= 0) {
      setResults(null);
      return;
    }

    let n = 1; // annually
    if (compoundFreq === 'monthly') n = 12;
    if (compoundFreq === 'daily') n = 365;

    let chartData = [];
    let currentBalance = p;
    let totalContributions = p;
    
    chartData.push({
      year: 0,
      principal: p,
      contributions: 0,
      interest: 0,
      total: p
    });

    for (let i = 1; i <= t; i++) {
      // Calculate growth for this year
      // To handle monthly contributions correctly, we step through months.
      let yearInterest = 0;
      let yearContributions = 0;

      for (let m = 1; m <= 12; m++) {
         // Apply contribution at beginning of month
         currentBalance += pmt;
         yearContributions += pmt;
         totalContributions += pmt;

         // Apply interest for the month (depending on compound frequency)
         if (compoundFreq === 'annually') {
           // We only apply interest at the end of the year, so skip monthly interest
         } else if (compoundFreq === 'monthly') {
           const monthlyI = currentBalance * (r / 12);
           currentBalance += monthlyI;
           yearInterest += monthlyI;
         } else if (compoundFreq === 'daily') {
           // Approximate days in month as 365/12
           const daysInMonth = 365 / 12;
           const oldBal = currentBalance;
           currentBalance = currentBalance * Math.pow(1 + (r / 365), daysInMonth);
           yearInterest += (currentBalance - oldBal);
         }
      }

      if (compoundFreq === 'annually') {
         const oldBal = currentBalance;
         currentBalance = currentBalance * (1 + r);
         yearInterest += (currentBalance - oldBal);
      }

      chartData.push({
        year: i,
        principal: Math.round(p),
        contributions: Math.round(totalContributions - p),
        interest: Math.round(currentBalance - totalContributions),
        total: Math.round(currentBalance)
      });
    }

    const finalBalance = currentBalance;
    const totalInterest = finalBalance - totalContributions;

    setResults({
      finalBalance,
      totalContributions,
      totalInterest,
      chartData
    });
  };

  const formatCurrency = (val: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Input Section */}
        <div className="lg:col-span-4 bg-white p-6 rounded-3xl shadow-sm border border-gray-200 space-y-6">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-6 border-b pb-4">
            <TrendingUp className="w-6 h-6 text-emerald-500" /> Compound Interest
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Initial Investment</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><DollarSign className="h-5 w-5 text-gray-400" /></div>
                <input type="number" className="block w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 font-extrabold text-xl bg-gray-50" value={initialInvestment} onChange={(e) => setInitialInvestment(e.target.value)} />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Monthly Contribution</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><Plus className="h-5 w-5 text-gray-400" /></div>
                <input type="number" className="block w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 font-extrabold text-xl bg-gray-50" value={monthlyContribution} onChange={(e) => setMonthlyContribution(e.target.value)} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
              <div>
                <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Years to Grow</label>
                <input type="number" min="1" max="100" className="block w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 font-extrabold text-xl bg-gray-50" value={years} onChange={(e) => setYears(e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Interest Rate</label>
                <div className="relative">
                  <input type="number" step="0.1" className="block w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 font-extrabold text-xl bg-gray-50" value={interestRate} onChange={(e) => setInterestRate(e.target.value)} />
                  <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-400 font-bold">%</div>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2 mt-4">Compound Frequency</label>
              <select className="block w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 font-extrabold text-lg bg-gray-50" value={compoundFreq} onChange={(e) => setCompoundFreq(e.target.value as any)}>
                <option value="annually">Annually</option>
                <option value="monthly">Monthly</option>
                <option value="daily">Daily</option>
              </select>
            </div>
            
            <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100 flex gap-3 text-sm text-emerald-800 mt-4">
               <Info className="w-5 h-5 flex-shrink-0" />
               <p>Compounding more frequently (e.g. daily vs annually) yields a slightly higher final return.</p>
            </div>

          </div>
        </div>

        {/* Results Section */}
        {results ? (
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            <div className="bg-gray-900 p-8 md:p-10 rounded-3xl shadow-xl flex flex-col relative overflow-hidden text-white">
              <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
                <ArrowUpRight className="w-64 h-64 text-emerald-400" />
              </div>
              
              <div className="relative z-10 w-full mb-8">
                <p className="text-emerald-300 font-bold uppercase tracking-wider text-sm mb-4">
                  Future Balance
                </p>
                <div className="text-6xl md:text-8xl font-black tracking-tighter mb-4 text-white">
                  {formatCurrency(results.finalBalance)}
                </div>
              </div>

              <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-white/10 pt-6">
                <div>
                   <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Starting Amount</p>
                   <p className="text-xl font-bold">{formatCurrency(parseFloat(initialInvestment) || 0)}</p>
                </div>
                <div>
                   <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Total Contributions</p>
                   <p className="text-xl font-bold text-sky-400">{formatCurrency(results.totalContributions - (parseFloat(initialInvestment) || 0))}</p>
                </div>
                <div>
                   <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Total Interest Earned</p>
                   <p className="text-xl font-bold text-emerald-400">{formatCurrency(results.totalInterest)}</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-200 shadow-sm">
               <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-emerald-500" /> The Snowball Effect
              </h3>
              
              <div className="flex gap-6 mb-6">
                 <div className="flex items-center gap-2"><div className="w-4 h-4 bg-gray-300 rounded"></div> <span className="text-sm font-bold text-gray-700">Principal</span></div>
                 <div className="flex items-center gap-2"><div className="w-4 h-4 bg-sky-400 rounded"></div> <span className="text-sm font-bold text-gray-700">Contributions</span></div>
                 <div className="flex items-center gap-2"><div className="w-4 h-4 bg-emerald-500 rounded"></div> <span className="text-sm font-bold text-gray-700">Interest (Free Money)</span></div>
              </div>

              <div className="h-[350px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={results.chartData} margin={{ top: 10, right: 0, left: 10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis 
                      dataKey="year" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{fill: '#94a3b8', fontSize: 12}}
                      tickFormatter={(val) => `Year ${val}`}
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{fill: '#94a3b8', fontSize: 12}}
                      tickFormatter={(value) => `$${value >= 1000000 ? (value/1000000).toFixed(1) + 'M' : value >= 1000 ? (value/1000).toFixed(0) + 'k' : value}`}
                    />
                    <Tooltip 
                      formatter={(value: number, name: string) => [formatCurrency(value), name.charAt(0).toUpperCase() + name.slice(1)]}
                      labelFormatter={(label) => `Year ${label}`}
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      itemStyle={{ fontWeight: 'bold' }}
                    />
                    <Area type="monotone" dataKey="principal" stackId="1" stroke="#cbd5e1" fill="#cbd5e1" />
                    <Area type="monotone" dataKey="contributions" stackId="1" stroke="#38bdf8" fill="#38bdf8" />
                    <Area type="monotone" dataKey="interest" stackId="1" stroke="#10b981" fill="#10b981" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>
        ) : (
          <div className="lg:col-span-8 flex flex-col items-center justify-center text-gray-400 p-8 text-center border-2 border-dashed border-gray-200 rounded-3xl min-h-[400px]">
             <TrendingUp className="w-16 h-16 mb-4 opacity-50" />
             <p className="font-medium text-lg">Enter your investment details to see the magic of compounding</p>
          </div>
        )}

      </div>

    </div>
  );
}
