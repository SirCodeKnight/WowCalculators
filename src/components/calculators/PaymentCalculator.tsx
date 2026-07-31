import React, { useState, useEffect } from 'react';
import { DollarSign, Calendar, PieChart as PieChartIcon } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const COLORS = ['#e2e8f0', '#f43f5e']; // Principal (gray), Interest (rose)

export default function PaymentCalculator() {
  const [loanAmount, setLoanAmount] = useState<string>('25000');
  const [interestRate, setInterestRate] = useState<string>('7.5');
  const [termYears, setTermYears] = useState<string>('5');
  const [termMonths, setTermMonths] = useState<string>('0');

  const [results, setResults] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [loanAmount, interestRate, termYears, termMonths]);

  const calculate = () => {
    const principal = parseFloat(loanAmount);
    const rate = parseFloat(interestRate);
    const years = parseFloat(termYears) || 0;
    const months = parseFloat(termMonths) || 0;

    const totalMonths = (years * 12) + months;

    if (isNaN(principal) || principal <= 0 || isNaN(rate) || totalMonths <= 0) {
      setResults(null);
      return;
    }

    const monthlyRate = (rate / 100) / 12;
    
    let monthlyPayment = 0;
    if (monthlyRate === 0) {
      monthlyPayment = principal / totalMonths;
    } else {
      monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / (Math.pow(1 + monthlyRate, totalMonths) - 1);
    }

    const totalPaid = monthlyPayment * totalMonths;
    const totalInterest = totalPaid - principal;

    // Calculate payoff date
    const today = new Date();
    today.setMonth(today.getMonth() + totalMonths);
    const payoffDate = today.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

    setResults({
      monthlyPayment,
      totalInterest,
      totalPaid,
      payoffDate,
      chartData: [
        { name: 'Principal', value: principal },
        { name: 'Total Interest', value: totalInterest }
      ]
    });
  };

  const formatCurrency = (val: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Input Section */}
        <div className="lg:col-span-5 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200 space-y-6">
          
          <div>
            <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Loan Amount</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <DollarSign className="h-6 w-6 text-gray-400" />
              </div>
              <input 
                type="number" 
                className="block w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-rose-500 focus:border-rose-500 font-extrabold text-2xl bg-gray-50" 
                value={loanAmount} 
                onChange={(e) => setLoanAmount(e.target.value)} 
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Interest Rate (%)</label>
            <div className="relative">
              <input 
                type="number" step="0.1"
                className="block w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-rose-500 focus:border-rose-500 font-extrabold text-xl bg-gray-50" 
                value={interestRate} 
                onChange={(e) => setInterestRate(e.target.value)} 
              />
              <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-400 font-bold">
                %
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Loan Term</label>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative">
                <input 
                  type="number" min="0"
                  className="block w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-rose-500 focus:border-rose-500 font-extrabold text-xl bg-gray-50" 
                  value={termYears} 
                  onChange={(e) => setTermYears(e.target.value)} 
                />
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-400 font-bold text-sm">
                  YRS
                </div>
              </div>
              <div className="relative">
                <input 
                  type="number" min="0" max="11"
                  className="block w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-rose-500 focus:border-rose-500 font-extrabold text-xl bg-gray-50" 
                  value={termMonths} 
                  onChange={(e) => setTermMonths(e.target.value)} 
                />
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-400 font-bold text-sm">
                  MOS
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Results Section */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          
          {results ? (
            <>
              <div className="bg-gray-900 text-white p-8 md:p-10 rounded-3xl shadow-xl flex flex-col justify-center items-center relative overflow-hidden animate-in fade-in zoom-in-95 duration-300">
                <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
                  <Calendar className="w-64 h-64 text-rose-500" />
                </div>
                
                <div className="relative z-10 text-center w-full">
                  <p className="text-rose-400 font-bold uppercase tracking-widest text-sm mb-4">Estimated Monthly Payment</p>
                  <div className="text-6xl md:text-8xl font-black tracking-tighter mb-8">
                    {formatCurrency(results.monthlyPayment)}
                  </div>
                  
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 inline-block w-full max-w-sm">
                    <p className="text-gray-300 font-medium text-sm mb-1 uppercase tracking-wider">Debt-Free Date</p>
                    <p className="text-2xl font-bold text-white">{results.payoffDate}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1 animate-in fade-in slide-in-from-bottom-4 duration-500">
                
                <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm flex flex-col justify-center">
                  <div className="space-y-4">
                    <div>
                      <p className="text-gray-500 font-bold uppercase tracking-wider text-xs mb-1">Principal Amount</p>
                      <p className="text-2xl font-bold text-gray-900">{formatCurrency(parseFloat(loanAmount))}</p>
                    </div>
                    <div className="border-t border-gray-100 pt-4">
                      <p className="text-rose-500 font-bold uppercase tracking-wider text-xs mb-1">Total Interest Paid</p>
                      <p className="text-2xl font-bold text-rose-600">{formatCurrency(results.totalInterest)}</p>
                    </div>
                    <div className="border-t border-gray-100 pt-4">
                      <p className="text-gray-500 font-bold uppercase tracking-wider text-xs mb-1">Total Cost of Loan</p>
                      <p className="text-2xl font-bold text-gray-900">{formatCurrency(results.totalPaid)}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm flex flex-col items-center justify-center relative">
                   <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider absolute top-6 left-6">Cost Breakdown</h3>
                   <div className="h-[200px] w-full mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={results.chartData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={2}
                          dataKey="value"
                        >
                          {results.chartData.map((entry: any, index: number) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip 
                          formatter={(value: number) => formatCurrency(value)}
                          contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex gap-4 mt-2">
                     <div className="flex items-center gap-2 text-xs font-bold text-gray-500"><div className="w-3 h-3 rounded-full bg-slate-200"></div> Principal</div>
                     <div className="flex items-center gap-2 text-xs font-bold text-gray-500"><div className="w-3 h-3 rounded-full bg-rose-500"></div> Interest</div>
                  </div>
                </div>

              </div>
            </>
          ) : (
            <div className="w-full h-full min-h-[400px] border-2 border-dashed border-gray-200 rounded-3xl flex flex-col items-center justify-center text-gray-400 p-8 text-center">
              <DollarSign className="w-16 h-16 mb-4 opacity-50" />
              <p className="font-medium text-lg">Enter your loan details to calculate</p>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
