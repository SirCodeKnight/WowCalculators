import React, { useState, useEffect } from 'react';
import { PiggyBank, Target, Calendar, DollarSign, TrendingUp, Sparkles } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function SavingsCalculator() {
  const [mode, setMode] = useState<'grow' | 'goal'>('grow');
  
  // Growth Mode
  const [initialDeposit, setInitialDeposit] = useState<string>('5000');
  const [monthlyContribution, setMonthlyContribution] = useState<string>('500');
  const [years, setYears] = useState<string>('5');
  const [interestRate, setInterestRate] = useState<string>('4.5');
  
  // Goal Mode
  const [savingsGoal, setSavingsGoal] = useState<string>('50000');
  const [goalYears, setGoalYears] = useState<string>('5');
  const [goalInitial, setGoalInitial] = useState<string>('5000');
  const [goalRate, setGoalRate] = useState<string>('4.5');

  const [results, setResults] = useState<any>(null);
  const [chartData, setChartData] = useState<any[]>([]);

  useEffect(() => {
    if (mode === 'grow') calculateGrowth();
    else calculateGoal();
  }, [mode, initialDeposit, monthlyContribution, years, interestRate, savingsGoal, goalYears, goalInitial, goalRate]);

  const calculateGrowth = () => {
    const p = parseFloat(initialDeposit) || 0;
    const pmt = parseFloat(monthlyContribution) || 0;
    const t = parseFloat(years) || 0;
    const r = (parseFloat(interestRate) || 0) / 100;
    
    if (t <= 0) {
      setResults(null);
      return;
    }

    const n = 12; // monthly compounding
    const months = t * 12;
    
    let currentBalance = p;
    let totalContributions = p;
    let totalInterest = 0;
    const data = [];

    data.push({
      year: 0,
      principal: p,
      interest: 0,
      total: p
    });

    for (let m = 1; m <= months; m++) {
      const interestForMonth = currentBalance * (r / n);
      totalInterest += interestForMonth;
      currentBalance += interestForMonth + pmt;
      totalContributions += pmt;

      if (m % 12 === 0) {
        data.push({
          year: m / 12,
          principal: Math.round(totalContributions),
          interest: Math.round(totalInterest),
          total: Math.round(currentBalance)
        });
      }
    }

    setResults({
      finalBalance: currentBalance,
      totalContributions,
      totalInterest
    });
    setChartData(data);
  };

  const calculateGoal = () => {
    const target = parseFloat(savingsGoal) || 0;
    const p = parseFloat(goalInitial) || 0;
    const t = parseFloat(goalYears) || 0;
    const r = (parseFloat(goalRate) || 0) / 100;

    if (t <= 0 || target <= 0) {
      setResults(null);
      return;
    }

    const n = 12;
    const months = t * 12;
    
    // Future value of principal
    const fvPrincipal = p * Math.pow(1 + r/n, months);
    
    // Amount left to reach goal via contributions
    const amountNeeded = target - fvPrincipal;
    
    let requiredMonthly = 0;
    if (amountNeeded > 0) {
       // FV = PMT * [((1 + r/n)^(nt) - 1) / (r/n)]
       // PMT = FV / [((1 + r/n)^(nt) - 1) / (r/n)]
       const ratePerPeriod = r/n;
       if (ratePerPeriod === 0) {
         requiredMonthly = amountNeeded / months;
       } else {
         const factor = (Math.pow(1 + ratePerPeriod, months) - 1) / ratePerPeriod;
         requiredMonthly = amountNeeded / factor;
       }
    }

    // Now generate chart data based on this required monthly
    let currentBalance = p;
    let totalContributions = p;
    let totalInterest = 0;
    const data = [];

    data.push({
      year: 0,
      principal: p,
      interest: 0,
      total: p
    });

    for (let m = 1; m <= months; m++) {
      const interestForMonth = currentBalance * (r / n);
      totalInterest += interestForMonth;
      currentBalance += interestForMonth + requiredMonthly;
      totalContributions += requiredMonthly;

      if (m % 12 === 0) {
        data.push({
          year: m / 12,
          principal: Math.round(totalContributions),
          interest: Math.round(totalInterest),
          total: Math.round(currentBalance)
        });
      }
    }

    setResults({
      requiredMonthly: Math.max(0, requiredMonthly),
      finalBalance: currentBalance,
      totalContributions,
      totalInterest
    });
    setChartData(data);
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      
      {/* Mode Selector */}
      <div className="flex bg-gray-100 p-1 rounded-2xl max-w-md mx-auto">
         <button 
           onClick={() => setMode('grow')}
           className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${mode === 'grow' ? 'bg-white text-emerald-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
         >
           <TrendingUp className="w-4 h-4" /> Watch it Grow
         </button>
         <button 
           onClick={() => setMode('goal')}
           className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${mode === 'goal' ? 'bg-white text-sky-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
         >
           <Target className="w-4 h-4" /> Reach a Goal
         </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         
         {/* Inputs */}
         <div className="lg:col-span-1 bg-white p-6 rounded-3xl shadow-sm border border-gray-200 space-y-6">
            
            {mode === 'grow' ? (
              <>
                <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2 border-b pb-4">
                  <PiggyBank className="w-5 h-5 text-emerald-500" /> Savings Details
                </h3>

                <div>
                  <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Initial Deposit</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <DollarSign className="h-5 w-5 text-emerald-500" />
                    </div>
                    <input 
                      type="number" min="0" step="100"
                      className="block w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 font-bold text-gray-900 bg-gray-50 transition-all"
                      value={initialDeposit} onChange={(e) => setInitialDeposit(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Monthly Contribution</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <DollarSign className="h-5 w-5 text-emerald-500" />
                    </div>
                    <input 
                      type="number" min="0" step="50"
                      className="block w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 font-bold text-gray-900 bg-gray-50 transition-all"
                      value={monthlyContribution} onChange={(e) => setMonthlyContribution(e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Years to Save</label>
                    <input 
                      type="number" min="1" step="1"
                      className="block w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 font-bold text-gray-900 bg-white transition-all"
                      value={years} onChange={(e) => setYears(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">APY (%)</label>
                    <input 
                      type="number" step="0.1" min="0"
                      className="block w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 font-bold text-gray-900 bg-white transition-all"
                      value={interestRate} onChange={(e) => setInterestRate(e.target.value)}
                    />
                  </div>
                </div>
              </>
            ) : (
              <>
                <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2 border-b pb-4">
                  <Target className="w-5 h-5 text-sky-500" /> Goal Details
                </h3>

                <div>
                  <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Savings Goal</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <DollarSign className="h-5 w-5 text-sky-500" />
                    </div>
                    <input 
                      type="number" min="0" step="1000"
                      className="block w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-sky-500 focus:border-sky-500 font-bold text-gray-900 bg-gray-50 transition-all"
                      value={savingsGoal} onChange={(e) => setSavingsGoal(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Initial Deposit</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <DollarSign className="h-5 w-5 text-sky-500" />
                    </div>
                    <input 
                      type="number" min="0" step="100"
                      className="block w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-sky-500 focus:border-sky-500 font-bold text-gray-900 bg-gray-50 transition-all"
                      value={goalInitial} onChange={(e) => setGoalInitial(e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Timeline (Yrs)</label>
                    <input 
                      type="number" min="1" step="1"
                      className="block w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-sky-500 focus:border-sky-500 font-bold text-gray-900 bg-white transition-all"
                      value={goalYears} onChange={(e) => setGoalYears(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">APY (%)</label>
                    <input 
                      type="number" step="0.1" min="0"
                      className="block w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-sky-500 focus:border-sky-500 font-bold text-gray-900 bg-white transition-all"
                      value={goalRate} onChange={(e) => setGoalRate(e.target.value)}
                    />
                  </div>
                </div>
              </>
            )}

         </div>

         {/* Results */}
         <div className="lg:col-span-2 space-y-8">
            
            {results && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-500 space-y-8">
                 
                 {/* Top Summary */}
                 {mode === 'grow' ? (
                   <div className="bg-emerald-50 p-8 md:p-10 rounded-3xl border border-emerald-200 text-center relative overflow-hidden">
                      <p className="text-emerald-800 font-bold uppercase tracking-widest text-sm mb-4">Total Savings Balance</p>
                      <div className="text-6xl md:text-8xl font-black text-emerald-600 tracking-tighter mb-4">
                         {formatCurrency(results.finalBalance)}
                      </div>
                      <div className="flex items-center justify-center gap-2 text-emerald-700 font-medium bg-emerald-100/50 inline-block px-4 py-2 rounded-lg">
                         <Sparkles className="w-4 h-4" /> You earned {formatCurrency(results.totalInterest)} in interest!
                      </div>
                   </div>
                 ) : (
                   <div className="bg-sky-50 p-8 md:p-10 rounded-3xl border border-sky-200 text-center relative overflow-hidden">
                      <p className="text-sky-800 font-bold uppercase tracking-widest text-sm mb-4">Required Monthly Savings</p>
                      <div className="text-6xl md:text-8xl font-black text-sky-600 tracking-tighter mb-4">
                         {formatCurrency(results.requiredMonthly)}
                      </div>
                      <p className="text-sky-700 font-medium bg-sky-100/50 inline-block px-4 py-2 rounded-lg">
                         Save this every month to reach {formatCurrency(parseFloat(savingsGoal))} in {goalYears} years.
                      </p>
                   </div>
                 )}

                 {/* Chart */}
                 <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200">
                    <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-gray-400" /> Growth Over Time
                    </h3>
                    <div className="h-[300px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                          <defs>
                            <linearGradient id="colorPrincipal" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor={mode === 'grow' ? "#10b981" : "#0ea5e9"} stopOpacity={0.3}/>
                              <stop offset="95%" stopColor={mode === 'grow' ? "#10b981" : "#0ea5e9"} stopOpacity={0}/>
                            </linearGradient>
                            <linearGradient id="colorInterest" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8}/>
                              <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.1}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                          <XAxis 
                            dataKey="year" 
                            axisLine={false} 
                            tickLine={false} 
                            tickFormatter={(value) => `Yr ${value}`}
                            dy={10}
                          />
                          <YAxis 
                            axisLine={false} 
                            tickLine={false} 
                            tickFormatter={(value) => `$${(value / 1000)}k`}
                            dx={-10}
                          />
                          <Tooltip 
                            formatter={(value: number) => formatCurrency(value)}
                            labelFormatter={(label) => `Year ${label}`}
                            contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                          />
                          <Area 
                            type="monotone" 
                            dataKey="total" 
                            name="Total Balance"
                            stroke="none" 
                            fill="none" 
                          />
                          <Area 
                            type="monotone" 
                            dataKey="principal" 
                            name="Total Principal"
                            stroke={mode === 'grow' ? "#10b981" : "#0ea5e9"}
                            strokeWidth={3}
                            fillOpacity={1} 
                            fill="url(#colorPrincipal)" 
                          />
                          <Area 
                            type="monotone" 
                            dataKey="interest" 
                            name="Earned Interest"
                            stroke="#f59e0b" 
                            strokeWidth={3}
                            fillOpacity={1} 
                            fill="url(#colorInterest)" 
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                 </div>

                 {/* Breakdown */}
                 <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 text-center">
                       <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">Total Principal</p>
                       <p className="text-xl font-black text-gray-900">{formatCurrency(results.totalContributions)}</p>
                    </div>
                    <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100 text-center">
                       <p className="text-amber-700 text-xs font-bold uppercase tracking-wider mb-1">Total Interest</p>
                       <p className="text-xl font-black text-amber-600">{formatCurrency(results.totalInterest)}</p>
                    </div>
                    <div className="bg-gray-900 p-4 rounded-2xl border border-gray-800 text-center col-span-2 md:col-span-1">
                       <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Final Balance</p>
                       <p className="text-xl font-black text-white">{formatCurrency(results.finalBalance)}</p>
                    </div>
                 </div>

              </div>
            )}

         </div>

      </div>
    </div>
  );
}
