import React, { useState, useEffect } from 'react';
import { Utensils, Receipt, Users, DollarSign, SplitSquareHorizontal } from 'lucide-react';

const presetTips = [10, 15, 18, 20, 25];

export default function TipCalculator() {
  const [bill, setBill] = useState<string>('50.00');
  const [tipPercent, setTipPercent] = useState<number>(20);
  const [customTip, setCustomTip] = useState<string>('');
  const [split, setSplit] = useState<number>(1);

  const [results, setResults] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [bill, tipPercent, split]);

  const calculate = () => {
    const b = parseFloat(bill);
    
    if (isNaN(b) || b <= 0) {
      setResults(null);
      return;
    }

    const tipAmount = b * (tipPercent / 100);
    const total = b + tipAmount;
    
    const s = Math.max(1, split);
    const tipPerPerson = tipAmount / s;
    const totalPerPerson = total / s;

    const format = (num: number) => {
       return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(num);
    };

    setResults({
      tipAmount: format(tipAmount),
      totalAmount: format(total),
      tipPerPerson: format(tipPerPerson),
      totalPerPerson: format(totalPerPerson),
      isSplit: s > 1
    });
  };

  const handleCustomTipChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setCustomTip(val);
    const num = parseFloat(val);
    if (!isNaN(num)) {
       setTipPercent(num);
    }
  };

  const handlePresetClick = (val: number) => {
    setTipPercent(val);
    setCustomTip('');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Input Form */}
        <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200 space-y-8">
           
           <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2 border-b pb-4">
             <Receipt className="w-6 h-6 text-emerald-500" /> Bill Details
           </h2>

           <div>
             <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Total Bill</label>
             <div className="relative">
               <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                 <DollarSign className="h-6 w-6 text-emerald-500" />
               </div>
               <input 
                 type="number" 
                 min="0" 
                 step="0.01"
                 className="block w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-2xl focus:ring-emerald-500 focus:border-emerald-500 font-black text-3xl text-gray-900 bg-gray-50 transition-all" 
                 value={bill} 
                 onChange={(e) => setBill(e.target.value)} 
                 placeholder="0.00"
               />
             </div>
           </div>

           <div>
             <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-3">Tip Percentage</label>
             <div className="grid grid-cols-5 gap-2 mb-3">
               {presetTips.map(tip => (
                 <button 
                   key={tip}
                   onClick={() => handlePresetClick(tip)}
                   className={`py-3 rounded-xl font-bold text-sm transition-all ${tipPercent === tip && customTip === '' ? 'bg-emerald-500 text-white shadow-md transform -translate-y-0.5' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                 >
                   {tip}%
                 </button>
               ))}
             </div>
             <div className="relative">
               <input 
                 type="number" 
                 min="0"
                 placeholder="Custom %"
                 className={`block w-full px-4 py-3 border-2 rounded-xl font-bold transition-all ${customTip !== '' ? 'border-emerald-500 bg-emerald-50 text-emerald-900' : 'border-gray-200 bg-gray-50 text-gray-900 focus:border-emerald-500'}`}
                 value={customTip} 
                 onChange={handleCustomTipChange} 
               />
               {customTip !== '' && (
                 <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-emerald-500 font-bold">%</div>
               )}
             </div>
           </div>

           <div>
             <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-3 flex items-center gap-2">
               <Users className="w-4 h-4" /> Split Bill
             </label>
             <div className="flex items-center gap-4">
               <button 
                 onClick={() => setSplit(Math.max(1, split - 1))}
                 className="w-12 h-12 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center font-black text-xl text-gray-600 transition-colors"
               >
                 -
               </button>
               <div className="flex-1 text-center font-black text-2xl text-gray-900">
                 {split} {split === 1 ? 'Person' : 'People'}
               </div>
               <button 
                 onClick={() => setSplit(split + 1)}
                 className="w-12 h-12 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center font-black text-xl text-gray-600 transition-colors"
               >
                 +
               </button>
             </div>
           </div>

        </div>

        {/* Results Box */}
        {results ? (
           <div className="bg-gray-900 p-8 rounded-3xl text-white shadow-xl relative overflow-hidden flex flex-col justify-center animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
                <Utensils className="w-64 h-64 text-emerald-400" />
              </div>

              <div className="relative z-10 space-y-8 w-full">
                 
                 {/* Single Person View */}
                 <div className="bg-white/10 p-6 rounded-2xl border border-white/20 backdrop-blur-sm w-full text-center">
                    <p className="text-emerald-300 font-bold uppercase tracking-wider text-xs mb-1">Tip Amount</p>
                    <div className="text-3xl font-bold text-white mb-4">{results.tipAmount}</div>
                    
                    <p className="text-emerald-300 font-bold uppercase tracking-wider text-sm mb-1">Total Bill + Tip</p>
                    <div className="text-5xl md:text-6xl font-black text-white tracking-tighter">{results.totalAmount}</div>
                 </div>

                 {/* Split Bill View */}
                 {results.isSplit && (
                   <div className="bg-emerald-500/20 p-6 rounded-2xl border border-emerald-400/30 backdrop-blur-sm w-full text-center">
                      <div className="flex items-center justify-center gap-2 text-emerald-300 font-bold uppercase tracking-wider text-xs mb-4">
                        <SplitSquareHorizontal className="w-4 h-4" /> Per Person Split
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                         <div>
                           <p className="text-emerald-200 text-xs uppercase mb-1">Tip / Person</p>
                           <p className="text-2xl font-bold text-white">{results.tipPerPerson}</p>
                         </div>
                         <div>
                           <p className="text-emerald-200 text-xs uppercase mb-1">Total / Person</p>
                           <p className="text-3xl font-black text-emerald-400">{results.totalPerPerson}</p>
                         </div>
                      </div>
                   </div>
                 )}

              </div>
           </div>
        ) : (
           <div className="flex flex-col items-center justify-center text-gray-400 p-8 text-center border-2 border-dashed border-gray-200 rounded-3xl min-h-[400px]">
             <Utensils className="w-16 h-16 mb-4 opacity-50" />
             <p className="font-medium text-lg">Enter your bill amount to calculate the tip</p>
          </div>
        )}

      </div>

    </div>
  );
}
