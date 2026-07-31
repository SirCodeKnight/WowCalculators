import React, { useState, useEffect } from 'react';
import { Briefcase, DollarSign, Percent, AlertTriangle, TrendingUp, HelpCircle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const IRS_LIMIT_2024 = 23000;

export default function FourOhOneKCalculator() {
  const [currentBalance, setCurrentBalance] = useState<string>('20000');
  const [currentAge, setCurrentAge] = useState<string>('30');
  const [retireAge, setRetireAge] = useState<string>('65');
  
  const [salary, setSalary] = useState<string>('75000');
  const [contributionPercent, setContributionPercent] = useState<string>('10');
  
  const [matchPercent, setMatchPercent] = useState<string>('50');
  const [matchLimit, setMatchLimit] = useState<string>('6');
  
  const [annualReturn, setAnnualReturn] = useState<string>('7');

  const [results, setResults] = useState<any>(null);
  const [warnings, setWarnings] = useState<string[]>([]);

  useEffect(() => {
    calculate();
  }, [currentBalance, currentAge, retireAge, salary, contributionPercent, matchPercent, matchLimit, annualReturn]);

  const calculate = () => {
    const balance = parseFloat(currentBalance) || 0;
    const age1 = parseInt(currentAge) || 0;
    const age2 = parseInt(retireAge) || 0;
    const sal = parseFloat(salary) || 0;
    const contPct = (parseFloat(contributionPercent) || 0) / 100;
    const mPct = (parseFloat(matchPercent) || 0) / 100;
    const mLimit = (parseFloat(matchLimit) || 0) / 100;
    const rate = (parseFloat(annualReturn) || 0) / 100;

    const years = age2 - age1;
    
    if (years <= 0 || sal <= 0) {
      setResults(null);
      setWarnings([]);
      return;
    }

    let calculatedContribution = sal * contPct;
    const warns = [];

    if (calculatedContribution > IRS_LIMIT_2024) {
      calculatedContribution = IRS_LIMIT_2024;
      warns.push(`Your planned contribution exceeds the 2024 IRS limit of $${IRS_LIMIT_2024.toLocaleString()}. The projection has been capped at the limit.`);
    }

    const employeeMonthly = calculatedContribution / 12;

    // Calculate Employer Match
    // Employer matches mPct of your contribution, up to mLimit of your salary
    const matchedSalaryPct = Math.min(contPct, mLimit); 
    const employerContribution = sal * matchedSalaryPct * mPct;
    const employerMonthly = employerContribution / 12;

    let current = balance;
    let totalEmployee = balance;
    let totalEmployer = 0;
    let chartData = [];
    
    chartData.push({
      age: age1,
      you: Math.round(totalEmployee),
      employer: 0,
      interest: 0,
      total: Math.round(current)
    });

    for (let i = 1; i <= years; i++) {
      let yearInterest = 0;
      
      for (let m = 0; m < 12; m++) {
        current += employeeMonthly + employerMonthly;
        totalEmployee += employeeMonthly;
        totalEmployer += employerMonthly;
        
        const monthlyInterest = current * (rate / 12);
        current += monthlyInterest;
      }

      chartData.push({
        age: age1 + i,
        you: Math.round(totalEmployee),
        employer: Math.round(totalEmployer),
        interest: Math.max(0, Math.round(current - totalEmployee - totalEmployer)),
        total: Math.round(current)
      });
    }

    setWarnings(warns);
    setResults({
      finalBalance: Math.round(current),
      totalEmployee: Math.round(totalEmployee),
      totalEmployer: Math.round(totalEmployer),
      totalInterest: Math.max(0, Math.round(current - totalEmployee - totalEmployer)),
      employeeAnnual: calculatedContribution,
      employerAnnual: employerContribution,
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
            <Briefcase className="w-6 h-6 text-sky-500" /> 401(k) Details
          </h2>

          <div className="space-y-5">
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Current Age</label>
                <input type="number" className="block w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-sky-500 focus:border-sky-500 font-bold bg-gray-50" value={currentAge} onChange={(e) => setCurrentAge(e.target.value)} />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Retire Age</label>
                <input type="number" className="block w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-sky-500 focus:border-sky-500 font-bold bg-gray-50" value={retireAge} onChange={(e) => setRetireAge(e.target.value)} />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Current 401(k) Balance</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><DollarSign className="h-5 w-5 text-gray-400" /></div>
                <input type="number" className="block w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-sky-500 focus:border-sky-500 font-bold bg-gray-50" value={currentBalance} onChange={(e) => setCurrentBalance(e.target.value)} />
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100">
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Annual Salary</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><DollarSign className="h-5 w-5 text-gray-400" /></div>
                <input type="number" className="block w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-sky-500 focus:border-sky-500 font-bold bg-gray-50" value={salary} onChange={(e) => setSalary(e.target.value)} />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Your Contribution</label>
              <div className="relative">
                <input type="number" step="1" className="block w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-sky-500 focus:border-sky-500 font-bold bg-gray-50 text-sky-700" value={contributionPercent} onChange={(e) => setContributionPercent(e.target.value)} />
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-400 font-bold">%</div>
              </div>
            </div>

            <div className="bg-sky-50 p-4 rounded-2xl border border-sky-100 space-y-4">
               <h3 className="text-xs font-bold text-sky-800 uppercase tracking-wider flex items-center gap-1"><Briefcase className="w-4 h-4"/> Employer Match</h3>
               <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Employer matches</label>
                  <div className="relative">
                    <input type="number" className="block w-full px-3 py-2 border border-sky-200 rounded-lg focus:ring-sky-500 font-bold text-sm bg-white" value={matchPercent} onChange={(e) => setMatchPercent(e.target.value)} />
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none"><Percent className="h-4 w-4 text-gray-400" /></div>
                  </div>
               </div>
               <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Up to limit of</label>
                  <div className="relative">
                    <input type="number" className="block w-full px-3 py-2 border border-sky-200 rounded-lg focus:ring-sky-500 font-bold text-sm bg-white" value={matchLimit} onChange={(e) => setMatchLimit(e.target.value)} />
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-gray-400 text-sm">% of salary</div>
                  </div>
               </div>
            </div>

            <div className="pt-4 border-t border-gray-100">
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Expected Annual Return</label>
              <div className="relative">
                <input type="number" step="0.1" className="block w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-sky-500 focus:border-sky-500 font-bold bg-gray-50" value={annualReturn} onChange={(e) => setAnnualReturn(e.target.value)} />
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-400 font-bold">%</div>
              </div>
            </div>

          </div>
        </div>

        {/* Results Section */}
        {results ? (
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {warnings.map((w, i) => (
              <div key={i} className="bg-amber-50 p-4 rounded-2xl border border-amber-200 flex gap-3 text-sm text-amber-800 font-medium items-start">
                 <AlertTriangle className="w-5 h-5 flex-shrink-0 text-amber-500" />
                 <p>{w}</p>
              </div>
            ))}

            <div className="bg-gray-900 p-8 rounded-3xl shadow-xl flex flex-col md:flex-row relative overflow-hidden text-white gap-8 items-center">
              <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
                <TrendingUp className="w-64 h-64 text-sky-400" />
              </div>
              
              <div className="relative z-10 w-full md:w-1/2">
                <p className="text-sky-300 font-bold uppercase tracking-wider text-xs mb-2">Projected Balance at Age {retireAge}</p>
                <div className="text-5xl md:text-6xl font-black tracking-tighter mb-4 text-white">
                  {formatCurrency(results.finalBalance)}
                </div>
              </div>

              <div className="relative z-10 w-full md:w-1/2 bg-white/10 p-6 rounded-2xl border border-white/10">
                 <p className="text-white/60 text-xs font-bold uppercase tracking-wider mb-4 border-b border-white/10 pb-2">Annual Contributions</p>
                 <div className="flex justify-between items-center mb-3">
                   <span className="font-medium text-sky-300">You Contribute</span>
                   <span className="font-bold text-lg">{formatCurrency(results.employeeAnnual)}/yr</span>
                 </div>
                 <div className="flex justify-between items-center">
                   <span className="font-medium text-emerald-300 flex items-center gap-1">Employer Match <Info className="w-4 h-4 opacity-50"/></span>
                   <span className="font-bold text-lg">{formatCurrency(results.employerAnnual)}/yr</span>
                 </div>
              </div>
            </div>

            <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-200 shadow-sm">
               <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-sky-500" /> 401(k) Growth Projection
              </h3>
              
              <div className="flex flex-wrap gap-6 mb-6">
                 <div className="flex items-center gap-2"><div className="w-4 h-4 bg-gray-300 rounded"></div> <span className="text-sm font-bold text-gray-700">Your Money: {formatCurrency(results.totalEmployee)}</span></div>
                 <div className="flex items-center gap-2"><div className="w-4 h-4 bg-emerald-400 rounded"></div> <span className="text-sm font-bold text-gray-700">Employer Match: {formatCurrency(results.totalEmployer)}</span></div>
                 <div className="flex items-center gap-2"><div className="w-4 h-4 bg-sky-500 rounded"></div> <span className="text-sm font-bold text-gray-700">Interest: {formatCurrency(results.totalInterest)}</span></div>
              </div>

              <div className="h-[350px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={results.chartData} margin={{ top: 10, right: 0, left: 10, bottom: 0 }}>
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
                      formatter={(value: number, name: string) => [formatCurrency(value), name.charAt(0).toUpperCase() + name.slice(1)]}
                      labelFormatter={(label) => `Age ${label}`}
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      itemStyle={{ fontWeight: 'bold' }}
                    />
                    <Area type="monotone" dataKey="you" stackId="1" stroke="#cbd5e1" fill="#cbd5e1" />
                    <Area type="monotone" dataKey="employer" stackId="1" stroke="#34d399" fill="#34d399" />
                    <Area type="monotone" dataKey="interest" stackId="1" stroke="#0ea5e9" fill="#0ea5e9" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>
        ) : (
          <div className="lg:col-span-8 flex flex-col items-center justify-center text-gray-400 p-8 text-center border-2 border-dashed border-gray-200 rounded-3xl min-h-[400px]">
             <Briefcase className="w-16 h-16 mb-4 opacity-50" />
             <p className="font-medium text-lg">Enter your 401(k) details to project your retirement savings</p>
          </div>
        )}

      </div>

    </div>
  );
}
