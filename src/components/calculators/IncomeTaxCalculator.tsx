import React, { useState, useEffect } from 'react';
import { Landmark, Briefcase, FileText, CheckCircle2, DollarSign, Percent } from 'lucide-react';

// 2024 Federal Tax Brackets
const BRACKETS_2024 = {
  single: [
    { rate: 0.10, upTo: 11600 },
    { rate: 0.12, upTo: 47150 },
    { rate: 0.22, upTo: 100525 },
    { rate: 0.24, upTo: 191950 },
    { rate: 0.32, upTo: 243725 },
    { rate: 0.35, upTo: 609350 },
    { rate: 0.37, upTo: Infinity }
  ],
  married: [
    { rate: 0.10, upTo: 23200 },
    { rate: 0.12, upTo: 94300 },
    { rate: 0.22, upTo: 201050 },
    { rate: 0.24, upTo: 383900 },
    { rate: 0.32, upTo: 487450 },
    { rate: 0.35, upTo: 731200 },
    { rate: 0.37, upTo: Infinity }
  ]
};

const STANDARD_DEDUCTION = {
  single: 14600,
  married: 29200
};

// FICA (Social Security & Medicare)
const FICA_RATE = 0.0765;
const SS_WAGE_BASE_LIMIT = 168600;

export default function IncomeTaxCalculator() {
  const [income, setIncome] = useState<string>('75000');
  const [filingStatus, setFilingStatus] = useState<'single' | 'married'>('single');
  const [stateTaxRate, setStateTaxRate] = useState<string>('4.5'); // flat estimate
  
  const [results, setResults] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [income, filingStatus, stateTaxRate]);

  const calculate = () => {
    const grossIncome = parseFloat(income);
    if (isNaN(grossIncome) || grossIncome < 0) {
      setResults(null);
      return;
    }

    const sTaxRate = parseFloat(stateTaxRate) || 0;

    // 1. Deductions
    const deduction = STANDARD_DEDUCTION[filingStatus];
    const taxableIncome = Math.max(0, grossIncome - deduction);

    // 2. Federal Tax Calculation
    let federalTax = 0;
    let prevBracketMax = 0;
    const brackets = BRACKETS_2024[filingStatus];
    
    let marginalRate = 0;

    for (let i = 0; i < brackets.length; i++) {
      const b = brackets[i];
      if (taxableIncome > prevBracketMax) {
        const taxableAmountInBracket = Math.min(taxableIncome, b.upTo) - prevBracketMax;
        federalTax += taxableAmountInBracket * b.rate;
        marginalRate = b.rate;
        prevBracketMax = b.upTo;
      } else {
        break;
      }
    }

    // 3. FICA Taxes (Social Security 6.2% up to limit, Medicare 1.45% unlimited)
    const ssTax = Math.min(grossIncome, SS_WAGE_BASE_LIMIT) * 0.062;
    const medTax = grossIncome * 0.0145;
    // Note: ignoring 0.9% additional medicare tax for very high earners for simplicity
    const ficaTax = ssTax + medTax;

    // 4. State Tax (flat estimate based on gross income for simplicity here)
    const stateTax = grossIncome * (sTaxRate / 100);

    // 5. Totals
    const totalTax = federalTax + ficaTax + stateTax;
    const netIncome = grossIncome - totalTax;

    const effectiveRate = grossIncome > 0 ? (totalTax / grossIncome) * 100 : 0;
    const federalEffectiveRate = grossIncome > 0 ? (federalTax / grossIncome) * 100 : 0;

    setResults({
      grossIncome,
      deduction,
      taxableIncome,
      federalTax,
      ficaTax,
      stateTax,
      totalTax,
      netIncome,
      marginalRate: marginalRate * 100,
      effectiveRate,
      federalEffectiveRate
    });
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-sky-800 to-indigo-900 rounded-3xl p-8 md:p-12 text-white shadow-xl relative overflow-hidden">
         <div className="absolute top-0 right-0 opacity-10 transform translate-x-1/4 -translate-y-1/4 pointer-events-none">
           <Landmark className="w-96 h-96" />
         </div>
         <div className="relative z-10">
           <h2 className="text-3xl font-black mb-4 flex items-center gap-3">
              2024 Income Tax Calculator
           </h2>
           <p className="text-sky-200 text-lg max-w-2xl">
              Estimate your federal, state, and payroll taxes to see your true take-home pay. Based on 2024 IRS tax brackets.
           </p>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         
         {/* Inputs */}
         <div className="lg:col-span-1 bg-white p-6 rounded-3xl shadow-sm border border-gray-200 space-y-6">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2 border-b pb-4">
              <FileText className="w-5 h-5 text-indigo-500" /> Tax Details
            </h3>

            <div>
              <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Gross Annual Income</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <DollarSign className="h-5 w-5 text-gray-400" />
                </div>
                <input 
                  type="number" 
                  className="block w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 font-bold text-gray-900 bg-gray-50"
                  value={income}
                  onChange={(e) => setIncome(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Filing Status</label>
              <div className="grid grid-cols-2 gap-2">
                 <button 
                   onClick={() => setFilingStatus('single')}
                   className={`py-2 text-sm font-bold rounded-lg border-2 transition-all ${filingStatus === 'single' ? 'bg-indigo-50 border-indigo-500 text-indigo-700' : 'border-gray-200 text-gray-500 hover:bg-gray-50'}`}
                 >
                   Single
                 </button>
                 <button 
                   onClick={() => setFilingStatus('married')}
                   className={`py-2 text-sm font-bold rounded-lg border-2 transition-all ${filingStatus === 'married' ? 'bg-indigo-50 border-indigo-500 text-indigo-700' : 'border-gray-200 text-gray-500 hover:bg-gray-50'}`}
                 >
                   Married Jointly
                 </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Est. State Tax %</label>
              <div className="relative">
                <input 
                  type="number" 
                  step="0.1"
                  className="block w-full pl-4 pr-10 py-3 border-2 border-gray-200 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 font-bold text-gray-900 bg-gray-50"
                  value={stateTaxRate}
                  onChange={(e) => setStateTaxRate(e.target.value)}
                />
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                  <Percent className="h-4 w-4 text-gray-400" />
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-1">State taxes vary widely. We use a flat percentage estimate here.</p>
            </div>
         </div>

         {/* Results */}
         <div className="lg:col-span-2 space-y-8">
            
            {results && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-500 space-y-8">
                 
                 {/* Top Summary Cards */}
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-emerald-50 p-6 rounded-3xl border border-emerald-100 flex flex-col justify-center">
                       <p className="text-emerald-800 text-sm font-bold uppercase tracking-wider mb-1">Take-Home Pay (Net)</p>
                       <div className="text-4xl md:text-5xl font-black text-emerald-600">{formatCurrency(results.netIncome)}</div>
                       <p className="text-emerald-700 text-sm mt-2 font-medium">Monthly: {formatCurrency(results.netIncome / 12)}</p>
                    </div>
                    <div className="bg-rose-50 p-6 rounded-3xl border border-rose-100 flex flex-col justify-center">
                       <p className="text-rose-800 text-sm font-bold uppercase tracking-wider mb-1">Total Taxes Paid</p>
                       <div className="text-4xl md:text-5xl font-black text-rose-600">{formatCurrency(results.totalTax)}</div>
                       <p className="text-rose-700 text-sm mt-2 font-medium">Effective Tax Rate: {results.effectiveRate.toFixed(1)}%</p>
                    </div>
                 </div>

                 {/* Detailed Breakdown */}
                 <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200">
                    <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2 border-b pb-4 mb-6">
                      <Briefcase className="w-5 h-5 text-indigo-500" /> 2024 Tax Breakdown
                    </h3>
                    
                    <div className="space-y-4 font-medium text-gray-700">
                       
                       <div className="flex justify-between items-center py-2">
                          <span>Gross Income</span>
                          <span className="font-bold text-gray-900">{formatCurrency(results.grossIncome)}</span>
                       </div>
                       
                       <div className="flex justify-between items-center py-2 text-gray-500">
                          <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4 text-emerald-500"/> Standard Deduction</span>
                          <span>- {formatCurrency(results.deduction)}</span>
                       </div>
                       
                       <div className="flex justify-between items-center py-2 border-b border-gray-100 pb-4">
                          <span>Taxable Income (Federal)</span>
                          <span className="font-bold text-gray-900">{formatCurrency(results.taxableIncome)}</span>
                       </div>

                       <div className="flex justify-between items-center py-2 text-rose-600 pt-4">
                          <span>Federal Income Tax</span>
                          <span>- {formatCurrency(results.federalTax)}</span>
                       </div>
                       <div className="flex justify-between items-center py-1 text-sm text-gray-400 pl-4">
                          <span>Marginal Bracket: {results.marginalRate}%</span>
                          <span>(Effective: {results.federalEffectiveRate.toFixed(1)}%)</span>
                       </div>

                       <div className="flex justify-between items-center py-2 text-rose-600">
                          <span>FICA (Social Security & Medicare)</span>
                          <span>- {formatCurrency(results.ficaTax)}</span>
                       </div>

                       <div className="flex justify-between items-center py-2 border-b border-gray-100 pb-4 text-rose-600">
                          <span>Est. State Tax ({stateTaxRate}%)</span>
                          <span>- {formatCurrency(results.stateTax)}</span>
                       </div>

                       <div className="flex justify-between items-center py-4 text-xl">
                          <span className="font-black text-gray-900 uppercase tracking-widest text-sm">Net Take-Home Pay</span>
                          <span className="font-black text-emerald-600">{formatCurrency(results.netIncome)}</span>
                       </div>

                    </div>
                 </div>

                 {/* Visual Bar */}
                 <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-200">
                    <p className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Where your money goes</p>
                    <div className="w-full h-8 flex rounded-xl overflow-hidden font-bold text-xs text-white">
                       <div style={{ width: `${(results.netIncome / results.grossIncome) * 100}%` }} className="bg-emerald-500 flex items-center justify-center overflow-hidden whitespace-nowrap px-2" title="Take Home">Take Home</div>
                       <div style={{ width: `${(results.federalTax / results.grossIncome) * 100}%` }} className="bg-indigo-500 flex items-center justify-center overflow-hidden whitespace-nowrap px-1" title="Federal">Fed</div>
                       <div style={{ width: `${(results.ficaTax / results.grossIncome) * 100}%` }} className="bg-sky-500 flex items-center justify-center overflow-hidden whitespace-nowrap px-1" title="FICA">FICA</div>
                       <div style={{ width: `${(results.stateTax / results.grossIncome) * 100}%` }} className="bg-rose-400 flex items-center justify-center overflow-hidden whitespace-nowrap px-1" title="State">State</div>
                    </div>
                 </div>

              </div>
            )}
         </div>

      </div>
    </div>
  );
}
