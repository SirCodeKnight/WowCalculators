import React, { useState, useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';
import { Calculator, DollarSign, Percent, Car } from 'lucide-react';

const COLORS = ['#0070f3', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

export default function AutoLoanCalculator() {
  const [autoPrice, setAutoPrice] = useState<number>(35000);
  const [tradeInValue, setTradeInValue] = useState<number>(5000);
  const [downPayment, setDownPayment] = useState<number>(2000);
  const [loanTermMonths, setLoanTermMonths] = useState<number>(60);
  const [interestRate, setInterestRate] = useState<number>(5.5);
  const [salesTax, setSalesTax] = useState<number>(7);
  const [fees, setFees] = useState<number>(300);
  const [includeTaxInLoan, setIncludeTaxInLoan] = useState<boolean>(true);

  const results = useMemo(() => {
    // Usually sales tax is applied to (Auto Price - Trade In)
    const taxableAmount = Math.max(0, autoPrice - tradeInValue);
    const totalTax = taxableAmount * (salesTax / 100);
    
    const principalAmount = autoPrice - tradeInValue - downPayment;
    
    // Total financed amount depends on whether tax and fees are rolled into the loan
    const financedAmount = Math.max(0, principalAmount + (includeTaxInLoan ? totalTax + fees : 0));
    
    const r = interestRate / 100 / 12;
    const n = loanTermMonths;
    
    let monthlyPayment = 0;
    if (r === 0) {
      monthlyPayment = financedAmount / n;
    } else {
      monthlyPayment = financedAmount * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    }
    
    const totalInterest = (monthlyPayment * n) - financedAmount;
    const totalCost = autoPrice + totalTax + fees + totalInterest;

    return {
      financedAmount,
      totalTax,
      totalInterest,
      monthlyPayment,
      totalCost,
      outOfPocketUpfront: includeTaxInLoan ? downPayment : downPayment + totalTax + fees
    };
  }, [autoPrice, tradeInValue, downPayment, loanTermMonths, interestRate, salesTax, fees, includeTaxInLoan]);

  const chartData = [
    { name: 'Vehicle Price (After Trade-in)', value: Math.max(0, autoPrice - tradeInValue) },
    { name: 'Total Interest', value: results.totalInterest },
    { name: 'Sales Tax', value: results.totalTax },
    { name: 'Fees', value: fees }
  ].filter(d => d.value > 0);

  const formatCurrency = (val: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-6xl mx-auto">
      {/* Input Section */}
      <div className="lg:col-span-5 bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <Car className="w-5 h-5" /> Auto Loan Details
        </h2>
        
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Auto Price</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <DollarSign className="h-5 w-5 text-gray-400" />
              </div>
              <input type="number" className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-black focus:border-black sm:text-sm" value={autoPrice} onChange={(e) => setAutoPrice(Number(e.target.value))} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Trade-in Value</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-2 flex items-center pointer-events-none"><DollarSign className="h-4 w-4 text-gray-400" /></div>
                <input type="number" className="block w-full pl-8 pr-2 py-2.5 border border-gray-300 rounded-lg focus:ring-black focus:border-black sm:text-sm" value={tradeInValue} onChange={(e) => setTradeInValue(Number(e.target.value))} />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Down Payment</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-2 flex items-center pointer-events-none"><DollarSign className="h-4 w-4 text-gray-400" /></div>
                <input type="number" className="block w-full pl-8 pr-2 py-2.5 border border-gray-300 rounded-lg focus:ring-black focus:border-black sm:text-sm" value={downPayment} onChange={(e) => setDownPayment(Number(e.target.value))} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Loan Term (Months)</label>
              <select className="block w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-white focus:ring-black focus:border-black sm:text-sm" value={loanTermMonths} onChange={(e) => setLoanTermMonths(Number(e.target.value))}>
                <option value="24">24 months (2 years)</option>
                <option value="36">36 months (3 years)</option>
                <option value="48">48 months (4 years)</option>
                <option value="60">60 months (5 years)</option>
                <option value="72">72 months (6 years)</option>
                <option value="84">84 months (7 years)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Interest Rate</label>
              <div className="relative">
                <input type="number" step="0.01" className="block w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-black focus:border-black sm:text-sm" value={interestRate} onChange={(e) => setInterestRate(Number(e.target.value))} />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <Percent className="h-4 w-4 text-gray-400" />
                </div>
              </div>
            </div>
          </div>

          <hr className="my-6 border-gray-200" />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sales Tax</label>
              <div className="relative">
                <input type="number" step="0.01" className="block w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-black focus:border-black sm:text-sm" value={salesTax} onChange={(e) => setSalesTax(Number(e.target.value))} />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <Percent className="h-4 w-4 text-gray-400" />
                </div>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Fees (Title, Reg)</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-2 flex items-center pointer-events-none"><DollarSign className="h-4 w-4 text-gray-400" /></div>
                <input type="number" className="block w-full pl-8 pr-2 py-2.5 border border-gray-300 rounded-lg focus:ring-black focus:border-black sm:text-sm" value={fees} onChange={(e) => setFees(Number(e.target.value))} />
              </div>
            </div>
          </div>

          <div className="flex items-center pt-2">
            <input id="includeTaxInLoan" type="checkbox" className="h-4 w-4 text-black border-gray-300 rounded focus:ring-black" checked={includeTaxInLoan} onChange={(e) => setIncludeTaxInLoan(e.target.checked)} />
            <label htmlFor="includeTaxInLoan" className="ml-2 block text-sm font-medium text-gray-900">
              Roll tax & fees into loan
            </label>
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div className="lg:col-span-7">
        <div className="bg-gray-900 text-white p-8 rounded-2xl shadow-xl sticky top-24">
          <p className="text-gray-400 text-sm font-medium mb-1 uppercase tracking-wider">Estimated Monthly Payment</p>
          <h3 className="text-5xl font-extrabold tracking-tight mb-8">
            {formatCurrency(results.monthlyPayment)}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="h-48 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip 
                    formatter={(value: number) => formatCurrency(value)}
                    contentStyle={{ borderRadius: '8px', border: 'none', backgroundColor: '#1f2937', color: '#fff' }}
                    itemStyle={{ color: '#fff' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none flex-col">
                <span className="text-2xl font-bold">{formatCurrency(results.totalCost)}</span>
                <span className="text-xs text-gray-400">Total Cost</span>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              {chartData.map((item, i) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }}></div>
                    <span className="text-gray-300">{item.name}</span>
                  </div>
                  <span className="font-semibold text-white">{formatCurrency(item.value)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-800 grid grid-cols-2 gap-4">
            <div>
              <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">Total Financed</p>
              <p className="text-xl font-semibold">{formatCurrency(results.financedAmount)}</p>
            </div>
            <div>
              <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">Out of Pocket Upfront</p>
              <p className="text-xl font-semibold">{formatCurrency(results.outOfPocketUpfront)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
