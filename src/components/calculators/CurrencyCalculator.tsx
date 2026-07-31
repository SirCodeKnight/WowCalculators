import React, { useState, useEffect } from 'react';
import { ArrowRightLeft, DollarSign, Globe, TrendingUp, AlertCircle } from 'lucide-react';

// Hardcoded realistic exchange rates relative to 1 USD for demonstration purposes
const EXCHANGE_RATES: Record<string, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  JPY: 151.45,
  CAD: 1.36,
  AUD: 1.53,
  CHF: 0.90,
  CNY: 7.23,
  INR: 83.31,
  MXN: 16.55,
  BRL: 5.06,
  ZAR: 18.77
};

const CURRENCIES = [
  { code: 'USD', name: 'US Dollar', symbol: '$', flag: '🇺🇸' },
  { code: 'EUR', name: 'Euro', symbol: '€', flag: '🇪🇺' },
  { code: 'GBP', name: 'British Pound', symbol: '£', flag: '🇬🇧' },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥', flag: '🇯🇵' },
  { code: 'CAD', name: 'Canadian Dollar', symbol: '$', flag: '🇨🇦' },
  { code: 'AUD', name: 'Australian Dollar', symbol: '$', flag: '🇦🇺' },
  { code: 'CHF', name: 'Swiss Franc', symbol: 'Fr', flag: '🇨🇭' },
  { code: 'CNY', name: 'Chinese Yuan', symbol: '¥', flag: '🇨🇳' },
  { code: 'INR', name: 'Indian Rupee', symbol: '₹', flag: '🇮🇳' },
  { code: 'MXN', name: 'Mexican Peso', symbol: '$', flag: '🇲🇽' },
  { code: 'BRL', name: 'Brazilian Real', symbol: 'R$', flag: '🇧🇷' },
  { code: 'ZAR', name: 'South African Rand', symbol: 'R', flag: '🇿🇦' }
];

export default function CurrencyCalculator() {
  const [amount, setAmount] = useState<string>('1000');
  const [fromCurrency, setFromCurrency] = useState<string>('USD');
  const [toCurrency, setToCurrency] = useState<string>('EUR');
  
  const [result, setResult] = useState<number | null>(null);
  const [rate, setRate] = useState<number>(0);

  useEffect(() => {
    calculate();
  }, [amount, fromCurrency, toCurrency]);

  const calculate = () => {
    const amt = parseFloat(amount);
    if (isNaN(amt) || amt < 0) {
      setResult(null);
      return;
    }

    // Convert 'from' to USD, then USD to 'to'
    const rateFromUSD = EXCHANGE_RATES[fromCurrency];
    const rateToUSD = EXCHANGE_RATES[toCurrency];
    
    // Direct exchange rate from Currency 1 to Currency 2
    const directRate = rateToUSD / rateFromUSD;
    setRate(directRate);
    
    setResult(amt * directRate);
  };

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const getCurrencyDetails = (code: string) => CURRENCIES.find(c => c.code === code);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      <div className="bg-white p-6 md:p-10 rounded-3xl shadow-sm border border-gray-200">
        
        <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-100">
           <h2 className="text-2xl font-black text-gray-900 flex items-center gap-3">
             <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600">
               <Globe className="w-6 h-6" />
             </div>
             Currency Converter
           </h2>
        </div>

        {/* Amount Input */}
        <div className="mb-8 relative">
           <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">Amount</label>
           <input 
             type="number" 
             min="0"
             value={amount}
             onChange={(e) => setAmount(e.target.value)}
             className="w-full text-5xl md:text-7xl font-black text-gray-900 bg-transparent border-none p-0 focus:ring-0 placeholder-gray-200"
             placeholder="0"
           />
           <div className="absolute bottom-2 right-0 text-3xl font-bold text-gray-300 pointer-events-none">
             {getCurrencyDetails(fromCurrency)?.symbol}
           </div>
        </div>

        {/* Currency Selectors */}
        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 bg-gray-50 p-4 md:p-6 rounded-2xl border border-gray-100">
           
           {/* From */}
           <div className="w-full md:w-2/5">
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">From</label>
              <div className="relative">
                <select 
                  className="w-full appearance-none bg-white border-2 border-gray-200 rounded-xl py-4 pl-12 pr-10 font-bold text-gray-900 focus:border-emerald-500 focus:ring-emerald-500 text-lg shadow-sm"
                  value={fromCurrency}
                  onChange={(e) => setFromCurrency(e.target.value)}
                >
                  {CURRENCIES.map(c => (
                    <option key={c.code} value={c.code}>{c.code} - {c.name}</option>
                  ))}
                </select>
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-xl">
                  {getCurrencyDetails(fromCurrency)?.flag}
                </div>
              </div>
           </div>

           {/* Swap Button */}
           <button 
             onClick={swapCurrencies}
             className="w-14 h-14 bg-white border-2 border-gray-200 rounded-full flex items-center justify-center text-emerald-500 hover:bg-emerald-50 hover:border-emerald-200 hover:text-emerald-600 transition-all shadow-sm z-10 -my-4 md:my-0 md:-mx-4 flex-shrink-0"
             title="Swap currencies"
           >
             <ArrowRightLeft className="w-6 h-6 transform rotate-90 md:rotate-0" />
           </button>

           {/* To */}
           <div className="w-full md:w-2/5">
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">To</label>
              <div className="relative">
                <select 
                  className="w-full appearance-none bg-white border-2 border-gray-200 rounded-xl py-4 pl-12 pr-10 font-bold text-gray-900 focus:border-emerald-500 focus:ring-emerald-500 text-lg shadow-sm"
                  value={toCurrency}
                  onChange={(e) => setToCurrency(e.target.value)}
                >
                  {CURRENCIES.map(c => (
                    <option key={c.code} value={c.code}>{c.code} - {c.name}</option>
                  ))}
                </select>
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-xl">
                  {getCurrencyDetails(toCurrency)?.flag}
                </div>
              </div>
           </div>
        </div>

      </div>

      {result !== null && (
         <div className="bg-emerald-500 p-8 md:p-12 rounded-3xl text-white shadow-xl relative overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
               <DollarSign className="w-96 h-96 text-white" />
            </div>
            
            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
               
               <div className="flex-1">
                  <p className="text-emerald-100 font-bold uppercase tracking-widest text-sm mb-2 flex items-center gap-2">
                     <TrendingUp className="w-4 h-4" /> Converted Amount
                  </p>
                  <div className="text-5xl md:text-7xl font-black tracking-tighter text-white mb-2 break-words">
                     {getCurrencyDetails(toCurrency)?.symbol}
                     {result.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>
                  <p className="text-emerald-200 font-medium text-lg">
                     {amount} {fromCurrency} = {result.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {toCurrency}
                  </p>
               </div>

               <div className="bg-emerald-600/50 p-6 rounded-2xl border border-emerald-400/50 backdrop-blur-sm min-w-[250px]">
                  <p className="text-emerald-200 text-xs font-bold uppercase tracking-wider mb-2">Exchange Rate</p>
                  <div className="text-2xl font-black text-white mb-1">
                     1 {fromCurrency} = {rate.toFixed(4)} {toCurrency}
                  </div>
                  <div className="text-sm font-medium text-emerald-200 mb-4">
                     1 {toCurrency} = {(1/rate).toFixed(4)} {fromCurrency}
                  </div>

                  <div className="flex items-start gap-2 text-xs text-emerald-100 bg-emerald-700/50 p-3 rounded-xl mt-4">
                     <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                     <p>Rates are for informational purposes only. Do not use for real trading.</p>
                  </div>
               </div>

            </div>
         </div>
      )}

    </div>
  );
}
