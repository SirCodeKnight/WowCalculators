import React, { useState, useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';
import { Calculator, DollarSign, Percent, Calendar, HelpCircle } from 'lucide-react';

const COLORS = ['#0070f3', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#6b7280'];

export default function MortgageCalculator() {
  const [homePrice, setHomePrice] = useState<number>(400000);
  const [downPayment, setDownPayment] = useState<number>(20);
  const [downPaymentUnit, setDownPaymentUnit] = useState<"percent" | "dollar">("percent");
  const [loanTerm, setLoanTerm] = useState<number>(30);
  const [interestRate, setInterestRate] = useState<number>(6.73);

  const [includeTaxes, setIncludeTaxes] = useState<boolean>(true);
  const [propertyTaxes, setPropertyTaxes] = useState<number>(1.2);
  const [propertyTaxesUnit, setPropertyTaxesUnit] = useState<"percent" | "dollar">("percent");
  const [homeInsurance, setHomeInsurance] = useState<number>(1500);
  const [pmi, setPmi] = useState<number>(0);
  const [hoa, setHoa] = useState<number>(0);
  const [otherCosts, setOtherCosts] = useState<number>(4000);

  const results = useMemo(() => {
    const downPaymentAmt = downPaymentUnit === 'percent' ? homePrice * (downPayment / 100) : downPayment;
    const principal = Math.max(0, homePrice - downPaymentAmt);
    
    const r = interestRate / 100 / 12;
    const n = loanTerm * 12;
    
    let monthlyPrincipalAndInterest = 0;
    if (r === 0) {
      monthlyPrincipalAndInterest = principal / n;
    } else {
      monthlyPrincipalAndInterest = principal * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    }
    
    // Taxes and other costs
    const monthlyPropertyTaxes = includeTaxes ? (propertyTaxesUnit === 'percent' ? (homePrice * (propertyTaxes / 100)) / 12 : propertyTaxes / 12) : 0;
    const monthlyHomeInsurance = includeTaxes ? homeInsurance / 12 : 0;
    const monthlyPmi = includeTaxes ? pmi / 12 : 0;
    const monthlyHoa = includeTaxes ? hoa / 12 : 0;
    const monthlyOtherCosts = includeTaxes ? otherCosts / 12 : 0;

    const totalMonthly = monthlyPrincipalAndInterest + monthlyPropertyTaxes + monthlyHomeInsurance + monthlyPmi + monthlyHoa + monthlyOtherCosts;

    return {
      principal,
      downPaymentAmt,
      monthlyPrincipalAndInterest,
      monthlyPropertyTaxes,
      monthlyHomeInsurance,
      monthlyPmi,
      monthlyHoa,
      monthlyOtherCosts,
      totalMonthly,
      totalInterest: (monthlyPrincipalAndInterest * n) - principal,
      totalCostOfLoan: (monthlyPrincipalAndInterest * n),
      totalOutOfPocket: (totalMonthly * n) + downPaymentAmt
    };
  }, [homePrice, downPayment, downPaymentUnit, loanTerm, interestRate, includeTaxes, propertyTaxes, propertyTaxesUnit, homeInsurance, pmi, hoa, otherCosts]);

  const chartData = [
    { name: 'Principal & Interest', value: results.monthlyPrincipalAndInterest },
    { name: 'Property Taxes', value: results.monthlyPropertyTaxes },
    { name: 'Home Insurance', value: results.monthlyHomeInsurance },
    { name: 'PMI', value: results.monthlyPmi },
    { name: 'HOA', value: results.monthlyHoa },
    { name: 'Other Costs', value: results.monthlyOtherCosts }
  ].filter(d => d.value > 0);

  const formatCurrency = (val: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-6xl mx-auto">
      
      {/* Input Section */}
      <div className="lg:col-span-5 bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <Calculator className="w-5 h-5" /> Mortgage Details
        </h2>
        
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Home Price</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <DollarSign className="h-5 w-5 text-gray-400" />
              </div>
              <input type="number" className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-black focus:border-black sm:text-sm" value={homePrice} onChange={(e) => setHomePrice(Number(e.target.value))} />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Down Payment</label>
            <div className="flex gap-2">
              <input type="number" className="block w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-black focus:border-black sm:text-sm" value={downPayment} onChange={(e) => setDownPayment(Number(e.target.value))} />
              <select className="border border-gray-300 rounded-lg px-3 py-2.5 bg-gray-50 focus:ring-black focus:border-black sm:text-sm" value={downPaymentUnit} onChange={(e) => setDownPaymentUnit(e.target.value as any)}>
                <option value="percent">%</option>
                <option value="dollar">$</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Loan Term</label>
              <div className="flex items-center gap-2">
                <input type="number" className="block w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-black focus:border-black sm:text-sm" value={loanTerm} onChange={(e) => setLoanTerm(Number(e.target.value))} />
                <span className="text-gray-500 text-sm">years</span>
              </div>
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
        </div>

        <hr className="my-8 border-gray-200" />

        <div className="flex items-center mb-4">
          <input id="includeTaxes" type="checkbox" className="h-4 w-4 text-black border-gray-300 rounded focus:ring-black" checked={includeTaxes} onChange={(e) => setIncludeTaxes(e.target.checked)} />
          <label htmlFor="includeTaxes" className="ml-2 block text-sm font-medium text-gray-900">
            Include Taxes & Costs
          </label>
        </div>

        {includeTaxes && (
          <div className="space-y-4 bg-gray-50 p-4 rounded-xl border border-gray-100">
            <div>
              <label className="block text-sm text-gray-600 mb-1">Property Taxes (Annual)</label>
              <div className="flex gap-2">
                <input type="number" step="0.01" className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-black focus:border-black sm:text-sm" value={propertyTaxes} onChange={(e) => setPropertyTaxes(Number(e.target.value))} />
                <select className="border border-gray-300 rounded-md px-2 bg-white sm:text-sm" value={propertyTaxesUnit} onChange={(e) => setPropertyTaxesUnit(e.target.value as any)}>
                  <option value="percent">%</option>
                  <option value="dollar">$</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Home Insurance</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-2 flex items-center pointer-events-none"><DollarSign className="h-4 w-4 text-gray-400" /></div>
                  <input type="number" className="block w-full pl-8 pr-2 py-2 border border-gray-300 rounded-md sm:text-sm" value={homeInsurance} onChange={(e) => setHomeInsurance(Number(e.target.value))} />
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">HOA Fee (Annual)</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-2 flex items-center pointer-events-none"><DollarSign className="h-4 w-4 text-gray-400" /></div>
                  <input type="number" className="block w-full pl-8 pr-2 py-2 border border-gray-300 rounded-md sm:text-sm" value={hoa} onChange={(e) => setHoa(Number(e.target.value))} />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">PMI (Annual)</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-2 flex items-center pointer-events-none"><DollarSign className="h-4 w-4 text-gray-400" /></div>
                  <input type="number" className="block w-full pl-8 pr-2 py-2 border border-gray-300 rounded-md sm:text-sm" value={pmi} onChange={(e) => setPmi(Number(e.target.value))} />
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Other Costs</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-2 flex items-center pointer-events-none"><DollarSign className="h-4 w-4 text-gray-400" /></div>
                  <input type="number" className="block w-full pl-8 pr-2 py-2 border border-gray-300 rounded-md sm:text-sm" value={otherCosts} onChange={(e) => setOtherCosts(Number(e.target.value))} />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Results Section */}
      <div className="lg:col-span-7">
        <div className="bg-gray-900 text-white p-8 rounded-2xl shadow-xl sticky top-24">
          <p className="text-gray-400 text-sm font-medium mb-1 uppercase tracking-wider">Estimated Monthly Payment</p>
          <h3 className="text-5xl font-extrabold tracking-tight mb-8">
            {formatCurrency(results.totalMonthly)}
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
                <span className="text-2xl font-bold">{formatCurrency(results.monthlyPrincipalAndInterest)}</span>
                <span className="text-xs text-gray-400">P & I</span>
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
              <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">Total Loan Amount</p>
              <p className="text-xl font-semibold">{formatCurrency(results.principal)}</p>
            </div>
            <div>
              <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">Total Interest</p>
              <p className="text-xl font-semibold">{formatCurrency(results.totalInterest)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
