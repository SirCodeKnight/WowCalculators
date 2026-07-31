import React, { useState, useEffect } from 'react';
import { Baby, Calendar, Heart, ArrowRight, Activity, CalendarDays } from 'lucide-react';

type Method = 'lmp' | 'conception' | 'ivf3' | 'ivf5' | 'ultrasound';

export default function PregnancyCalculator() {
  const [method, setMethod] = useState<Method>('lmp');
  
  // Need today's date formatted as YYYY-MM-DD for default inputs
  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];
  
  const [inputDate, setInputDate] = useState<string>(todayStr);
  
  // Ultrasound specifics
  const [usWeeks, setUsWeeks] = useState<string>('8');
  const [usDays, setUsDays] = useState<string>('0');

  const [results, setResults] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [method, inputDate, usWeeks, usDays]);

  const calculate = () => {
    if (!inputDate) {
      setResults(null);
      return;
    }

    const baseDate = new Date(inputDate);
    // JS dates can be tricky with timezones, let's just work with absolute MS from the local date
    // Or just use setDate
    let edd = new Date(inputDate);
    
    try {
      if (method === 'lmp') {
        // EDD is LMP + 280 days
        edd.setDate(baseDate.getDate() + 280);
      } else if (method === 'conception') {
        // EDD is Conception + 266 days
        edd.setDate(baseDate.getDate() + 266);
      } else if (method === 'ivf3') {
        // EDD is Transfer + 266 - 3 days
        edd.setDate(baseDate.getDate() + 263);
      } else if (method === 'ivf5') {
        // EDD is Transfer + 266 - 5 days
        edd.setDate(baseDate.getDate() + 261);
      } else if (method === 'ultrasound') {
        // We know the date of ultrasound, and how many weeks/days pregnant they were ON that date
        const w = parseInt(usWeeks) || 0;
        const d = parseInt(usDays) || 0;
        const totalDaysPregnantAtUltrasound = (w * 7) + d;
        const daysRemaining = 280 - totalDaysPregnantAtUltrasound;
        edd.setDate(baseDate.getDate() + daysRemaining);
      }

      // Now calculate current progress based on TODAY
      const now = new Date();
      // Normalize to midnight for fair comparison
      now.setHours(0,0,0,0);
      edd.setHours(0,0,0,0);

      const msPerDay = 1000 * 60 * 60 * 24;
      const daysUntilEdd = Math.round((edd.getTime() - now.getTime()) / msPerDay);
      
      const totalDaysPregnant = 280 - daysUntilEdd; // Out of 280
      
      let currentWeeks = Math.floor(totalDaysPregnant / 7);
      let currentDays = totalDaysPregnant % 7;
      let percentComplete = Math.min(100, Math.max(0, (totalDaysPregnant / 280) * 100));

      let status = '';
      if (totalDaysPregnant < 0) {
        status = 'Not yet pregnant (based on LMP)';
        currentWeeks = 0;
        currentDays = 0;
        percentComplete = 0;
      } else if (totalDaysPregnant > 294) { // 42 weeks
        status = 'Past 42 weeks (Consult your doctor)';
        percentComplete = 100;
      } else if (totalDaysPregnant >= 280) {
        status = 'At or past due date!';
        percentComplete = 100;
      } else {
        status = `${currentWeeks} weeks, ${currentDays} days`;
      }

      // Trimesters (approximate standard definitions)
      // T1: week 1 - 13 (end of week 13)
      // T2: week 14 - 27
      // T3: week 28 - 40
      const t1End = new Date(edd);
      t1End.setDate(edd.getDate() - 280 + (13 * 7));
      
      const t2End = new Date(edd);
      t2End.setDate(edd.getDate() - 280 + (27 * 7));

      const formatD = (d: Date) => d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
      const formatShort = (d: Date) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

      setResults({
        eddFull: formatD(edd),
        eddShort: formatShort(edd),
        status,
        percentComplete,
        t1End: formatShort(t1End),
        t2End: formatShort(t2End),
        currentWeeks,
        currentDays,
        daysUntilEdd: Math.max(0, daysUntilEdd)
      });

    } catch (e) {
      setResults(null);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200">
        
        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-6 border-b pb-4">
          <Baby className="w-6 h-6 text-rose-400" /> Due Date Calculator
        </h2>
        
        <div className="space-y-6">
          
          <div>
            <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-3">Calculation Method</label>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => setMethod('lmp')} className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors ${method === 'lmp' ? 'bg-rose-100 text-rose-700 border-2 border-rose-400' : 'bg-gray-50 border-2 border-gray-200 text-gray-500 hover:border-gray-300'}`}>Last Period (LMP)</button>
              <button onClick={() => setMethod('conception')} className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors ${method === 'conception' ? 'bg-rose-100 text-rose-700 border-2 border-rose-400' : 'bg-gray-50 border-2 border-gray-200 text-gray-500 hover:border-gray-300'}`}>Conception Date</button>
              <button onClick={() => setMethod('ivf3')} className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors ${method === 'ivf3' ? 'bg-rose-100 text-rose-700 border-2 border-rose-400' : 'bg-gray-50 border-2 border-gray-200 text-gray-500 hover:border-gray-300'}`}>IVF 3-Day Transfer</button>
              <button onClick={() => setMethod('ivf5')} className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors ${method === 'ivf5' ? 'bg-rose-100 text-rose-700 border-2 border-rose-400' : 'bg-gray-50 border-2 border-gray-200 text-gray-500 hover:border-gray-300'}`}>IVF 5-Day Transfer</button>
              <button onClick={() => setMethod('ultrasound')} className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors ${method === 'ultrasound' ? 'bg-rose-100 text-rose-700 border-2 border-rose-400' : 'bg-gray-50 border-2 border-gray-200 text-gray-500 hover:border-gray-300'}`}>Ultrasound</button>
            </div>
          </div>

          <div className="bg-rose-50 p-6 rounded-2xl border border-rose-100 space-y-4">
             <div>
                <label className="block text-sm font-bold text-rose-900 mb-2">
                  {method === 'lmp' && 'First day of your last period'}
                  {method === 'conception' && 'Date of conception'}
                  {(method === 'ivf3' || method === 'ivf5') && 'Date of embryo transfer'}
                  {method === 'ultrasound' && 'Date of ultrasound'}
                </label>
                <div className="relative max-w-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><Calendar className="h-5 w-5 text-rose-400" /></div>
                  <input type="date" className="block w-full pl-10 pr-4 py-3 border-2 border-white rounded-xl focus:ring-rose-500 focus:border-rose-500 font-bold text-lg text-rose-900 shadow-sm" value={inputDate} onChange={(e) => setInputDate(e.target.value)} />
                </div>
             </div>

             {method === 'ultrasound' && (
                <div className="grid grid-cols-2 gap-4 max-w-sm pt-4 border-t border-rose-200/50">
                  <div>
                    <label className="block text-xs font-bold text-rose-800 uppercase tracking-wider mb-2">Weeks</label>
                    <input type="number" min="0" max="42" className="block w-full px-4 py-3 border-2 border-white rounded-xl focus:ring-rose-500 focus:border-rose-500 font-bold text-lg text-rose-900 shadow-sm" value={usWeeks} onChange={(e) => setUsWeeks(e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-rose-800 uppercase tracking-wider mb-2">Days</label>
                    <input type="number" min="0" max="6" className="block w-full px-4 py-3 border-2 border-white rounded-xl focus:ring-rose-500 focus:border-rose-500 font-bold text-lg text-rose-900 shadow-sm" value={usDays} onChange={(e) => setUsDays(e.target.value)} />
                  </div>
                </div>
             )}
          </div>
        </div>

      </div>

      {results && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          
          {/* Main Hero Result */}
          <div className="bg-gradient-to-br from-rose-400 to-rose-600 p-8 md:p-10 rounded-3xl text-white shadow-xl relative overflow-hidden flex flex-col items-center text-center">
             <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
               <Heart className="w-64 h-64 text-white" />
             </div>
             
             <div className="relative z-10 w-full">
               <p className="text-rose-100 font-bold uppercase tracking-widest text-sm mb-4">Estimated Due Date</p>
               <div className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 drop-shadow-sm">
                 {results.eddFull}
               </div>

               <div className="bg-white/20 backdrop-blur-md border border-white/30 p-6 rounded-2xl max-w-lg mx-auto">
                 <p className="text-rose-100 font-bold uppercase tracking-wider text-xs mb-1">You are currently</p>
                 <div className="text-3xl font-black mb-4">{results.status}</div>
                 
                 {/* Progress Bar */}
                 <div className="w-full bg-black/20 rounded-full h-3 mb-2 overflow-hidden">
                    <div 
                      className="bg-white h-3 rounded-full transition-all duration-1000" 
                      style={{ width: `${results.percentComplete}%` }}
                    ></div>
                 </div>
                 <div className="flex justify-between text-xs font-bold text-rose-100">
                   <span>{results.percentComplete.toFixed(0)}% Complete</span>
                   <span>{results.daysUntilEdd} Days Left</span>
                 </div>
               </div>
             </div>
          </div>

          {/* Timeline Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             <div className="bg-white p-6 rounded-3xl border-2 border-gray-100 shadow-sm relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-1 bg-pink-300"></div>
               <h4 className="font-bold text-gray-900 mb-1 uppercase tracking-wider text-xs flex items-center gap-1"><Activity className="w-3 h-3 text-pink-500"/> Trimester 1</h4>
               <p className="text-sm text-gray-500 mb-4">Weeks 1 - 13</p>
               <p className="text-2xl font-black text-pink-600">Ends {results.t1End}</p>
             </div>
             
             <div className="bg-white p-6 rounded-3xl border-2 border-gray-100 shadow-sm relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-1 bg-fuchsia-400"></div>
               <h4 className="font-bold text-gray-900 mb-1 uppercase tracking-wider text-xs flex items-center gap-1"><Activity className="w-3 h-3 text-fuchsia-500"/> Trimester 2</h4>
               <p className="text-sm text-gray-500 mb-4">Weeks 14 - 27</p>
               <p className="text-2xl font-black text-fuchsia-600">Ends {results.t2End}</p>
             </div>

             <div className="bg-white p-6 rounded-3xl border-2 border-gray-100 shadow-sm relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-1 bg-rose-500"></div>
               <h4 className="font-bold text-gray-900 mb-1 uppercase tracking-wider text-xs flex items-center gap-1"><CalendarDays className="w-3 h-3 text-rose-500"/> Trimester 3</h4>
               <p className="text-sm text-gray-500 mb-4">Weeks 28 - 40</p>
               <p className="text-2xl font-black text-rose-600">Due {results.eddShort}</p>
             </div>
          </div>
          
        </div>
      )}

    </div>
  );
}
