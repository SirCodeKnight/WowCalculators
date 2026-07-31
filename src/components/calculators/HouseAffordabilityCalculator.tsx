import React, { useState, useEffect } from 'react';
import { Home, DollarSign, Wallet, Scale, AlertCircle } from 'lucide-react';

export default function HouseAffordabilityCalculator() {
  const [annualIncome, setAnnualIncome] = useState<string>('100000');
  const [monthlyDebt, setMonthlyDebt] = useState<string>('500'); // car loans, student loans, credit cards
  const [downPayment, setDownPayment] = useState<string>('40000');
  const [interestRate, setInterestRate] = useState<string>('6.5');
  const [loanTerm, setLoanTerm] = useState<string>('30');
  
  // Estimates for taxes/insurance
  const [propertyTaxRate, setPropertyTaxRate] = useState<string>('1.2'); // annual %
  const [homeInsurance, setHomeInsurance] = useState<string>('1200'); // annual

  const [results, setResults] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [annualIncome, monthlyDebt, downPayment, interestRate, loanTerm, propertyTaxRate, homeInsurance]);

  const calculate = () => {
    const income = parseFloat(annualIncome) || 0;
    const debt = parseFloat(monthlyDebt) || 0;
    const down = parseFloat(downPayment) || 0;
    const rate = parseFloat(interestRate) || 0;
    const years = parseFloat(loanTerm) || 30;
    const taxRate = parseFloat(propertyTaxRate) || 0;
    const insurance = parseFloat(homeInsurance) || 0;

    if (income <= 0) {
      setResults(null);
      return;
    }

    const monthlyIncome = income / 12;

    // 28/36 Rule
    // Max housing payment should not exceed 28% of gross monthly income
    const maxHousingPayment28 = monthlyIncome * 0.28;
    
    // Total debt (housing + other) should not exceed 36% of gross monthly income
    const maxTotalDebtPayment36 = monthlyIncome * 0.36;
    const maxHousingPayment36 = maxTotalDebtPayment36 - debt;

    // The actual max allowed monthly housing payment is the lower of the two rules
    const maxAllowedMonthlyHousing = Math.min(maxHousingPayment28, maxHousingPayment36);

    if (maxAllowedMonthlyHousing <= 0) {
      setResults({ affordable: false, debtTooHigh: true, maxAllowedMonthlyHousing: 0, maxHomePrice: 0 });
      return;
    }

    // Now we must reverse-engineer the max home price.
    // Housing payment = P&I + Taxes + Insurance
    // Monthly Taxes = (HomePrice * TaxRate) / 12
    // Monthly Insurance = Insurance / 12 (assuming flat for simplicity, though it scales with home price)
    
    const monthlyInsurance = insurance / 12;
    
    // So: P&I + (HomePrice * TaxRate / 12) = maxAllowed - monthlyInsurance
    const monthlyAvailableForLoanAndTax = maxAllowedMonthlyHousing - monthlyInsurance;

    if (monthlyAvailableForLoanAndTax <= 0) {
       setResults({ affordable: false, debtTooHigh: false, maxAllowedMonthlyHousing, maxHomePrice: 0 });
       return;
    }

    // P&I formula: P = L * [ c(1+c)^n ] / [ (1+c)^n - 1 ]
    // L = HomePrice - DownPayment
    // P&I = (HomePrice - DownPayment) * amortizationFactor
    
    const c = (rate / 100) / 12;
    const n = years * 12;
    
    let amortizationFactor = 0;
    if (c > 0) {
       amortizationFactor = (c * Math.pow(1 + c, n)) / (Math.pow(1 + c, n) - 1);
    } else {
       amortizationFactor = 1 / n;
    }

    // monthlyAvailableForLoanAndTax = (HomePrice - DownPayment)*amortizationFactor + HomePrice*(TaxRate/100/12)
    // monthlyAvailableForLoanAndTax = HomePrice*amortizationFactor - DownPayment*amortizationFactor + HomePrice*(TaxRate/100/12)
    // monthlyAvailableForLoanAndTax + DownPayment*amortizationFactor = HomePrice * (amortizationFactor + TaxRate/100/12)
    
    const monthlyTaxFactor = (taxRate / 100) / 12;
    
    const maxHomePrice = (monthlyAvailableForLoanAndTax + (down * amortizationFactor)) / (amortizationFactor + monthlyTaxFactor);
    
    const loanAmount = maxHomePrice - down;
    const monthlyPI = Math.max(0, loanAmount) * amortizationFactor;
    const monthlyTax = maxHomePrice * monthlyTaxFactor;

    // Check which rule limited the buyer
    const limitingRule = maxHousingPayment28 < maxHousingPayment36 ? '28% Rule (Income)' : '36% Rule (Existing Debt)';

    setResults({
      affordable: true,
      maxHomePrice,
      maxAllowedMonthlyHousing,
      limitingRule,
      monthlyPI,
      monthlyTax,
      monthlyInsurance,
      maxHousingPayment28,
      maxHousingPayment36,
      debt
    });
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="bg-emerald-900 rounded-3xl p-8 md:p-12 text-white shadow-xl relative overflow-hidden">
         <div className="absolute top-0 right-0 opacity-10 transform translate-x-1/4 -translate-y-1/4 pointer-events-none">
           <Home className="w-96 h-96" />
         </div>
         <div className="relative z-10">
           <h2 className="text-3xl font-black mb-4 flex items-center gap-3">
              House Affordability Calculator
           </h2>
           <p className="text-emerald-100 text-lg max-w-2xl">
              Find out exactly how much house you can afford based on your income and existing debt, using the industry standard 28/36 rule.
           </p>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         
         {/* Inputs */}
         <div className="lg:col-span-1 bg-white p-6 rounded-3xl shadow-sm border border-gray-200 space-y-6">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2 border-b pb-4">
              <Wallet className="w-5 h-5 text-emerald-500" /> Financial Profile
            </h3>

            <div>
              <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Gross Annual Income</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <DollarSign className="h-5 w-5 text-emerald-500" />
                </div>
                <input 
                  type="number" min="0" step="1000"
                  className="block w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 font-bold text-gray-900 bg-gray-50 transition-all"
                  value={annualIncome} onChange={(e) => setAnnualIncome(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Total Monthly Debt</label>
              <p className="text-xs text-gray-400 mb-2">Car payments, student loans, minimum credit card payments.</p>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <DollarSign className="h-5 w-5 text-gray-400" />
                </div>
                <input 
                  type="number" min="0" step="50"
                  className="block w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 font-bold text-gray-900 bg-gray-50 transition-all"
                  value={monthlyDebt} onChange={(e) => setMonthlyDebt(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Down Payment</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <DollarSign className="h-5 w-5 text-gray-400" />
                </div>
                <input 
                  type="number" min="0" step="1000"
                  className="block w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 font-bold text-gray-900 bg-gray-50 transition-all"
                  value={downPayment} onChange={(e) => setDownPayment(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Interest Rate (%)</label>
                <input 
                  type="number" step="0.1" min="0"
                  className="block w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 font-bold text-gray-900 bg-white transition-all"
                  value={interestRate} onChange={(e) => setInterestRate(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Loan Term (Yrs)</label>
                <select 
                  className="block w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 font-bold text-gray-900 bg-white transition-all"
                  value={loanTerm} onChange={(e) => setLoanTerm(e.target.value)}
                >
                  <option value="30">30 Years</option>
                  <option value="20">20 Years</option>
                  <option value="15">15 Years</option>
                </select>
              </div>
            </div>
         </div>

         {/* Results */}
         <div className="lg:col-span-2 space-y-8">
            
            {results && results.affordable && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-500 space-y-8">
                 
                 {/* Top Summary */}
                 <div className="bg-emerald-50 p-8 md:p-10 rounded-3xl border border-emerald-200 text-center relative overflow-hidden">
                    <p className="text-emerald-800 font-bold uppercase tracking-widest text-sm mb-4">Maximum Home Price</p>
                    <div className="text-6xl md:text-8xl font-black text-emerald-600 tracking-tighter mb-4">
                       {formatCurrency(results.maxHomePrice)}
                    </div>
                    <p className="text-emerald-700 font-medium bg-emerald-100/50 inline-block px-4 py-2 rounded-lg">
                       Max Monthly Payment: <span className="font-bold">{formatCurrency(results.maxAllowedMonthlyHousing)}</span>
                    </p>
                 </div>

                 {/* The 28/36 Rule Analysis */}
                 <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200">
                    <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2 border-b pb-4 mb-6">
                      <Scale className="w-5 h-5 text-indigo-500" /> The 28/36 Rule Analysis
                    </h3>
                    
                    <p className="text-gray-600 mb-6">Lenders look at two ratios to determine how much you can borrow. They will always use the lower of the two numbers.</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <div className={`p-6 rounded-2xl border-2 ${results.limitingRule.includes('28') ? 'border-rose-400 bg-rose-50' : 'border-gray-100 bg-gray-50'}`}>
                          <h4 className="font-bold text-gray-900 mb-2">The 28% Rule (Front-End)</h4>
                          <p className="text-sm text-gray-600 mb-4">Your housing payment should not exceed 28% of your gross monthly income.</p>
                          <div className="text-2xl font-black text-gray-900">{formatCurrency(results.maxHousingPayment28)} / mo</div>
                          {results.limitingRule.includes('28') && (
                            <div className="mt-4 text-xs font-bold text-rose-600 bg-rose-100 inline-block px-2 py-1 rounded">THIS IS YOUR LIMIT</div>
                          )}
                       </div>

                       <div className={`p-6 rounded-2xl border-2 ${results.limitingRule.includes('36') ? 'border-rose-400 bg-rose-50' : 'border-gray-100 bg-gray-50'}`}>
                          <h4 className="font-bold text-gray-900 mb-2">The 36% Rule (Back-End)</h4>
                          <p className="text-sm text-gray-600 mb-4">Your housing payment PLUS existing debt should not exceed 36% of your income.</p>
                          <div className="text-2xl font-black text-gray-900">{formatCurrency(results.maxHousingPayment36)} / mo</div>
                          {results.limitingRule.includes('36') && (
                            <div className="mt-4 text-xs font-bold text-rose-600 bg-rose-100 inline-block px-2 py-1 rounded">DEBT IS LIMITING YOU</div>
                          )}
                       </div>
                    </div>
                 </div>

                 {/* Payment Breakdown */}
                 <div className="bg-gray-900 p-8 rounded-3xl text-white shadow-xl">
                    <h3 className="text-lg font-bold text-emerald-400 uppercase tracking-widest mb-6">Payment Breakdown</h3>
                    
                    <div className="space-y-4">
                       <div className="flex justify-between items-center py-2 border-b border-gray-800">
                          <span className="text-gray-300">Principal & Interest</span>
                          <span className="font-bold text-white text-xl">{formatCurrency(results.monthlyPI)}</span>
                       </div>
                       <div className="flex justify-between items-center py-2 border-b border-gray-800">
                          <span className="text-gray-300">Property Taxes (Est.)</span>
                          <span className="font-bold text-white text-xl">{formatCurrency(results.monthlyTax)}</span>
                       </div>
                       <div className="flex justify-between items-center py-2 border-b border-gray-800">
                          <span className="text-gray-300">Home Insurance (Est.)</span>
                          <span className="font-bold text-white text-xl">{formatCurrency(results.monthlyInsurance)}</span>
                       </div>
                       <div className="flex justify-between items-center pt-4">
                          <span className="font-bold text-emerald-400">Total Monthly Payment</span>
                          <span className="font-black text-white text-3xl">{formatCurrency(results.maxAllowedMonthlyHousing)}</span>
                       </div>
                    </div>
                 </div>

              </div>
            )}

            {results && !results.affordable && results.debtTooHigh && (
              <div className="bg-rose-50 p-8 rounded-3xl border border-rose-200 text-center animate-in fade-in">
                 <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-4" />
                 <h3 className="text-xl font-bold text-rose-900 mb-2">Too Much Existing Debt</h3>
                 <p className="text-rose-700">According to the 36% rule, your current monthly debt obligations are too high relative to your income to afford a mortgage. Try paying down your debt or increasing your income.</p>
              </div>
            )}

         </div>

      </div>
    </div>
  );
}
