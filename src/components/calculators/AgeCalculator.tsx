import React, { useState, useEffect, useMemo } from 'react';
import { Calendar, Clock, Sparkles } from 'lucide-react';

export default function AgeCalculator() {
  const [dob, setDob] = useState<string>('2000-01-01');
  const [targetDate, setTargetDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [now, setNow] = useState(new Date());

  // Live timer tick for birthday countdown
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const results = useMemo(() => {
    const birthDate = new Date(dob);
    const target = new Date(targetDate);
    
    if (isNaN(birthDate.getTime()) || isNaN(target.getTime())) return null;

    let years = target.getFullYear() - birthDate.getFullYear();
    let months = target.getMonth() - birthDate.getMonth();
    let days = target.getDate() - birthDate.getDate();

    if (days < 0) {
      months--;
      // Get days in previous month
      const prevMonth = new Date(target.getFullYear(), target.getMonth(), 0);
      days += prevMonth.getDate();
    }
    
    if (months < 0) {
      years--;
      months += 12;
    }

    // Total breakdowns
    const diffTime = Math.abs(target.getTime() - birthDate.getTime());
    const totalDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = (years * 12) + months;
    
    // Countdown to next birthday
    const nextBday = new Date(now.getFullYear(), birthDate.getMonth(), birthDate.getDate());
    if (now > nextBday) {
      nextBday.setFullYear(now.getFullYear() + 1);
    }
    const cdDiff = nextBday.getTime() - now.getTime();
    const cdDays = Math.floor(cdDiff / (1000 * 60 * 60 * 24));
    const cdHours = Math.floor((cdDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const cdMins = Math.floor((cdDiff % (1000 * 60 * 60)) / (1000 * 60));
    const cdSecs = Math.floor((cdDiff % (1000 * 60)) / 1000);

    // Zodiac
    const getZodiac = (m: number, d: number) => {
      const days = [20,19,21,20,21,21,23,23,23,23,22,22];
      const signs = ["Aquarius","Pisces","Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius","Capricorn"];
      return m === 0 && d <= 19 ? "Capricorn" : d <= days[m] ? signs[m-1] : signs[m];
    };
    
    // Month is 0-indexed for getZodiac
    const zodiac = getZodiac(birthDate.getMonth(), birthDate.getDate());

    return {
      years, months, days,
      totalMonths, totalWeeks, totalDays,
      cdDays, cdHours, cdMins, cdSecs,
      zodiac
    };
  }, [dob, targetDate, now]);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-600" /> Enter Dates
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
              <input type="date" className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-black focus:border-black text-lg" value={dob} onChange={(e) => setDob(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Age at the date of</label>
              <input type="date" className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-black focus:border-black text-lg" value={targetDate} onChange={(e) => setTargetDate(e.target.value)} />
            </div>
          </div>
        </div>

        {results && (
          <div className="bg-blue-600 text-white p-8 rounded-2xl flex flex-col justify-center items-center text-center shadow-lg">
            <p className="text-blue-200 font-medium uppercase tracking-wider text-sm mb-2">Your Age Is</p>
            <div className="text-5xl font-extrabold tracking-tight mb-2">
              {results.years} <span className="text-2xl font-normal text-blue-200">years</span>
            </div>
            <div className="text-2xl font-bold">
              {results.months} <span className="text-lg font-normal text-blue-200 mr-2">months</span>
              {results.days} <span className="text-lg font-normal text-blue-200">days</span>
            </div>
          </div>
        )}
      </div>

      {results && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-8 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200">
            <h3 className="font-bold text-gray-900 mb-6">Total Time Alive Breakdown</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-gray-50 p-4 rounded-2xl text-center border border-gray-100">
                <div className="text-2xl font-bold text-gray-900">{results.totalMonths.toLocaleString()}</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider mt-1">Months</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-2xl text-center border border-gray-100">
                <div className="text-2xl font-bold text-gray-900">{results.totalWeeks.toLocaleString()}</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider mt-1">Weeks</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-2xl text-center border border-gray-100">
                <div className="text-2xl font-bold text-gray-900">{results.totalDays.toLocaleString()}</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider mt-1">Days</div>
              </div>
            </div>
          </div>

          <div className="md:col-span-4 space-y-6">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-6 rounded-3xl text-white shadow-md text-center">
              <div className="flex items-center justify-center gap-2 mb-4 text-indigo-100">
                <Clock className="w-5 h-5" /> Next Birthday
              </div>
              <div className="grid grid-cols-4 gap-2 text-center divide-x divide-white/20 border border-white/20 rounded-xl py-2 bg-black/10">
                <div><div className="text-lg font-bold">{results.cdDays}</div><div className="text-[10px] uppercase">Days</div></div>
                <div><div className="text-lg font-bold">{results.cdHours}</div><div className="text-[10px] uppercase">Hrs</div></div>
                <div><div className="text-lg font-bold">{results.cdMins}</div><div className="text-[10px] uppercase">Min</div></div>
                <div><div className="text-lg font-bold">{results.cdSecs}</div><div className="text-[10px] uppercase">Sec</div></div>
              </div>
            </div>
            
            <div className="bg-amber-50 p-6 rounded-3xl border border-amber-100 flex items-center gap-4">
              <div className="bg-amber-200 p-3 rounded-full text-amber-700">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-amber-700 font-medium">Zodiac Sign</p>
                <p className="text-xl font-bold text-amber-900">{results.zodiac}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
