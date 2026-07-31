import React, { useState, useEffect } from 'react';
import { Home, DollarSign, PieChart, Info, Building2 } from 'lucide-react';

export default function RentCalculator() {
  const [mode, setMode] = useState<'afford' | 'required'>('afford');
  
  // Affordability Mode
  const [annualIncome, setAnnualIncome] = useState<string>('75000');
  
  // Required Salary Mode
  const [targetRent, setTargetRent] = useState<string>('2000');

  const [results, setResults] = useState<any>(null);

  useEffect(() => {
    if (mode === 'afford') {
      calculateAffordability();
    } else {
      calculateRequiredSalary();
    }
  }, [mode, annualIncome, targetRent]);

  const calculateAffordability = () => {
    const income = parseFloat(annualIncome);
    if (isNaN(income) || income <= 0) {
      setResults(null);
      return;
    }

    const monthlyIncome = income / 12;

    // 30% Rule (Standard)
    const maxRent30 = monthlyIncome * 0.30;
    
    // Conservative 25% Rule
    const maxRent25 = monthlyIncome * 0.25;

    // 40x Rule equivalent
    const maxRent40x = income / 40;

    setResults({
      mode: 'afford',
      monthlyIncome,
      maxRent30,
      maxRent25,
      maxRent40x
    });
  };

  const calculateRequiredSalary = () => {
    const rent = parseFloat(targetRent);
    if (isNaN(rent) || rent <= 0) {
      setResults(null);
      return;
    }

    // 40x Rule (Landlord standard)
    const requiredIncome40x = rent * 40;
    
    // 30% Rule equivalent (Rent is 30% of gross)
    // Rent = Gross * 0.30 => Gross = Rent / 0.30
    const requiredIncome30 = (rent / 0.30) * 12;

    // 25% Conservative
    const requiredIncome25 = (rent / 0.25) * 12;

    setResults({
      mode: 'required',
      rent,
      requiredIncome40x,
      requiredIncome30,
      requiredIncome25
    });
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      {/* Mode Selector */}
      <div className="flex bg-gray-100 p-1 rounded-2xl max-w-md mx-auto">
         <button 
           onClick={() => setMode('afford')}
           className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${mode === 'afford' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
         >
           <PieChart className="w-4 h-4" /> What can I afford?
         </button>
         <button 
           onClick={() => setMode('required')}
           className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${mode === 'required' ? 'bg-white text-emerald-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
         >
           <Building2 className="w-4 h-4" /> What salary do I need?
         </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Input */}
        <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200">
           {mode === 'afford' ? (
             <div className="space-y-6">
                <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2 border-b pb-4">
                  <DollarSign className="w-6 h-6 text-indigo-500" /> Your Income
                </h3>
                <div>
                  <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Gross Annual Salary</label>
                  <p className="text-xs text-gray-500 mb-3">Your income *before* taxes are taken out.</p>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <DollarSign className="h-6 w-6 text-indigo-500" />
                    </div>
                    <input 
                      type="number" min="0" step="1000"
                      className="block w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-2xl focus:ring-indigo-500 focus:border-indigo-500 font-black text-3xl text-gray-900 bg-gray-50 transition-all"
                      value={annualIncome} onChange={(e) => setAnnualIncome(e.target.value)}
                    />
                  </div>
                </div>
             </div>
           ) : (
             <div className="space-y-6">
                <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2 border-b pb-4">
                  <Home className="w-6 h-6 text-emerald-500" /> Target Apartment
                </h3>
                <div>
                  <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Monthly Rent</label>
                  <p className="text-xs text-gray-500 mb-3">The rent of the apartment you want to apply for.</p>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <DollarSign className="h-6 w-6 text-emerald-500" />
                    </div>
                    <input 
                      type="number" min="0" step="100"
                      className="block w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-2xl focus:ring-emerald-500 focus:border-emerald-500 font-black text-3xl text-gray-900 bg-gray-50 transition-all"
                      value={targetRent} onChange={(e) => setTargetRent(e.target.value)}
                    />
                  </div>
                </div>
             </div>
           )}
        </div>

        {/* Results */}
        {results && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-500 h-full flex flex-col justify-center">
             
             {results.mode === 'afford' ? (
                <div className="bg-indigo-900 p-8 md:p-10 rounded-3xl text-white shadow-xl relative overflow-hidden">
                   <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
                     <Home className="w-64 h-64 text-indigo-400" />
                   </div>
                   
                   <div className="relative z-10">
                     <p className="text-indigo-300 font-bold uppercase tracking-widest text-sm mb-2">Recommended Max Rent (30% Rule)</p>
                     <div className="text-5xl md:text-6xl font-black text-white tracking-tighter mb-8">
                       {formatCurrency(results.maxRent30)} <span className="text-2xl font-bold text-indigo-400">/mo</span>
                     </div>

                     <div className="space-y-4">
                        <div className="bg-indigo-800/50 p-4 rounded-xl border border-indigo-700 backdrop-blur-sm">
                           <div className="flex justify-between items-center mb-1">
                             <span className="text-sm font-bold text-indigo-200">The 40x Rule (Landlord Standard)</span>
                             <span className="font-bold text-white">{formatCurrency(results.maxRent40x)} /mo</span>
                           </div>
                           <p className="text-xs text-indigo-300">Many landlords require your annual income to be 40x the monthly rent to get approved.</p>
                        </div>
                        <div className="bg-indigo-800/50 p-4 rounded-xl border border-indigo-700 backdrop-blur-sm">
                           <div className="flex justify-between items-center mb-1">
                             <span className="text-sm font-bold text-indigo-200">Conservative (25% Rule)</span>
                             <span className="font-bold text-white">{formatCurrency(results.maxRent25)} /mo</span>
                           </div>
                           <p className="text-xs text-indigo-300">Safer if you have high student loans or credit card debt.</p>
                        </div>
                     </div>
                   </div>
                </div>
             ) : (
                <div className="bg-emerald-900 p-8 md:p-10 rounded-3xl text-white shadow-xl relative overflow-hidden">
                   <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
                     <DollarSign className="w-64 h-64 text-emerald-400" />
                   </div>
                   
                   <div className="relative z-10">
                     <p className="text-emerald-300 font-bold uppercase tracking-widest text-sm mb-2">Required Salary to Approve (40x Rule)</p>
                     <div className="text-5xl md:text-6xl font-black text-white tracking-tighter mb-8">
                       {formatCurrency(results.requiredIncome40x)} <span className="text-2xl font-bold text-emerald-400">/yr</span>
                     </div>

                     <div className="space-y-4">
                        <div className="bg-emerald-800/50 p-4 rounded-xl border border-emerald-700 backdrop-blur-sm">
                           <div className="flex items-start gap-3">
                             <Info className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                             <div>
                                <p className="text-sm text-emerald-100 font-medium mb-1">Landlords use the 40x rule to ensure your rent is exactly 30% of your gross income.</p>
                                <p className="text-xs text-emerald-300">If you make less than this, you will likely need a guarantor (who usually must make 80x the rent) to sign the lease with you.</p>
                             </div>
                           </div>
                        </div>
                     </div>
                   </div>
                </div>
             )}

          </div>
        )}

      </div>
    </div>
  );
}
