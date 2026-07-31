import React, { useState, useEffect } from 'react';
import { Heart, Calendar, Info } from 'lucide-react';

function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

function formatDate(date: Date, format: 'short' | 'full' = 'short'): string {
  if (format === 'full') {
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric' });
  }
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export default function OvulationCalculator() {
  const [lastPeriodDate, setLastPeriodDate] = useState<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() - 14);
    return d.toISOString().split('T')[0];
  });
  const [cycleLength, setCycleLength] = useState<string>('28');
  const [periodLength, setPeriodLength] = useState<string>('5');
  const [results, setResults] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [lastPeriodDate, cycleLength, periodLength]);

  const calculate = () => {
    const lmp = new Date(lastPeriodDate + 'T00:00:00');
    const cycle = parseInt(cycleLength) || 28;
    const pLen = parseInt(periodLength) || 5;

    if (isNaN(lmp.getTime())) {
      setResults(null);
      return;
    }

    // Ovulation happens approx. 14 days before the next period
    const ovulationDay = addDays(lmp, cycle - 14);
    
    // Fertile window: 5 days before ovulation + ovulation day (6 days total)
    const fertileStart = addDays(ovulationDay, -5);
    const fertileEnd = ovulationDay;

    // Next expected period
    const nextPeriodStart = addDays(lmp, cycle);
    const nextPeriodEnd = addDays(nextPeriodStart, pLen - 1);

    // Period end
    const periodEnd = addDays(lmp, pLen - 1);

    // Build calendar data for next 35 days from LMP
    const calendarDays = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < 35; i++) {
      const day = addDays(lmp, i);
      let type = 'normal';

      if (day >= lmp && day <= periodEnd) type = 'period';
      else if (day >= fertileStart && day < ovulationDay) type = 'fertile';
      else if (day.toDateString() === ovulationDay.toDateString()) type = 'ovulation';
      else if (day >= nextPeriodStart && day <= nextPeriodEnd) type = 'next-period';

      const isToday = day.toDateString() === today.toDateString();

      calendarDays.push({ date: day, type, isToday });
    }

    setResults({
      ovulationDay,
      fertileStart,
      fertileEnd,
      nextPeriodStart,
      calendarDays,
      periodEnd
    });
  };

  const getDayStyle = (type: string) => {
    switch (type) {
      case 'period': return 'bg-rose-400 text-white';
      case 'fertile': return 'bg-emerald-200 text-emerald-900';
      case 'ovulation': return 'bg-emerald-500 text-white font-black ring-2 ring-emerald-300 ring-offset-1';
      case 'next-period': return 'bg-rose-200 text-rose-800';
      default: return 'bg-gray-50 text-gray-500';
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">

      {/* Inputs */}
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2 border-b pb-4 mb-6">
          <Heart className="w-6 h-6 text-rose-400" /> Ovulation & Fertile Window Calculator
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">First Day of Last Period</label>
            <input
              type="date"
              className="block w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-rose-400 focus:border-rose-400 font-bold text-gray-900 bg-gray-50 transition-all"
              value={lastPeriodDate}
              onChange={(e) => setLastPeriodDate(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Cycle Length (Days)</label>
            <input
              type="number" min="21" max="45"
              className="block w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-rose-400 focus:border-rose-400 font-bold text-gray-900 bg-gray-50 transition-all"
              value={cycleLength}
              onChange={(e) => setCycleLength(e.target.value)}
            />
            <p className="text-xs text-gray-400 mt-1">Avg. is 28 days (21–45 is normal)</p>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Period Length (Days)</label>
            <input
              type="number" min="2" max="10"
              className="block w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-rose-400 focus:border-rose-400 font-bold text-gray-900 bg-gray-50 transition-all"
              value={periodLength}
              onChange={(e) => setPeriodLength(e.target.value)}
            />
          </div>
        </div>
      </div>

      {results && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8">

          {/* Key Dates */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-rose-50 p-6 rounded-2xl border border-rose-100 text-center">
              <div className="w-8 h-8 bg-rose-400 rounded-full mx-auto mb-3"></div>
              <p className="text-xs font-bold text-rose-600 uppercase tracking-wider mb-1">Fertile Window Opens</p>
              <p className="text-xl font-black text-gray-900">{formatDate(results.fertileStart, 'full')}</p>
            </div>
            <div className="bg-emerald-50 p-6 rounded-2xl border-2 border-emerald-300 text-center relative overflow-hidden shadow-md">
              <div className="absolute inset-0 bg-emerald-500/5"></div>
              <div className="relative z-10">
                <div className="w-8 h-8 bg-emerald-500 rounded-full mx-auto mb-3"></div>
                <p className="text-xs font-bold text-emerald-700 uppercase tracking-wider mb-1">Peak Ovulation Day</p>
                <p className="text-xl font-black text-gray-900">{formatDate(results.ovulationDay, 'full')}</p>
              </div>
            </div>
            <div className="bg-rose-50 p-6 rounded-2xl border border-rose-100 text-center">
              <div className="w-8 h-8 bg-rose-200 rounded-full mx-auto mb-3 border-2 border-rose-400 border-dashed"></div>
              <p className="text-xs font-bold text-rose-600 uppercase tracking-wider mb-1">Next Period Expected</p>
              <p className="text-xl font-black text-gray-900">{formatDate(results.nextPeriodStart, 'full')}</p>
            </div>
          </div>

          {/* Calendar */}
          <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2 mb-6">
              <Calendar className="w-5 h-5 text-gray-400" /> Your Cycle Calendar
            </h3>

            {/* Legend */}
            <div className="flex flex-wrap gap-4 mb-6 text-xs font-bold">
              <div className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-rose-400 inline-block"></span> Period</div>
              <div className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-emerald-200 inline-block"></span> Fertile Window</div>
              <div className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-emerald-500 inline-block"></span> Ovulation Day</div>
              <div className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-rose-200 border-2 border-rose-400 border-dashed inline-block"></span> Next Period</div>
            </div>

            <div className="grid grid-cols-7 gap-1 md:gap-2">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                <div key={d} className="text-center text-xs font-bold text-gray-400 uppercase py-1">{d}</div>
              ))}
              {/* Offset for first day */}
              {Array.from({ length: results.calendarDays[0].date.getDay() }).map((_, i) => (
                <div key={`offset-${i}`}></div>
              ))}
              {results.calendarDays.map((day: any, idx: number) => (
                <div
                  key={idx}
                  className={`aspect-square flex flex-col items-center justify-center rounded-xl text-sm transition-all ${getDayStyle(day.type)} ${day.isToday ? 'ring-2 ring-gray-900 ring-offset-1' : ''}`}
                  title={formatDate(day.date, 'full')}
                >
                  <span className="font-bold">{day.date.getDate()}</span>
                  {day.isToday && <span className="text-[8px] font-black uppercase tracking-tighter leading-none opacity-75">Today</span>}
                </div>
              ))}
            </div>
          </div>

          {/* Info Note */}
          <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 flex items-start gap-3">
            <Info className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-amber-800 font-medium">
              This calculator provides estimates based on an average cycle. Actual ovulation can vary significantly. Consult a healthcare provider for fertility planning. Not a substitute for medical advice.
            </p>
          </div>

        </div>
      )}

    </div>
  );
}
