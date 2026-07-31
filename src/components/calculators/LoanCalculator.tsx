import React, { useState, useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';
import { Landmark, DollarSign, Percent, Calendar } from 'lucide-react';

export default function LoanCalculator() {
  const [loanAmount, setLoanAmount] = useState<number>(25000);
  const [interestRate, setInterestRate] = useState<number>(7.5);
  const [loanTermYears, setLoanTermYears] = useState<number>(5);
  const [extraPayment, setExtraPayment] = useState<number>(0);

  const results = useMemo(() => {
    const P = loanAmount;
    const r = interestRate / 100 / 12;
    const n = loanTermYears * 12;

    let standardMonthlyPayment = 0;
    if (r === 0) {
      standardMonthlyPayment = P / n;
    } else {
      standardMonthlyPayment = P * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    }

    const actualMonthlyPayment = standardMonthlyPayment + extraPayment;

    let balance = P;
    let totalInterest = 0;
    let monthsTaken = 0;
    const schedule = [];

    // Iterative calculation to account for extra payments
    while (balance > 0 && monthsTaken < n * 2) { // cap at 2x term just in case
      monthsTaken++;
      const interestForMonth = balance * r;
      totalInterest += interestForMonth;
      
      let principalForMonth = actualMonthlyPayment - interestForMonth;
      
      if (balance - principalForMonth < 0) {
        principalForMonth = balance; // Last payment
      }
      
      balance -= principalForMonth;

      // Only save data points every few months to keep chart performant, plus the last month
      if (monthsTaken % Math.max(1, Math.floor(n / 20)) === 0 || balance <= 0) {
        schedule.push({
          month: monthsTaken,
          balance: Math.max(0, balance),
          totalInterest: totalInterest
        });
      }
    }

    const standardTotalInterest = (standardMonthlyPayment * n) - P;
    const interestSaved = extraPayment > 0 ? standardTotalInterest - totalInterest : 0;
    const monthsSaved = extraPayment > 0 ? n - monthsTaken : 0;

    return {
      standardMonthlyPayment,
      actualMonthlyPayment: monthsTaken === 1 && balance === 0 ? P + totalInterest : actualMonthlyPayment, // handle 1 month payoff
      totalInterest,
      totalCost: P + totalInterest,
      monthsTaken,
      interestSaved,
      monthsSaved,
      schedule
    };
  }, [loanAmount, interestRate, loanTermYears, extraPayment]);

  const formatCurrency = (val: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 max-w-7xl mx-auto">
      {/* Input Section */}
      <div className="xl:col-span-4 bg-white p-6 rounded-3xl shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <Landmark className="w-5 h-5 text-indigo-600" /> Loan Details
        </h2>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Loan Amount</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <DollarSign className="h-5 w-5 text-gray-400" />
              </div>
              <input type="number" min="0" className="block w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-black focus:border-black text-lg font-medium" value={loanAmount} onChange={(e) => setLoanAmount(Number(e.target.value))} />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Interest Rate</label>
            <div className="relative">
              <input type="number" step="0.1" min="0" className="block w-full pl-4 pr-10 py-3 border border-gray-300 rounded-xl focus:ring-black focus:border-black text-lg font-medium" value={interestRate} onChange={(e) => setInterestRate(Number(e.target.value))} />
              <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                <Percent className="h-5 w-5 text-gray-400" />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Loan Term (Years)</label>
            <div className="relative">
              <input type="number" min="1" max="100" className="block w-full pl-4 pr-10 py-3 border border-gray-300 rounded-xl focus:ring-black focus:border-black text-lg font-medium" value={loanTermYears} onChange={(e) => setLoanTermYears(Number(e.target.value))} />
              <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                <Calendar className="h-5 w-5 text-gray-400" />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100">
            <label className="block text-sm font-medium text-indigo-600 mb-2">Extra Monthly Payment (Optional)</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <DollarSign className="h-5 w-5 text-indigo-300" />
              </div>
              <input type="number" min="0" className="block w-full pl-10 pr-4 py-3 border border-indigo-200 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 text-lg font-medium bg-indigo-50/30" value={extraPayment} onChange={(e) => setExtraPayment(Number(e.target.value))} />
            </div>
            <p className="text-xs text-gray-500 mt-2">See how much you save by paying extra.</p>
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div className="xl:col-span-8 flex flex-col gap-6">
        <div className="bg-gray-900 text-white p-8 rounded-3xl shadow-xl flex-1 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-3">
            <p className="text-gray-400 font-medium uppercase tracking-wider text-sm mb-1">Monthly Payment</p>
            <div className="text-6xl font-extrabold tracking-tight text-white mb-2">
              {formatCurrency(results.actualMonthlyPayment)}
            </div>
            {extraPayment > 0 && (
              <p className="text-indigo-300 text-sm font-medium">Includes {formatCurrency(extraPayment)} extra payment</p>
            )}
          </div>

          <div className="bg-white/10 rounded-2xl p-5 border border-white/5">
            <p className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1">Total Principal</p>
            <p className="text-2xl font-bold text-white">{formatCurrency(loanAmount)}</p>
          </div>
          <div className="bg-white/10 rounded-2xl p-5 border border-white/5">
            <p className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1">Total Interest</p>
            <p className="text-2xl font-bold text-white">{formatCurrency(results.totalInterest)}</p>
          </div>
          <div className="bg-white/10 rounded-2xl p-5 border border-white/5">
            <p className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1">Total Cost</p>
            <p className="text-2xl font-bold text-white">{formatCurrency(results.totalCost)}</p>
          </div>

          {extraPayment > 0 && (
            <div className="md:col-span-3 bg-indigo-500/20 border border-indigo-500/50 rounded-2xl p-5 flex items-center justify-between">
              <div>
                <p className="text-indigo-200 text-sm font-medium mb-1">Interest Saved</p>
                <p className="text-2xl font-bold text-indigo-300">{formatCurrency(results.interestSaved)}</p>
              </div>
              <div className="text-right">
                <p className="text-indigo-200 text-sm font-medium mb-1">Time Saved</p>
                <p className="text-2xl font-bold text-indigo-300">{Math.floor(results.monthsSaved / 12)}y {results.monthsSaved % 12}m</p>
              </div>
            </div>
          )}
        </div>

        <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-200 shadow-sm">
          <h3 className="font-bold text-gray-900 mb-6">Amortization & Payoff Schedule</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={results.schedule} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis 
                  dataKey="month" 
                  tickFormatter={(month) => `Yr ${Math.floor(month/12)}`}
                  stroke="#9ca3af"
                  fontSize={12}
                  tickMargin={10}
                />
                <YAxis 
                  stroke="#9ca3af" 
                  fontSize={12}
                  tickFormatter={(val) => `$${(val / 1000).toFixed(0)}k`}
                />
                <RechartsTooltip 
                  formatter={(value: number) => formatCurrency(value)}
                  labelFormatter={(label) => `Month ${label}`}
                  contentStyle={{ borderRadius: '12px', border: 'none', backgroundColor: '#111827', color: '#fff' }}
                  itemStyle={{ color: '#fff', fontSize: '14px' }}
                />
                <Area type="monotone" dataKey="balance" name="Remaining Balance" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorBalance)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
