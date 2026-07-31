import React, { useState, useEffect } from 'react';
import { ShoppingCart, Percent, DollarSign, ArrowRightLeft, FileText } from 'lucide-react';

export default function SalesTaxCalculator() {
  const [taxRate, setTaxRate] = useState<string>('8.5');
  const [beforeTax, setBeforeTax] = useState<string>('100');
  const [afterTax, setAfterTax] = useState<string>('');
  
  const [lastEdited, setLastEdited] = useState<'before' | 'after'>('before');
  const [results, setResults] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [taxRate, beforeTax, afterTax, lastEdited]);

  const handleBeforeChange = (v: string) => { setBeforeTax(v); setLastEdited('before'); };
  const handleAfterChange = (v: string) => { setAfterTax(v); setLastEdited('after'); };
  const handleRateChange = (v: string) => { setTaxRate(v); };

  const calculate = () => {
    let rate = parseFloat(taxRate) || 0;
    let before = parseFloat(beforeTax);
    let after = parseFloat(afterTax);
    let taxAmount = 0;

    const rateDec = rate / 100;

    if (lastEdited === 'before') {
      if (!isNaN(before) && before >= 0) {
        taxAmount = before * rateDec;
        after = before + taxAmount;
      } else {
        setResults(null);
        return;
      }
    } else if (lastEdited === 'after') {
      if (!isNaN(after) && after >= 0) {
        // Extracting tax: after = before * (1 + rate) -> before = after / (1 + rate)
        before = after / (1 + rateDec);
        taxAmount = after - before;
      } else {
        setResults(null);
        return;
      }
    }

    const round = (num: number) => Math.round(num * 100) / 100;

    setResults({
      before: round(before),
      after: round(after),
      taxAmount: round(taxAmount),
      rate
    });
  };

  const formatCurrency = (val: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      <div className="bg-white p-6 md:p-10 rounded-3xl shadow-sm border border-gray-200">
        
        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-8 border-b pb-4">
          <ShoppingCart className="w-6 h-6 text-sky-500" /> Bi-Directional Tax Calculator
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center relative">
           
           {/* Box 1: Before Tax */}
           <div className="space-y-2">
             <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider text-center">Price Before Tax</label>
             <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <DollarSign className="h-6 w-6 text-gray-400" />
                </div>
                <input 
                  type="number" 
                  className="block w-full pl-12 pr-4 py-6 border-2 border-gray-200 rounded-2xl focus:ring-sky-500 focus:border-sky-500 font-black text-3xl bg-gray-50 text-center" 
                  value={lastEdited === 'before' ? beforeTax : results?.before || ''} 
                  onChange={(e) => handleBeforeChange(e.target.value)} 
                />
             </div>
             <p className="text-xs text-gray-500 text-center font-medium">Subtotal</p>
           </div>

           {/* Center Connector: Tax Rate */}
           <div className="flex flex-col items-center justify-center space-y-4">
             <div className="hidden md:block w-full h-0.5 bg-gray-200 absolute top-1/2 -z-10 -translate-y-1/2 left-0"></div>
             <div className="bg-white p-2 rounded-xl shadow-sm border border-gray-100 z-10">
               <ArrowRightLeft className="w-6 h-6 text-gray-400" />
             </div>
             <div className="bg-sky-50 p-4 rounded-2xl border-2 border-sky-200 w-full z-10">
               <label className="block text-xs font-bold text-sky-700 uppercase tracking-wider text-center mb-2">Tax Rate</label>
               <div className="relative">
                 <input 
                   type="number" 
                   step="0.1" 
                   className="block w-full px-4 py-3 border-2 border-white rounded-xl focus:ring-sky-500 focus:border-sky-500 font-black text-xl text-center bg-white text-sky-900 shadow-sm" 
                   value={taxRate} 
                   onChange={(e) => handleRateChange(e.target.value)} 
                 />
                 <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none"><Percent className="h-5 w-5 text-sky-400" /></div>
               </div>
             </div>
           </div>

           {/* Box 3: After Tax */}
           <div className="space-y-2">
             <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider text-center">Price After Tax</label>
             <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <DollarSign className="h-6 w-6 text-emerald-400" />
                </div>
                <input 
                  type="number" 
                  className="block w-full pl-12 pr-4 py-6 border-2 border-emerald-200 rounded-2xl focus:ring-emerald-500 focus:border-emerald-500 font-black text-3xl bg-emerald-50 text-emerald-900 text-center" 
                  value={lastEdited === 'after' ? afterTax : results?.after || ''} 
                  onChange={(e) => handleAfterChange(e.target.value)} 
                />
             </div>
             <p className="text-xs text-gray-500 text-center font-medium">Grand Total</p>
           </div>

        </div>
      </div>

      {/* Results Receipt */}
      {results && (
        <div className="flex justify-center animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="bg-white w-full max-w-sm rounded-t-lg rounded-b-3xl shadow-xl overflow-hidden">
             
             {/* Receipt Header (Zigzag top) */}
             <div className="bg-gray-100 p-6 flex flex-col items-center justify-center border-b border-dashed border-gray-300">
               <FileText className="w-8 h-8 text-gray-400 mb-2" />
               <h3 className="font-bold text-gray-800 tracking-widest uppercase">Transaction Summary</h3>
             </div>
             
             <div className="p-8 space-y-4">
                <div className="flex justify-between items-center text-lg">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-bold text-gray-900">{formatCurrency(results.before)}</span>
                </div>
                <div className="flex justify-between items-center text-lg">
                  <span className="text-gray-500">Sales Tax ({results.rate}%)</span>
                  <span className="font-bold text-sky-600">+{formatCurrency(results.taxAmount)}</span>
                </div>
                <div className="border-t-2 border-gray-900 pt-4 mt-2">
                   <div className="flex justify-between items-center text-2xl">
                    <span className="font-black text-gray-900 uppercase">Total</span>
                    <span className="font-black text-emerald-600">{formatCurrency(results.after)}</span>
                  </div>
                </div>
             </div>

             <div className="bg-gray-50 p-4 text-center text-xs text-gray-400 uppercase tracking-widest font-bold">
               Thank you for using CalcHub
             </div>
          </div>
        </div>
      )}

    </div>
  );
}
