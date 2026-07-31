import React, { useState, useEffect } from 'react';
import { DollarSign, Percent, PieChart, ShoppingBag, Target, Info } from 'lucide-react';
import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

export default function MarginCalculator() {
  const [cost, setCost] = useState<string>('50');
  const [revenue, setRevenue] = useState<string>('100');
  const [margin, setMargin] = useState<string>('');
  const [markup, setMarkup] = useState<string>('');
  
  const [lastEdited, setLastEdited] = useState<'cost' | 'revenue' | 'margin' | 'markup'>('revenue');

  const [results, setResults] = useState<any>(null);

  // When any value changes, calculate the missing ones based on what was just edited
  useEffect(() => {
    calculate();
  }, [cost, revenue, margin, markup, lastEdited]);

  const handleCostChange = (v: string) => { setCost(v); setLastEdited('cost'); };
  const handleRevenueChange = (v: string) => { setRevenue(v); setLastEdited('revenue'); };
  const handleMarginChange = (v: string) => { setMargin(v); setLastEdited('margin'); };
  const handleMarkupChange = (v: string) => { setMarkup(v); setLastEdited('markup'); };

  const calculate = () => {
    let c = parseFloat(cost);
    let r = parseFloat(revenue);
    let m = parseFloat(margin);
    let mu = parseFloat(markup);

    // Depending on what was last edited, we calculate the other two.
    // We need 2 knowns. 
    try {
      if (lastEdited === 'cost' || lastEdited === 'revenue') {
        if (!isNaN(c) && !isNaN(r) && c >= 0 && r > 0) {
          const profit = r - c;
          m = (profit / r) * 100;
          mu = (profit / c) * 100;
          if (lastEdited === 'cost') {
             // update local state silently to avoid loop? 
             // we'll just show them in results
          }
        }
      } else if (lastEdited === 'margin') {
        if (!isNaN(c) && !isNaN(m) && m < 100) {
          // If cost is known, calculate revenue
          r = c / (1 - (m / 100));
          const profit = r - c;
          mu = (profit / c) * 100;
        } else if (!isNaN(r) && !isNaN(m) && m < 100) {
           // If revenue is known, calculate cost
           c = r - (r * (m / 100));
           const profit = r - c;
           mu = (profit / c) * 100;
        }
      } else if (lastEdited === 'markup') {
         if (!isNaN(c) && !isNaN(mu)) {
           r = c + (c * (mu / 100));
           const profit = r - c;
           m = (profit / r) * 100;
         } else if (!isNaN(r) && !isNaN(mu)) {
           c = r / (1 + (mu / 100));
           const profit = r - c;
           m = (profit / r) * 100;
         }
      }

      if (isNaN(c) || isNaN(r) || isNaN(m) || isNaN(mu)) {
        setResults(null);
        return;
      }

      const profit = r - c;
      const round = (num: number) => Math.round(num * 100) / 100;

      setResults({
        c: round(c),
        r: round(r),
        profit: round(profit),
        m: round(m),
        mu: round(mu),
        pieData: [
          { name: 'Cost', value: round(c) },
          { name: 'Gross Profit', value: round(profit) }
        ]
      });

    } catch (e) {
      setResults(null);
    }
  };

  const applyPreset = (marginPreset: string) => {
    setMargin(marginPreset);
    setLastEdited('margin');
  };

  const formatCurrency = (val: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Input Section */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-200">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-6 border-b pb-4">
              <ShoppingBag className="w-6 h-6 text-emerald-500" /> Pricing Tool
            </h2>
            
            <p className="text-sm text-gray-500 mb-6 font-medium">
              Enter any <strong>two</strong> values to calculate the rest.
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Cost (COGS)</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <DollarSign className="h-5 w-5 text-gray-400" />
                  </div>
                  <input type="number" className="block w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 font-extrabold text-xl bg-gray-50" value={cost} onChange={(e) => handleCostChange(e.target.value)} />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Revenue (Sale Price)</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <DollarSign className="h-5 w-5 text-gray-400" />
                  </div>
                  <input type="number" className="block w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 font-extrabold text-xl bg-gray-50" value={revenue} onChange={(e) => handleRevenueChange(e.target.value)} />
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2 text-emerald-600">Margin %</label>
                  <div className="relative">
                    <input type="number" step="0.1" className="block w-full px-4 py-3 border-2 border-emerald-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 font-extrabold text-xl bg-emerald-50 text-emerald-900" value={lastEdited === 'margin' ? margin : results?.m || ''} onChange={(e) => handleMarginChange(e.target.value)} />
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none"><Percent className="h-4 w-4 text-emerald-500" /></div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2 text-amber-600">Markup %</label>
                  <div className="relative">
                    <input type="number" step="0.1" className="block w-full px-4 py-3 border-2 border-amber-200 rounded-xl focus:ring-amber-500 focus:border-amber-500 font-extrabold text-xl bg-amber-50 text-amber-900" value={lastEdited === 'markup' ? markup : results?.mu || ''} onChange={(e) => handleMarkupChange(e.target.value)} />
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none"><Percent className="h-4 w-4 text-amber-500" /></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Presets */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-200">
             <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-sm">
               <Target className="w-4 h-4 text-emerald-500" /> Quick Margin Targets
             </h3>
             <div className="flex flex-wrap gap-2">
               <button onClick={() => applyPreset('15')} className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs font-bold text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 transition-colors">Grocery (15%)</button>
               <button onClick={() => applyPreset('30')} className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs font-bold text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 transition-colors">Restaurant (30%)</button>
               <button onClick={() => applyPreset('50')} className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs font-bold text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 transition-colors">Retail Apparel (50%)</button>
               <button onClick={() => applyPreset('80')} className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs font-bold text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 transition-colors">Software SaaS (80%)</button>
             </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {results ? (
            <>
              {/* Gross Profit Hero */}
              <div className="bg-gray-900 p-8 rounded-3xl text-white shadow-lg relative overflow-hidden flex flex-col items-center text-center">
                 <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
                   <DollarSign className="w-64 h-64 text-emerald-400" />
                 </div>
                 
                 <div className="relative z-10">
                   <p className="text-emerald-400 font-bold uppercase tracking-wider text-sm mb-2">Gross Profit</p>
                   <div className="text-6xl md:text-7xl font-black tracking-tighter mb-4">
                     {formatCurrency(results.profit)}
                   </div>
                   
                   <div className="flex flex-wrap justify-center gap-4 mt-6">
                      <div className="bg-white/10 border border-white/20 px-6 py-3 rounded-2xl">
                        <p className="text-xs text-gray-400 font-bold uppercase mb-1">Cost</p>
                        <p className="text-xl font-bold">{formatCurrency(results.c)}</p>
                      </div>
                      <div className="bg-white/10 border border-white/20 px-6 py-3 rounded-2xl">
                        <p className="text-xs text-gray-400 font-bold uppercase mb-1">Revenue</p>
                        <p className="text-xl font-bold">{formatCurrency(results.r)}</p>
                      </div>
                   </div>
                 </div>
              </div>

              {/* Data Visualization */}
              <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm flex flex-col md:flex-row gap-8 items-center">
                 
                 <div className="w-full md:w-1/2 h-[250px]">
                   <ResponsiveContainer width="100%" height="100%">
                     <RechartsPieChart>
                       <Pie
                         data={results.pieData}
                         cx="50%"
                         cy="50%"
                         innerRadius={60}
                         outerRadius={100}
                         paddingAngle={5}
                         dataKey="value"
                       >
                         <Cell fill="#94a3b8" />
                         <Cell fill="#10b981" />
                       </Pie>
                       <Tooltip 
                         formatter={(value: number) => formatCurrency(value)}
                         contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                       />
                       <Legend />
                     </RechartsPieChart>
                   </ResponsiveContainer>
                 </div>

                 <div className="w-full md:w-1/2 space-y-6">
                    <div>
                      <h4 className="font-bold text-gray-900 flex items-center gap-2 mb-2">
                         <div className="w-3 h-3 rounded-full bg-emerald-500"></div> Margin: {results.m}%
                      </h4>
                      <p className="text-sm text-gray-500 leading-relaxed">
                        Margin is based on <strong>Revenue</strong>. For every $100 in sales, you keep <span className="font-bold text-emerald-600">${results.m}</span> as profit.
                      </p>
                    </div>

                    <div>
                      <h4 className="font-bold text-gray-900 flex items-center gap-2 mb-2">
                         <div className="w-3 h-3 rounded-full bg-amber-500"></div> Markup: {results.mu}%
                      </h4>
                      <p className="text-sm text-gray-500 leading-relaxed">
                        Markup is based on <strong>Cost</strong>. You added <span className="font-bold text-amber-600">{results.mu}%</span> on top of your cost price to get the final sale price.
                      </p>
                    </div>
                 </div>

              </div>
            </>
          ) : (
            <div className="h-full border-2 border-dashed border-gray-200 rounded-3xl flex flex-col items-center justify-center text-gray-400 p-8 text-center min-h-[400px]">
               <PieChart className="w-16 h-16 mb-4 opacity-50" />
               <p className="font-medium text-lg">Enter Cost and Revenue to see profit analysis</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
