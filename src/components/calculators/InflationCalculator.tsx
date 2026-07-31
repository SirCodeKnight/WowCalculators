import React, { useState, useEffect } from 'react';
import { TrendingDown, TrendingUp, History, Calculator as CalcIcon, Info } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

// Historical CPI data (Annual averages) from 1950 to 2023 for US Dollar
const HISTORICAL_CPI: Record<number, number> = {
  1950: 24.1, 1951: 26.0, 1952: 26.5, 1953: 26.7, 1954: 26.9, 1955: 26.8, 1956: 27.2, 1957: 28.1, 1958: 28.9, 1959: 29.1,
  1960: 29.6, 1961: 29.9, 1962: 30.2, 1963: 30.6, 1964: 31.0, 1965: 31.5, 1966: 32.4, 1967: 33.4, 1968: 34.8, 1969: 36.7,
  1970: 38.8, 1971: 40.5, 1972: 41.8, 1973: 44.4, 1974: 49.3, 1975: 53.8, 1976: 56.9, 1977: 60.6, 1978: 65.2, 1979: 72.6,
  1980: 82.4, 1981: 90.9, 1982: 96.5, 1983: 99.6, 1984: 103.9, 1985: 107.6, 1986: 109.6, 1987: 113.6, 1988: 118.3, 1989: 124.0,
  1990: 130.7, 1991: 136.2, 1992: 140.3, 1993: 144.5, 1994: 148.2, 1995: 152.4, 1996: 156.9, 1997: 160.5, 1998: 163.0, 1999: 166.6,
  2000: 172.2, 2001: 177.1, 2002: 179.9, 2003: 184.0, 2004: 188.9, 2005: 195.3, 2006: 201.6, 2007: 207.3, 2008: 215.3, 2009: 214.5,
  2010: 218.1, 2011: 224.9, 2012: 229.6, 2013: 233.0, 2014: 236.7, 2015: 237.0, 2016: 240.0, 2017: 245.1, 2018: 251.1, 2019: 255.7,
  2020: 258.8, 2021: 271.0, 2022: 292.6, 2023: 304.7, 2024: 312.0 // 2024 is estimated
};

const YEARS = Object.keys(HISTORICAL_CPI).map(Number).sort((a, b) => a - b);
const MIN_YEAR = YEARS[0];
const MAX_YEAR = YEARS[YEARS.length - 1];

export default function InflationCalculator() {
  const [mode, setMode] = useState<'historical' | 'forward'>('historical');
  
  // Historical Mode State
  const [amount, setAmount] = useState<string>('100');
  const [startYear, setStartYear] = useState<string>('1980');
  const [endYear, setEndYear] = useState<string>(MAX_YEAR.toString());

  // Forward Mode State
  const [fwdAmount, setFwdAmount] = useState<string>('100');
  const [fwdYears, setFwdYears] = useState<string>('10');
  const [fwdRate, setFwdRate] = useState<string>('3.0');

  const [results, setResults] = useState<any>(null);

  useEffect(() => {
    if (mode === 'historical') {
      calculateHistorical();
    } else {
      calculateForward();
    }
  }, [mode, amount, startYear, endYear, fwdAmount, fwdYears, fwdRate]);

  const calculateHistorical = () => {
    const val = parseFloat(amount) || 0;
    const y1 = parseInt(startYear);
    const y2 = parseInt(endYear);

    if (val <= 0 || !HISTORICAL_CPI[y1] || !HISTORICAL_CPI[y2]) {
      setResults(null);
      return;
    }

    const cpi1 = HISTORICAL_CPI[y1];
    const cpi2 = HISTORICAL_CPI[y2];

    const finalVal = val * (cpi2 / cpi1);
    const totalInflationRate = ((cpi2 - cpi1) / cpi1) * 100;

    setResults({
      startAmount: val,
      endAmount: finalVal,
      startLabel: `In ${y1}`,
      endLabel: `In ${y2}`,
      totalRate: totalInflationRate,
      isLoss: cpi2 > cpi1,
      chartData: [
        { name: y1.toString(), value: val },
        { name: y2.toString(), value: finalVal }
      ]
    });
  };

  const calculateForward = () => {
    const val = parseFloat(fwdAmount) || 0;
    const years = parseInt(fwdYears) || 0;
    const rate = parseFloat(fwdRate) || 0;

    if (val <= 0 || years <= 0) {
      setResults(null);
      return;
    }

    // Forward projection shows purchasing power loss. 
    // To have the SAME purchasing power, you'd need X amount.
    const finalVal = val * Math.pow(1 + (rate / 100), years);
    const totalRate = ((finalVal - val) / val) * 100;

    const currentYear = new Date().getFullYear();
    const futureYear = currentYear + years;

    setResults({
      startAmount: val,
      endAmount: finalVal,
      startLabel: `Today (${currentYear})`,
      endLabel: `In ${futureYear}`,
      totalRate: totalRate,
      isLoss: rate > 0,
      chartData: [
        { name: currentYear.toString(), value: val },
        { name: futureYear.toString(), value: finalVal }
      ]
    });
  };

  const formatCurrency = (val: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      
      {/* Modes */}
      <div className="flex bg-gray-100 p-1 rounded-xl w-full max-w-md mx-auto">
        <button 
          className={`flex-1 py-3 rounded-lg text-sm font-bold transition-colors flex items-center justify-center gap-2 ${mode === 'historical' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
          onClick={() => setMode('historical')}
        >
          <History className="w-4 h-4" /> Historical (CPI)
        </button>
        <button 
          className={`flex-1 py-3 rounded-lg text-sm font-bold transition-colors flex items-center justify-center gap-2 ${mode === 'forward' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
          onClick={() => setMode('forward')}
        >
          <TrendingUp className="w-4 h-4" /> Forward Projection
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Input Form */}
        <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200">
          
          {mode === 'historical' ? (
            <div className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-300">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-4 border-b pb-4">
                <History className="w-6 h-6 text-indigo-500" /> Historical US Inflation
              </h2>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">If I had...</label>
                <input type="number" className="block w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 font-extrabold text-2xl bg-gray-50" value={amount} onChange={(e) => setAmount(e.target.value)} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">In the Year</label>
                  <select className="block w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 font-extrabold text-xl bg-gray-50" value={startYear} onChange={(e) => setStartYear(e.target.value)}>
                    {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Equivalent in</label>
                  <select className="block w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 font-extrabold text-xl bg-gray-50" value={endYear} onChange={(e) => setEndYear(e.target.value)}>
                    {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
                  </select>
                </div>
              </div>
              
              <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex gap-3 text-sm text-blue-800">
                <Info className="w-5 h-5 flex-shrink-0" />
                <p>Uses historical Consumer Price Index (CPI-U) data provided by the US Bureau of Labor Statistics.</p>
              </div>
            </div>
          ) : (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
               <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-4 border-b pb-4">
                <TrendingUp className="w-6 h-6 text-orange-500" /> Forward Projection
              </h2>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">If I have...</label>
                <input type="number" className="block w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-orange-500 focus:border-orange-500 font-extrabold text-2xl bg-gray-50" value={fwdAmount} onChange={(e) => setFwdAmount(e.target.value)} />
              </div>

              <div>
                 <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">And Inflation Averages</label>
                 <div className="relative">
                  <input type="number" step="0.1" className="block w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-orange-500 focus:border-orange-500 font-extrabold text-xl bg-gray-50" value={fwdRate} onChange={(e) => setFwdRate(e.target.value)} />
                  <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-400 font-bold">% / yr</div>
                 </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">For How Many Years?</label>
                <div className="relative">
                  <input type="number" className="block w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-orange-500 focus:border-orange-500 font-extrabold text-xl bg-gray-50" value={fwdYears} onChange={(e) => setFwdYears(e.target.value)} />
                  <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-400 font-bold">Years</div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Results Box */}
        {results ? (
          <div className="flex flex-col gap-6">
            <div className={`p-8 rounded-3xl text-white shadow-lg relative overflow-hidden ${mode === 'historical' ? 'bg-indigo-600' : 'bg-orange-600'}`}>
               <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
                 {results.isLoss ? <TrendingDown className="w-48 h-48" /> : <TrendingUp className="w-48 h-48" />}
               </div>
               
               <div className="relative z-10 text-center">
                 <p className="text-white/80 font-bold uppercase tracking-wider text-sm mb-2">{results.startLabel}</p>
                 <div className="text-3xl font-black mb-6">{formatCurrency(results.startAmount)}</div>
                 
                 <div className="w-12 h-1 bg-white/20 mx-auto mb-6 rounded-full"></div>
                 
                 <p className="text-white/80 font-bold uppercase tracking-wider text-sm mb-2">Requires {results.endLabel}</p>
                 <div className="text-5xl md:text-6xl font-black mb-2">{formatCurrency(results.endAmount)}</div>
                 <p className="text-white/80 text-sm">To have the exact same purchasing power.</p>
               </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
               <div className="flex justify-between items-center mb-6">
                 <h3 className="font-bold text-gray-900">Purchasing Power Shift</h3>
                 <span className={`px-3 py-1 rounded-full text-xs font-bold ${results.isLoss ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'}`}>
                   {results.isLoss ? '+' : ''}{results.totalRate.toFixed(1)}% Cumulative
                 </span>
               </div>
               <div className="h-[200px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={results.chartData} margin={{ top: 20, right: 0, left: 0, bottom: 0 }}>
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 'bold'}} />
                      <Tooltip 
                        formatter={(value: number) => formatCurrency(value)}
                        cursor={{fill: 'transparent'}}
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      />
                      <Bar dataKey="value" radius={[8, 8, 8, 8]}>
                        {results.chartData.map((entry: any, index: number) => (
                          <Cell key={`cell-${index}`} fill={index === 0 ? '#94a3b8' : (mode === 'historical' ? '#4f46e5' : '#ea580c')} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
               </div>
            </div>
          </div>
        ) : (
          <div className="border-2 border-dashed border-gray-200 rounded-3xl flex flex-col items-center justify-center text-gray-400 p-8 text-center min-h-[400px]">
             <CalcIcon className="w-16 h-16 mb-4 opacity-50" />
             <p className="font-medium text-lg">Enter values to see inflation effects</p>
          </div>
        )}

      </div>
    </div>
  );
}
