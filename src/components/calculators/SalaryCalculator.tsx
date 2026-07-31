import React, { useState, useEffect } from 'react';
import { DollarSign, Clock, Calendar, Briefcase } from 'lucide-react';

export default function SalaryCalculator() {
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(40);
  const [daysPerWeek, setDaysPerWeek] = useState<number>(5);
  const [weeksPerYear, setWeeksPerYear] = useState<number>(52);

  const [hourly, setHourly] = useState<string>('25.00');
  const [daily, setDaily] = useState<string>('200.00');
  const [weekly, setWeekly] = useState<string>('1000.00');
  const [biweekly, setBiweekly] = useState<string>('2000.00');
  const [monthly, setMonthly] = useState<string>('4333.33');
  const [annually, setAnnually] = useState<string>('52000.00');

  const [lastEdited, setLastEdited] = useState<'hourly'|'daily'|'weekly'|'biweekly'|'monthly'|'annually'>('hourly');

  // Unified calculation engine based on hourly rate
  const calculateAllFromHourly = (hRate: number) => {
    const dRate = hRate * (hoursPerWeek / daysPerWeek);
    const wRate = hRate * hoursPerWeek;
    const biRate = wRate * 2;
    const aRate = wRate * weeksPerYear;
    const mRate = aRate / 12;

    setDaily(dRate.toFixed(2));
    setWeekly(wRate.toFixed(2));
    setBiweekly(biRate.toFixed(2));
    setMonthly(mRate.toFixed(2));
    setAnnually(aRate.toFixed(2));
  };

  // Triggers when constants change, keeping the last edited value as the source of truth
  useEffect(() => {
    let baseHourly = parseFloat(hourly) || 0;
    if (lastEdited === 'daily') baseHourly = (parseFloat(daily) || 0) / (hoursPerWeek / daysPerWeek);
    if (lastEdited === 'weekly') baseHourly = (parseFloat(weekly) || 0) / hoursPerWeek;
    if (lastEdited === 'biweekly') baseHourly = (parseFloat(biweekly) || 0) / 2 / hoursPerWeek;
    if (lastEdited === 'monthly') baseHourly = ((parseFloat(monthly) || 0) * 12) / weeksPerYear / hoursPerWeek;
    if (lastEdited === 'annually') baseHourly = (parseFloat(annually) || 0) / weeksPerYear / hoursPerWeek;

    if (lastEdited !== 'hourly') setHourly(baseHourly.toFixed(2));
    calculateAllFromHourly(baseHourly);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hoursPerWeek, daysPerWeek, weeksPerYear]);

  // Handlers for bi-directional input
  const handleInput = (type: 'hourly'|'daily'|'weekly'|'biweekly'|'monthly'|'annually', value: string) => {
    setLastEdited(type);
    const num = parseFloat(value) || 0;

    switch(type) {
      case 'hourly':
        setHourly(value);
        calculateAllFromHourly(num);
        break;
      case 'daily':
        setDaily(value);
        calculateAllFromHourly(num / (hoursPerWeek / daysPerWeek));
        break;
      case 'weekly':
        setWeekly(value);
        calculateAllFromHourly(num / hoursPerWeek);
        break;
      case 'biweekly':
        setBiweekly(value);
        calculateAllFromHourly(num / 2 / hoursPerWeek);
        break;
      case 'monthly':
        setMonthly(value);
        calculateAllFromHourly((num * 12) / weeksPerYear / hoursPerWeek);
        break;
      case 'annually':
        setAnnually(value);
        calculateAllFromHourly(num / weeksPerYear / hoursPerWeek);
        break;
    }
  };

  const formatCurrency = (val: string) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(parseFloat(val) || 0);

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-200">
        <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
          <Clock className="w-5 h-5 text-green-600" /> Work Settings
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Hours per Week</label>
            <input type="number" min="1" max="168" className="block w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-black focus:border-black" value={hoursPerWeek} onChange={(e) => setHoursPerWeek(Number(e.target.value))} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Days per Week</label>
            <input type="number" min="1" max="7" className="block w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-black focus:border-black" value={daysPerWeek} onChange={(e) => setDaysPerWeek(Number(e.target.value))} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Weeks per Year</label>
            <input type="number" min="1" max="52" className="block w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-black focus:border-black" value={weeksPerYear} onChange={(e) => setWeeksPerYear(Number(e.target.value))} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200 space-y-6">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-2">
            <DollarSign className="w-6 h-6 text-green-600" /> Salary Conversions
          </h2>
          <p className="text-sm text-gray-500 mb-6">Type in any field to automatically calculate the rest.</p>

          <div className="space-y-4">
            <div className="flex items-center">
              <label className="w-24 text-sm font-medium text-gray-700">Hourly</label>
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><DollarSign className="h-4 w-4 text-gray-400" /></div>
                <input type="number" className="block w-full pl-8 pr-4 py-2.5 border border-gray-300 rounded-xl focus:ring-green-500 focus:border-green-500 font-bold" value={hourly} onChange={(e) => handleInput('hourly', e.target.value)} />
              </div>
            </div>
            
            <div className="flex items-center">
              <label className="w-24 text-sm font-medium text-gray-700">Daily</label>
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><DollarSign className="h-4 w-4 text-gray-400" /></div>
                <input type="number" className="block w-full pl-8 pr-4 py-2.5 border border-gray-300 rounded-xl focus:ring-green-500 focus:border-green-500 font-bold" value={daily} onChange={(e) => handleInput('daily', e.target.value)} />
              </div>
            </div>

            <div className="flex items-center">
              <label className="w-24 text-sm font-medium text-gray-700">Weekly</label>
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><DollarSign className="h-4 w-4 text-gray-400" /></div>
                <input type="number" className="block w-full pl-8 pr-4 py-2.5 border border-gray-300 rounded-xl focus:ring-green-500 focus:border-green-500 font-bold" value={weekly} onChange={(e) => handleInput('weekly', e.target.value)} />
              </div>
            </div>

            <div className="flex items-center">
              <label className="w-24 text-sm font-medium text-gray-700">Bi-Weekly</label>
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><DollarSign className="h-4 w-4 text-gray-400" /></div>
                <input type="number" className="block w-full pl-8 pr-4 py-2.5 border border-gray-300 rounded-xl focus:ring-green-500 focus:border-green-500 font-bold" value={biweekly} onChange={(e) => handleInput('biweekly', e.target.value)} />
              </div>
            </div>

            <div className="flex items-center">
              <label className="w-24 text-sm font-medium text-gray-700">Monthly</label>
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><DollarSign className="h-4 w-4 text-gray-400" /></div>
                <input type="number" className="block w-full pl-8 pr-4 py-2.5 border border-gray-300 rounded-xl focus:ring-green-500 focus:border-green-500 font-bold text-green-700 bg-green-50" value={monthly} onChange={(e) => handleInput('monthly', e.target.value)} />
              </div>
            </div>

            <div className="flex items-center">
              <label className="w-24 text-sm font-medium text-gray-700">Annually</label>
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><DollarSign className="h-4 w-4 text-gray-400" /></div>
                <input type="number" className="block w-full pl-8 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-green-500 focus:border-green-500 font-extrabold text-xl text-green-900 bg-green-100" value={annually} onChange={(e) => handleInput('annually', e.target.value)} />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="bg-gray-900 text-white p-8 rounded-3xl shadow-xl flex-1 flex flex-col justify-center">
            <div className="text-center mb-8">
              <p className="text-gray-400 font-medium uppercase tracking-wider text-sm mb-2">Annual Gross Income</p>
              <div className="text-6xl font-extrabold tracking-tight text-white mb-2">
                {formatCurrency(annually)}
              </div>
              <p className="text-green-400 font-medium flex items-center justify-center gap-1">
                <Briefcase className="w-4 h-4" /> Before taxes and deductions
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 rounded-xl p-4 text-center border border-white/5">
                <p className="text-gray-400 text-xs font-medium uppercase mb-1">Monthly</p>
                <p className="text-xl font-bold text-white">{formatCurrency(monthly)}</p>
              </div>
              <div className="bg-white/10 rounded-xl p-4 text-center border border-white/5">
                <p className="text-gray-400 text-xs font-medium uppercase mb-1">Bi-Weekly</p>
                <p className="text-xl font-bold text-white">{formatCurrency(biweekly)}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-amber-50 p-6 rounded-3xl border border-amber-100">
            <h4 className="font-bold text-amber-900 mb-2 flex items-center gap-2">
              <Calendar className="w-5 h-5" /> Working Hours Snapshot
            </h4>
            <p className="text-amber-800 text-sm leading-relaxed">
              Based on your settings, you are working <strong>{hoursPerWeek * weeksPerYear}</strong> hours per year across <strong>{daysPerWeek * weeksPerYear}</strong> days.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
