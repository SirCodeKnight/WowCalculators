import React, { useState, useEffect } from 'react';
import { LineChart as LineChartIcon, Table as TableIcon, DollarSign, ArrowRight, Save, CalendarDays } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function AmortizationCalculator() {
  const [loanAmount, setLoanAmount] = useState<string>('300000');
  const [interestRate, setInterestRate] = useState<string>('6.5');
  const [termYears, setTermYears] = useState<string>('30');
  const [extraPayment, setExtraPayment] = useState<string>('0');
  
  const [viewMode, setViewMode] = useState<'chart' | 'table'>('chart');

  const [results, setResults] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [loanAmount, interestRate, termYears, extraPayment]);

  const calculate = () => {
    const principal = parseFloat(loanAmount);
    const rate = parseFloat(interestRate);
    const years = parseInt(termYears) || 0;
    const extra = parseFloat(extraPayment) || 0;

    if (isNaN(principal) || principal <= 0 || isNaN(rate) || years <= 0) {
      setResults(null);
      return;
    }

    const totalMonths = years * 12;
    const monthlyRate = (rate / 100) / 12;
    
    // Standard Base Payment
    let baseMonthlyPayment = 0;
    if (monthlyRate === 0) {
      baseMonthlyPayment = principal / totalMonths;
    } else {
      baseMonthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / (Math.pow(1 + monthlyRate, totalMonths) - 1);
    }

    // Actual Payment (with extra)
    const actualMonthlyPayment = baseMonthlyPayment + extra;

    // Build Amortization Schedule
    let currentBalance = principal;
    const schedule = [];
    let totalInterestPaid = 0;
    let monthsTaken = 0;
    
    // For annual rollup chart
    let currentYear = 1;
    let yearInterest = 0;
    let yearPrincipal = 0;
    let yearStartBalance = principal;

    while (currentBalance > 0.01 && monthsTaken < totalMonths * 2) { // prevent infinite loop
      monthsTaken++;
      
      const interestForMonth = currentBalance * monthlyRate;
      let principalForMonth = actualMonthlyPayment - interestForMonth;

      if (principalForMonth > currentBalance) {
        principalForMonth = currentBalance;
        // Last payment might be smaller
      }

      currentBalance -= principalForMonth;
      totalInterestPaid += interestForMonth;
      
      yearInterest += interestForMonth;
      yearPrincipal += principalForMonth;

      if (monthsTaken % 12 === 0 || currentBalance <= 0.01) {
        schedule.push({
          year: currentYear,
          interest: Math.round(yearInterest),
          principal: Math.round(yearPrincipal),
          balance: Math.max(0, Math.round(currentBalance))
        });
        currentYear++;
        yearInterest = 0;
        yearPrincipal = 0;
      }
    }

    // Calculate Savings if Extra Payment was applied
    let baseTotalInterest = 0;
    if (extra > 0) {
      let bBalance = principal;
      let bMonths = 0;
      while (bBalance > 0.01 && bMonths < totalMonths * 2) {
        bMonths++;
        const iMonth = bBalance * monthlyRate;
        let pMonth = baseMonthlyPayment - iMonth;
        if (pMonth > bBalance) pMonth = bBalance;
        bBalance -= pMonth;
        baseTotalInterest += iMonth;
      }
    } else {
       baseTotalInterest = totalInterestPaid; // if no extra, base is same as actual
    }

    const interestSaved = Math.max(0, baseTotalInterest - totalInterestPaid);
    const monthsSaved = Math.max(0, totalMonths - monthsTaken);
    const yearsSaved = Math.floor(monthsSaved / 12);
    const remainingMonthsSaved = monthsSaved % 12;

    let timeSavedStr = '';
    if (yearsSaved > 0) timeSavedStr += `${yearsSaved} years `;
    if (remainingMonthsSaved > 0) timeSavedStr += `${remainingMonthsSaved} months`;

    setResults({
      baseMonthlyPayment,
      actualMonthlyPayment,
      totalInterestPaid,
      monthsTaken,
      schedule,
      interestSaved,
      timeSavedStr: timeSavedStr.trim()
    });
  };

  const formatCurrency = (val: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      
      {/* Settings Row */}
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          
          <div>
            <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Loan Amount</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <DollarSign className="h-5 w-5 text-gray-400" />
              </div>
              <input type="number" className="block w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-purple-500 focus:border-purple-500 font-extrabold text-xl bg-gray-50" value={loanAmount} onChange={(e) => setLoanAmount(e.target.value)} />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Interest Rate</label>
            <div className="relative">
              <input type="number" step="0.1" className="block w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-purple-500 focus:border-purple-500 font-extrabold text-xl bg-gray-50" value={interestRate} onChange={(e) => setInterestRate(e.target.value)} />
              <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-400 font-bold">%</div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Term</label>
            <div className="relative">
              <input type="number" className="block w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-purple-500 focus:border-purple-500 font-extrabold text-xl bg-gray-50" value={termYears} onChange={(e) => setTermYears(e.target.value)} />
              <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-400 font-bold text-sm">YRS</div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-purple-700 uppercase tracking-wider mb-2">Extra Monthly</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <DollarSign className="h-5 w-5 text-purple-400" />
              </div>
              <input type="number" className="block w-full pl-10 pr-4 py-3 border-2 border-purple-200 rounded-xl focus:ring-purple-500 focus:border-purple-500 font-extrabold text-xl bg-purple-50 text-purple-900" value={extraPayment} onChange={(e) => setExtraPayment(e.target.value)} />
            </div>
          </div>

        </div>
      </div>

      {results && (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          
          {/* Savings Banner */}
          {results.interestSaved > 0 && (
            <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-3xl p-6 md:p-8 text-white shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="bg-white/20 p-4 rounded-2xl">
                  <Save className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-emerald-100 font-bold uppercase tracking-wider text-sm mb-1">By paying extra, you save</h3>
                  <div className="text-3xl md:text-4xl font-black">{formatCurrency(results.interestSaved)}</div>
                </div>
              </div>
              <div className="hidden md:block"><ArrowRight className="w-8 h-8 text-emerald-200 opacity-50" /></div>
              <div className="flex items-center gap-4">
                <div className="bg-white/20 p-4 rounded-2xl">
                  <CalendarDays className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-emerald-100 font-bold uppercase tracking-wider text-sm mb-1">And pay off your loan</h3>
                  <div className="text-3xl md:text-4xl font-black">{results.timeSavedStr} <span className="font-bold text-2xl">early!</span></div>
                </div>
              </div>
            </div>
          )}

          {/* View Toggle & Content */}
          <div className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden">
            
            <div className="flex border-b border-gray-200">
              <button 
                className={`flex-1 py-4 flex items-center justify-center gap-2 font-bold transition-colors ${viewMode === 'chart' ? 'bg-purple-50 text-purple-700 border-b-2 border-purple-500' : 'text-gray-500 hover:bg-gray-50'}`}
                onClick={() => setViewMode('chart')}
              >
                <LineChartIcon className="w-5 h-5" /> Chart View
              </button>
              <button 
                className={`flex-1 py-4 flex items-center justify-center gap-2 font-bold transition-colors ${viewMode === 'table' ? 'bg-purple-50 text-purple-700 border-b-2 border-purple-500' : 'text-gray-500 hover:bg-gray-50'}`}
                onClick={() => setViewMode('table')}
              >
                <TableIcon className="w-5 h-5" /> Table View
              </button>
            </div>

            <div className="p-6 md:p-8">
              {viewMode === 'chart' ? (
                <div className="space-y-6">
                   <div className="flex justify-between items-center bg-gray-50 p-4 rounded-2xl border border-gray-100">
                     <div className="flex gap-6">
                       <div className="flex items-center gap-2"><div className="w-4 h-4 bg-purple-500 rounded"></div> <span className="text-sm font-bold text-gray-700">Principal Paid</span></div>
                       <div className="flex items-center gap-2"><div className="w-4 h-4 bg-rose-400 rounded"></div> <span className="text-sm font-bold text-gray-700">Interest Paid</span></div>
                     </div>
                     <div className="text-right">
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Total Interest</p>
                        <p className="text-2xl font-black text-rose-500">{formatCurrency(results.totalInterestPaid)}</p>
                     </div>
                   </div>

                   <div className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={results.schedule} margin={{ top: 10, right: 0, left: 10, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} tickFormatter={(val) => `Yr ${val}`}/>
                        <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} tickFormatter={(val) => `$${val/1000}k`}/>
                        <Tooltip 
                          formatter={(value: number) => formatCurrency(value)}
                          labelFormatter={(label) => `Year ${label}`}
                          contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Area type="monotone" dataKey="principal" stackId="1" stroke="#a855f7" fill="#a855f7" />
                        <Area type="monotone" dataKey="interest" stackId="1" stroke="#fb7185" fill="#fb7185" />
                      </AreaChart>
                    </ResponsiveContainer>
                   </div>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr>
                        <th className="py-4 px-6 bg-gray-50 font-bold text-gray-500 uppercase tracking-wider text-xs rounded-tl-xl border-b border-gray-200">Year</th>
                        <th className="py-4 px-6 bg-gray-50 font-bold text-gray-500 uppercase tracking-wider text-xs border-b border-gray-200 text-right">Principal Paid</th>
                        <th className="py-4 px-6 bg-gray-50 font-bold text-gray-500 uppercase tracking-wider text-xs border-b border-gray-200 text-right">Interest Paid</th>
                        <th className="py-4 px-6 bg-gray-50 font-bold text-gray-500 uppercase tracking-wider text-xs rounded-tr-xl border-b border-gray-200 text-right">Remaining Balance</th>
                      </tr>
                    </thead>
                    <tbody>
                      {results.schedule.map((row: any, i: number) => (
                        <tr key={i} className="hover:bg-gray-50 transition-colors">
                          <td className="py-4 px-6 border-b border-gray-100 font-bold text-gray-900">{row.year}</td>
                          <td className="py-4 px-6 border-b border-gray-100 font-medium text-purple-600 text-right">{formatCurrency(row.principal)}</td>
                          <td className="py-4 px-6 border-b border-gray-100 font-medium text-rose-500 text-right">{formatCurrency(row.interest)}</td>
                          <td className="py-4 px-6 border-b border-gray-100 font-extrabold text-gray-900 text-right">{formatCurrency(row.balance)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
