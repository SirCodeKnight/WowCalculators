import React, { useState, useEffect } from 'react';
import { Clock, Plus, Minus, ArrowRight, Hourglass } from 'lucide-react';

export default function TimeCalculator() {
  const [mode, setMode] = useState<'duration' | 'addsub'>('duration');
  
  // Duration Mode State
  const [startTime, setStartTime] = useState<string>('09:00');
  const [endTime, setEndTime] = useState<string>('17:00');
  
  const [durationResult, setDurationResult] = useState<any>(null);

  // Add/Sub Mode State
  const [baseTime, setBaseTime] = useState<string>('14:30');
  const [operation, setOperation] = useState<'add' | 'sub'>('add');
  const [addHours, setAddHours] = useState<string>('8');
  const [addMinutes, setAddMinutes] = useState<string>('15');

  const [addResult, setAddResult] = useState<any>(null);

  useEffect(() => {
    if (mode === 'duration') {
      calculateDuration();
    } else {
      calculateAddSub();
    }
  }, [mode, startTime, endTime, baseTime, operation, addHours, addMinutes]);

  const calculateDuration = () => {
    if (!startTime || !endTime) return;

    // Parse times (format: HH:MM)
    const [sH, sM] = startTime.split(':').map(Number);
    const [eH, eM] = endTime.split(':').map(Number);

    let startMins = sH * 60 + sM;
    let endMins = eH * 60 + eM;

    // Handle overnight (e.g. 10:00 PM to 6:00 AM)
    if (endMins < startMins) {
      endMins += 24 * 60; // add a full day
    }

    const diffMins = endMins - startMins;
    const hours = Math.floor(diffMins / 60);
    const mins = diffMins % 60;
    
    // Decimal for timesheets (e.g. 8.5 hours)
    const decimal = (diffMins / 60).toFixed(2);

    setDurationResult({
      hours,
      mins,
      decimal
    });
  };

  const calculateAddSub = () => {
    if (!baseTime) return;

    const [bH, bM] = baseTime.split(':').map(Number);
    
    let baseMins = bH * 60 + bM;
    const adjustMins = (parseInt(addHours) || 0) * 60 + (parseInt(addMinutes) || 0);

    if (operation === 'add') {
      baseMins += adjustMins;
    } else {
      baseMins -= adjustMins;
    }

    // Handle wrapping around days
    let finalDayOffset = 0;
    while (baseMins < 0) {
      baseMins += 24 * 60;
      finalDayOffset -= 1;
    }
    
    finalDayOffset += Math.floor(baseMins / (24 * 60));
    baseMins = baseMins % (24 * 60);

    const fH = Math.floor(baseMins / 60);
    const fM = baseMins % 60;

    // Formatting for AM/PM display
    const ampm = fH >= 12 ? 'PM' : 'AM';
    let displayH = fH % 12;
    if (displayH === 0) displayH = 12;
    
    const displayM = fM.toString().padStart(2, '0');

    setAddResult({
      display: `${displayH}:${displayM} ${ampm}`,
      dayOffset: finalDayOffset
    });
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
            <Hourglass className="w-4 h-4" /> Time Between
          </button>
          <button 
            className={`flex-1 py-3 rounded-lg text-sm font-bold transition-colors flex items-center justify-center gap-2 ${mode === 'addsub' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
            onClick={() => setMode('addsub')}
          >
            <Clock className="w-4 h-4" /> Add / Subtract Time
          </button>
        </div>

        {/* DURATION MODE */}
        {mode === 'duration' && (
          <div className="space-y-8 animate-in fade-in zoom-in-95 duration-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Start Time</label>
                <input 
                  type="time" 
                  className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-blue-500 focus:border-blue-500 font-bold text-2xl" 
                  value={startTime} 
                  onChange={(e) => setStartTime(e.target.value)} 
                />
              </div>
              <div className="hidden md:flex justify-center items-end pb-3 text-gray-300">
                <ArrowRight className="w-8 h-8" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">End Time</label>
                <input 
                  type="time" 
                  className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-blue-500 focus:border-blue-500 font-bold text-2xl" 
                  value={endTime} 
                  onChange={(e) => setEndTime(e.target.value)} 
                />
              </div>
            </div>
            
            <p className="text-center text-sm text-gray-500 italic">Note: If End Time is earlier than Start Time, we assume it crossed past midnight into the next day.</p>

            {durationResult && (
              <div className="bg-blue-50 rounded-2xl p-6 md:p-8 text-center border border-blue-100">
                <p className="text-blue-800 font-bold uppercase tracking-wider text-sm mb-2">Total Duration</p>
                
                <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-12 mb-6">
                  <div className="text-5xl md:text-7xl font-extrabold text-blue-900 tracking-tight flex items-baseline gap-2">
                    {durationResult.hours} <span className="text-2xl text-blue-700 font-bold">hrs</span>
                  </div>
                  {durationResult.mins > 0 && (
                    <div className="text-5xl md:text-7xl font-extrabold text-blue-900 tracking-tight flex items-baseline gap-2">
                      {durationResult.mins} <span className="text-2xl text-blue-700 font-bold">mins</span>
                    </div>
                  )}
                </div>

                <div className="inline-block bg-white px-6 py-3 rounded-full border border-blue-200 shadow-sm">
                  <span className="text-gray-500 font-medium mr-2">Payroll Decimal:</span>
                  <span className="font-bold text-blue-900">{durationResult.decimal} hours</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ADD/SUBTRACT MODE */}
        {mode === 'addsub' && (
          <div className="space-y-8 animate-in fade-in zoom-in-95 duration-300">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-center">Starting Time</label>
              <input 
                type="time" 
                className="block w-full max-w-sm mx-auto px-4 py-3 border border-gray-300 rounded-xl focus:ring-cyan-500 focus:border-cyan-500 font-bold text-2xl text-center" 
                value={baseTime} 
                onChange={(e) => setBaseTime(e.target.value)} 
              />
            </div>

            <div className="flex justify-center items-center gap-4">
               <select 
                  className="px-6 py-4 border border-gray-300 rounded-xl focus:ring-cyan-500 focus:border-cyan-500 bg-gray-50 font-bold text-xl cursor-pointer"
                  value={operation}
                  onChange={(e) => setOperation(e.target.value as 'add' | 'sub')}
                >
                  <option value="add">ADD (+)</option>
                  <option value="sub">SUBTRACT (-)</option>
                </select>
            </div>

            <div className="flex flex-col md:flex-row justify-center gap-6">
              <div className="text-center">
                <label className="block text-sm font-medium text-gray-700 mb-2">Hours</label>
                <div className="relative inline-block w-32">
                  <input type="number" min="0" className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-cyan-500 focus:border-cyan-500 font-bold text-2xl text-center" value={addHours} onChange={(e) => setAddHours(e.target.value)} />
                </div>
              </div>
              <div className="text-center">
                <label className="block text-sm font-medium text-gray-700 mb-2">Minutes</label>
                <div className="relative inline-block w-32">
                  <input type="number" min="0" max="59" className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-cyan-500 focus:border-cyan-500 font-bold text-2xl text-center" value={addMinutes} onChange={(e) => setAddMinutes(e.target.value)} />
                </div>
              </div>
            </div>

            {addResult && (
              <div className="bg-cyan-900 text-white rounded-2xl p-8 text-center shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
                  <Clock className="w-64 h-64" />
                </div>
                <div className="relative z-10">
                  <p className="text-cyan-300 font-bold uppercase tracking-wider text-sm mb-4">Resulting Time</p>
                  <div className="text-5xl md:text-7xl font-extrabold tracking-tight mb-2">
                    {addResult.display}
                  </div>
                  {addResult.dayOffset !== 0 && (
                    <div className="inline-block mt-4 bg-cyan-800 px-4 py-1 rounded-full text-cyan-200 text-sm font-bold">
                      {addResult.dayOffset > 0 ? `+${addResult.dayOffset} Day(s) later` : `${addResult.dayOffset} Day(s) prior`}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
