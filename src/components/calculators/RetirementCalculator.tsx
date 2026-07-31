import React, { useState, useEffect } from 'react';
import { Sunset, TrendingUp, DollarSign, Target, CheckCircle2, AlertTriangle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function RetirementCalculator() {
  const [currentAge, setCurrentAge] = useState<string>('30');
  const [retireAge, setRetireAge] = useState<string>('65');
  
  const [currentSavings, setCurrentSavings] = useState<string>('50000');
  const [monthlyContribution, setMonthlyContribution] = useState<string>('500');
  const [annualReturn, setAnnualReturn] = useState<string>('7');
  
  const [desiredIncome, setDesiredIncome] = useState<string>('60000');

  const [results, setResults] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [currentAge, retireAge, currentSavings, monthlyContribution, annualReturn, desiredIncome]);

  const calculate = () => {
    const startAge = parseInt(currentAge) || 0;
    const endAge = parseInt(retireAge) || 0;
    const principal = parseFloat(currentSavings) || 0;
    const pmt = parseFloat(monthlyContribution) || 0;
    const rate = (parseFloat(annualReturn) || 0) / 100;
    const targetIncome = parseFloat(desiredIncome) || 0;

    const yearsToGrow = endAge - startAge;

    if (yearsToGrow <= 0 || targetIncome <= 0) {
      setResults(null);
      return;
    }

    // 4% Rule: Nest Egg = Target Income * 25
    const requiredNestEgg = targetIncome * 25;

    let balance = principal;
    const monthlyRate = rate / 12;
    const chartData = [];
    
    chartData.push({ age: startAge, balance: Math.round(balance) });

    for (let i = 1; i <= yearsToGrow; i++) {
      for (let j = 0; j < 12; j++) {
        balance += pmt;
        balance += balance * monthlyRate;
      }
      chartData.push({ age: startAge + i, balance: Math.round(balance) });
    }

    const finalBalance = balance;
    const percentToGoal = Math.min(100, Math.round((finalBalance / requiredNestEgg) * 100));
    const isSuccess = finalBalance >= requiredNestEgg;
    
    // Calculate sustainable income based on 4% of projected nest egg
    const projectedIncome = finalBalance * 0.04;

    setResults({
      requiredNestEgg,
      finalBalance,
      percentToGoal,
      isSuccess,
      projectedIncome,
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
            <Sunset className="w-6 h-6 text-yellow-500" /> Retirement Plan
          </h2>

          <div className="space-y-4">
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Current Age</label>
                <input type="number" min="0" className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-yellow-500 focus:border-yellow-500 font-bold" value={currentAge} onChange={(e) => setCurrentAge(e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Retire Age</label>
                <input type="number" min="0" className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-yellow-500 focus:border-yellow-500 font-bold" value={retireAge} onChange={(e) => setRetireAge(e.target.value)} />
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100">
              <label className="block text-sm font-medium text-gray-700 mb-2">Current Savings</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><DollarSign className="h-5 w-5 text-gray-400" /></div>
                <input type="number" className="block w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-yellow-500 focus:border-yellow-500 font-bold" value={currentSavings} onChange={(e) => setCurrentSavings(e.target.value)} />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Monthly Contribution</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><DollarSign className="h-5 w-5 text-gray-400" /></div>
                <input type="number" className="block w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-yellow-500 focus:border-yellow-500 font-bold" value={monthlyContribution} onChange={(e) => setMonthlyContribution(e.target.value)} />
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100">
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <Target className="w-4 h-4 text-emerald-500" /> Desired Annual Income in Retirement
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><DollarSign className="h-5 w-5 text-gray-400" /></div>
                <input type="number" className="block w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-yellow-500 focus:border-yellow-500 font-bold text-lg" value={desiredIncome} onChange={(e) => setDesiredIncome(e.target.value)} />
              </div>
              <p className="text-xs text-gray-500 mt-2">How much money do you want to live on per year when you stop working?</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Est. Annual Return (%)</label>
              <input type="number" step="0.1" className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-yellow-500 focus:border-yellow-500 font-bold" value={annualReturn} onChange={(e) => setAnnualReturn(e.target.value)} />
            </div>

          </div>
        </div>

        {/* Results Section */}
        {results ? (
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            <div className={`p-8 md:p-10 rounded-3xl shadow-xl flex flex-col relative overflow-hidden ${results.isSuccess ? 'bg-emerald-900 text-white' : 'bg-gray-900 text-white'}`}>
              <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
                {results.isSuccess ? <CheckCircle2 className="w-64 h-64" /> : <AlertTriangle className="w-64 h-64" />}
              </div>
              
              <div className="relative z-10 w-full mb-8">
                <p className={`${results.isSuccess ? 'text-emerald-300' : 'text-gray-400'} font-bold uppercase tracking-wider text-sm mb-4`}>
                  Projected Nest Egg at Age {retireAge}
                </p>
                <div className="text-6xl md:text-8xl font-black tracking-tighter mb-4">
                  {formatCurrency(results.finalBalance)}
                </div>
                
                {/* Progress Bar */}
                <div className="w-full bg-black/30 rounded-full h-4 mb-2 overflow-hidden border border-white/10">
                  <div 
                    className={`h-4 rounded-full transition-all duration-1000 ${results.isSuccess ? 'bg-emerald-400' : 'bg-yellow-500'}`} 
                    style={{ width: `${results.percentToGoal}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-sm font-medium">
                  <span className={results.isSuccess ? 'text-emerald-200' : 'text-gray-400'}>0</span>
                  <span className={results.isSuccess ? 'text-emerald-200' : 'text-gray-400'}>Target: {formatCurrency(results.requiredNestEgg)}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm md:col-span-2">
                 <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-yellow-500" /> Growth Projection
                </h3>
                <div className="h-[250px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={results.chartData} margin={{ top: 10, right: 0, left: 10, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#eab308" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#eab308" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis 
                        dataKey="age" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{fill: '#94a3b8', fontSize: 12}}
                        tickFormatter={(val) => `Age ${val}`}
                      />
                      <YAxis 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{fill: '#94a3b8', fontSize: 12}}
                        tickFormatter={(value) => `$${value >= 1000000 ? (value/1000000).toFixed(1) + 'M' : value >= 1000 ? (value/1000).toFixed(0) + 'k' : value}`}
                      />
                      <Tooltip 
                        formatter={(value: number) => formatCurrency(value)}
                        labelFormatter={(label) => `Age ${label}`}
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      />
                      <Area type="monotone" dataKey="balance" stroke="#eab308" strokeWidth={3} fillOpacity={1} fill="url(#colorBalance)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
               </div>

               <div className={`p-6 rounded-3xl border shadow-sm flex flex-col justify-center text-center ${results.isSuccess ? 'bg-emerald-50 border-emerald-100' : 'bg-orange-50 border-orange-100'}`}>
                 <p className={`font-bold uppercase tracking-wider text-xs mb-2 ${results.isSuccess ? 'text-emerald-700' : 'text-orange-700'}`}>Safe Withdrawal Income</p>
                 <div className={`text-3xl font-black mb-4 ${results.isSuccess ? 'text-emerald-900' : 'text-orange-900'}`}>
                   {formatCurrency(results.projectedIncome)} <span className="text-lg font-bold">/yr</span>
                 </div>
                 
                 {results.isSuccess ? (
                   <p className="text-sm text-emerald-800 font-medium leading-relaxed">
                     Congratulations! Based on the 4% rule, your projected nest egg will safely provide your desired income.
                   </p>
                 ) : (
                   <p className="text-sm text-orange-800 font-medium leading-relaxed">
                     You are falling short of your target income. Try increasing your monthly contributions or pushing back your retirement age.
                   </p>
                 )}
               </div>
            </div>

          </div>
        ) : (
          <div className="lg:col-span-8 flex flex-col items-center justify-center text-gray-400 p-8 text-center border-2 border-dashed border-gray-200 rounded-3xl min-h-[400px]">
             <Sunset className="w-16 h-16 mb-4 opacity-50" />
             <p className="font-medium text-lg">Enter your retirement goals to see your projection</p>
          </div>
        )}

      </div>

    </div>
  );
}
