import React, { useState, useEffect } from 'react';
import { Calendar, ArrowRight, PlusCircle, Clock } from 'lucide-react';

export default function DateCalculator() {
  const [mode, setMode] = useState<'duration' | 'addsub'>('duration');
  
  // Duration Mode State
  const [startDate, setStartDate] = useState<string>(new Date().toISOString().split('T')[0]);
  
  // Add a day to get tomorrow for end date
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 30);
  const [endDate, setEndDate] = useState<string>(tomorrow.toISOString().split('T')[0]);
  
  const [includeEndDay, setIncludeEndDay] = useState<boolean>(false);
  
  const [durationResult, setDurationResult] = useState<any>(null);

  // Add/Sub Mode State
  const [baseDate, setBaseDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [operation, setOperation] = useState<'add' | 'sub'>('add');
  const [addYears, setAddYears] = useState<number>(0);
  const [addMonths, setAddMonths] = useState<number>(0);
  const [addWeeks, setAddWeeks] = useState<number>(0);
  const [addDays, setAddDays] = useState<number>(30);

  const [addResult, setAddResult] = useState<Date | null>(null);

  useEffect(() => {
    if (mode === 'duration') {
      calculateDuration();
    } else {
      calculateAddSub();
    }
  }, [mode, startDate, endDate, includeEndDay, baseDate, operation, addYears, addMonths, addWeeks, addDays]);

  const calculateDuration = () => {
    if (!startDate || !endDate) return;

    const start = new Date(startDate);
    const end = new Date(endDate);
    
    // Reset time to midnight for accurate day counting
    start.setHours(0, 0, 0, 0);
    end.setHours(0, 0, 0, 0);

    let msDiff = end.getTime() - start.getTime();
    if (includeEndDay) {
      // Add one day's worth of ms
      msDiff += (1000 * 60 * 60 * 24);
    }

    const totalDays = Math.floor(msDiff / (1000 * 60 * 60 * 24));
    
    // For Y/M/D breakdown
    let sY = start.getFullYear();
    let sM = start.getMonth();
    let sD = start.getDate();
    
    let eY = end.getFullYear();
    let eM = end.getMonth();
    let eD = end.getDate();

    if (includeEndDay) {
      eD += 1;
    }

    let diffY = eY - sY;
    let diffM = eM - sM;
    let diffD = eD - sD;

    if (diffD < 0) {
      diffM -= 1;
      const prevMonth = new Date(eY, eM, 0).getDate(); // days in previous month
      diffD += prevMonth;
    }

    if (diffM < 0) {
      diffY -= 1;
      diffM += 12;
    }

    setDurationResult({
      totalDays,
      years: diffY,
      months: diffM,
      days: diffD,
      weeks: Math.floor(totalDays / 7),
      remainderDays: totalDays % 7
    });
  };

  const calculateAddSub = () => {
    if (!baseDate) return;
    
    const d = new Date(baseDate);
    // Needed to prevent timezone shifting issues when adding days
    const tzOffset = d.getTimezoneOffset() * 60000;
    const localTime = d.getTime() + tzOffset;
    const localDate = new Date(localTime);

    const sign = operation === 'add' ? 1 : -1;

    localDate.setFullYear(localDate.getFullYear() + (addYears * sign));
    localDate.setMonth(localDate.getMonth() + (addMonths * sign));
    localDate.setDate(localDate.getDate() + (addWeeks * 7 * sign));
    localDate.setDate(localDate.getDate() + (addDays * sign));

    setAddResult(localDate);
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200">
        
        {/* Mode Toggle */}
        <div className="flex bg-gray-100 p-1 rounded-xl mb-8">
          <button 
            className={`flex-1 py-3 rounded-lg text-sm font-bold transition-colors flex items-center justify-center gap-2 ${mode === 'duration' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
            onClick={() => setMode('duration')}
          >
            <Calendar className="w-4 h-4" /> Duration Between Dates
          </button>
          <button 
            className={`flex-1 py-3 rounded-lg text-sm font-bold transition-colors flex items-center justify-center gap-2 ${mode === 'addsub' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
            onClick={() => setMode('addsub')}
          >
            <PlusCircle className="w-4 h-4" /> Add / Subtract Days
          </button>
        </div>

        {/* DURATION MODE */}
        {mode === 'duration' && (
          <div className="space-y-8 animate-in fade-in zoom-in-95 duration-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                <input 
                  type="date" 
                  className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-teal-500 focus:border-teal-500 font-bold text-lg" 
                  value={startDate} 
                  onChange={(e) => setStartDate(e.target.value)} 
                />
              </div>
              <div className="hidden md:flex justify-center items-end pb-3 text-gray-300">
                <ArrowRight className="w-8 h-8" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
                <input 
                  type="date" 
                  className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-teal-500 focus:border-teal-500 font-bold text-lg" 
                  value={endDate} 
                  onChange={(e) => setEndDate(e.target.value)} 
                />
              </div>
            </div>

            <div className="flex justify-center">
              <label className="flex items-center gap-3 cursor-pointer group bg-gray-50 px-6 py-4 rounded-xl border border-gray-100 hover:bg-gray-100 transition-colors">
                <div className={`w-12 h-6 rounded-full p-1 transition-colors ${includeEndDay ? 'bg-teal-600' : 'bg-gray-300'}`}>
                  <div className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform ${includeEndDay ? 'translate-x-6' : 'translate-x-0'}`}></div>
                </div>
                <input type="checkbox" className="hidden" checked={includeEndDay} onChange={() => setIncludeEndDay(!includeEndDay)} />
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-gray-900">Include End Date</span>
                  <span className="text-xs text-gray-500">Adds 1 day to the final calculation</span>
                </div>
              </label>
            </div>

            {durationResult && (
              <div className="bg-teal-50 rounded-2xl p-6 md:p-8 text-center border border-teal-100">
                <p className="text-teal-800 font-bold uppercase tracking-wider text-sm mb-2">Total Duration</p>
                <div className="text-5xl md:text-7xl font-extrabold text-teal-900 tracking-tight mb-6">
                  {durationResult.totalDays.toLocaleString()} <span className="text-3xl text-teal-700 font-bold">days</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-teal-200/50 pt-6">
                  <div className="bg-white rounded-xl p-4 shadow-sm text-teal-900 font-medium">
                    <span className="block text-sm text-teal-600 uppercase tracking-wider font-bold mb-1">Calendar Breakdown</span>
                    {durationResult.years > 0 && `${durationResult.years} years, `}
                    {durationResult.months > 0 && `${durationResult.months} months, `}
                    {durationResult.days} days
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm text-teal-900 font-medium">
                    <span className="block text-sm text-teal-600 uppercase tracking-wider font-bold mb-1">Weekly Breakdown</span>
                    {durationResult.weeks} weeks, {durationResult.remainderDays} days
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm text-teal-900 font-medium">
                    <span className="block text-sm text-teal-600 uppercase tracking-wider font-bold mb-1">Hourly Breakdown</span>
                    {(durationResult.totalDays * 24).toLocaleString()} hours
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ADD/SUBTRACT MODE */}
        {mode === 'addsub' && (
          <div className="space-y-8 animate-in fade-in zoom-in-95 duration-300">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-center">Start Date</label>
              <input 
                type="date" 
                className="block w-full max-w-sm mx-auto px-4 py-3 border border-gray-300 rounded-xl focus:ring-purple-500 focus:border-purple-500 font-bold text-lg text-center" 
                value={baseDate} 
                onChange={(e) => setBaseDate(e.target.value)} 
              />
            </div>

            <div className="flex justify-center items-center gap-4">
               <select 
                  className="px-6 py-4 border border-gray-300 rounded-xl focus:ring-purple-500 focus:border-purple-500 bg-gray-50 font-bold text-xl cursor-pointer"
                  value={operation}
                  onChange={(e) => setOperation(e.target.value as 'add' | 'sub')}
                >
                  <option value="add">ADD (+)</option>
                  <option value="sub">SUBTRACT (-)</option>
                </select>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Years</label>
                <input type="number" min="0" className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-purple-500 focus:border-purple-500 font-bold text-lg" value={addYears} onChange={(e) => setAddYears(parseInt(e.target.value) || 0)} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Months</label>
                <input type="number" min="0" className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-purple-500 focus:border-purple-500 font-bold text-lg" value={addMonths} onChange={(e) => setAddMonths(parseInt(e.target.value) || 0)} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Weeks</label>
                <input type="number" min="0" className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-purple-500 focus:border-purple-500 font-bold text-lg" value={addWeeks} onChange={(e) => setAddWeeks(parseInt(e.target.value) || 0)} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Days</label>
                <input type="number" min="0" className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-purple-500 focus:border-purple-500 font-bold text-lg" value={addDays} onChange={(e) => setAddDays(parseInt(e.target.value) || 0)} />
              </div>
            </div>

            {addResult && (
              <div className="bg-purple-900 text-white rounded-2xl p-8 text-center shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
                  <Clock className="w-64 h-64" />
                </div>
                <div className="relative z-10">
                  <p className="text-purple-300 font-bold uppercase tracking-wider text-sm mb-4">Resulting Date</p>
                  <div className="text-3xl md:text-5xl font-extrabold tracking-tight mb-2">
                    {formatDate(addResult)}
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
