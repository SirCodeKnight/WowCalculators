import React, { useState } from 'react';
import { Activity, Flame } from 'lucide-react';

export default function BmrCalculator() {
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [unit, setUnit] = useState<'us' | 'metric'>('us');

  const [age, setAge] = useState<string>('30');
  const [weight, setWeight] = useState<string>('180');
  
  // US specific inputs
  const [heightFt, setHeightFt] = useState<string>('5');
  const [heightIn, setHeightIn] = useState<string>('10');
  
  // Metric specific inputs
  const [heightCm, setHeightCm] = useState<string>('178');

  const [bmr, setBmr] = useState<number | null>(null);

  const calculate = () => {
    const a = parseInt(age);
    if (!a) return;

    let wKg = 0;
    let hCm = 0;

    if (unit === 'us') {
      const lbs = parseFloat(weight);
      const ft = parseInt(heightFt) || 0;
      const inches = parseInt(heightIn) || 0;
      if (!lbs) return;
      
      wKg = lbs * 0.453592;
      hCm = (ft * 30.48) + (inches * 2.54);
    } else {
      wKg = parseFloat(weight);
      hCm = parseFloat(heightCm);
    }

    if (!wKg || !hCm) return;

    // Mifflin-St Jeor Equation
    let result = (10 * wKg) + (6.25 * hCm) - (5 * a);
    
    if (gender === 'male') {
      result += 5;
    } else {
      result -= 161;
    }

    setBmr(Math.round(result));
  };

  const activityLevels = [
    { label: 'Sedentary (Little or no exercise)', multiplier: 1.2, color: 'bg-blue-100 border-blue-200 text-blue-800' },
    { label: 'Lightly active (Exercise 1-3 days/week)', multiplier: 1.375, color: 'bg-green-100 border-green-200 text-green-800' },
    { label: 'Moderately active (Exercise 3-5 days/week)', multiplier: 1.55, color: 'bg-yellow-100 border-yellow-200 text-yellow-800' },
    { label: 'Very active (Exercise 6-7 days/week)', multiplier: 1.725, color: 'bg-orange-100 border-orange-200 text-orange-800' },
    { label: 'Extra active (Very hard exercise/physical job)', multiplier: 1.9, color: 'bg-red-100 border-red-200 text-red-800' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200">
        
        {/* Toggle Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8 border-b border-gray-100 pb-8">
          <div className="flex items-center bg-gray-100 p-1 rounded-xl w-full md:w-auto">
            <button 
              className={`flex-1 md:flex-none px-6 py-2 rounded-lg text-sm font-bold transition-colors ${gender === 'male' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
              onClick={() => setGender('male')}
            >Male</button>
            <button 
              className={`flex-1 md:flex-none px-6 py-2 rounded-lg text-sm font-bold transition-colors ${gender === 'female' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
              onClick={() => setGender('female')}
            >Female</button>
          </div>
          
          <div className="flex items-center bg-gray-100 p-1 rounded-xl w-full md:w-auto">
            <button 
              className={`flex-1 md:flex-none px-6 py-2 rounded-lg text-sm font-bold transition-colors ${unit === 'us' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
              onClick={() => setUnit('us')}
            >US Units</button>
            <button 
              className={`flex-1 md:flex-none px-6 py-2 rounded-lg text-sm font-bold transition-colors ${unit === 'metric' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
              onClick={() => setUnit('metric')}
            >Metric</button>
          </div>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
            <input type="number" className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-rose-500 focus:border-rose-500 font-bold" value={age} onChange={(e) => setAge(e.target.value)} />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Weight ({unit === 'us' ? 'lbs' : 'kg'})</label>
            <input type="number" className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-rose-500 focus:border-rose-500 font-bold" value={weight} onChange={(e) => setWeight(e.target.value)} />
          </div>

          {unit === 'us' ? (
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Height (ft)</label>
                <input type="number" className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-rose-500 focus:border-rose-500 font-bold" value={heightFt} onChange={(e) => setHeightFt(e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Height (in)</label>
                <input type="number" className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-rose-500 focus:border-rose-500 font-bold" value={heightIn} onChange={(e) => setHeightIn(e.target.value)} />
              </div>
            </div>
          ) : (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Height (cm)</label>
              <input type="number" className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-rose-500 focus:border-rose-500 font-bold" value={heightCm} onChange={(e) => setHeightCm(e.target.value)} />
            </div>
          )}
        </div>

        <div className="mt-8 pt-8 border-t border-gray-100 flex justify-center">
          <button 
            onClick={calculate}
            className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-lg px-12 py-4 rounded-xl shadow-md transition-transform active:scale-95 flex items-center gap-2"
          >
            <Flame className="w-5 h-5" /> Calculate BMR
          </button>
        </div>
      </div>

      {bmr !== null && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4">
          
          <div className="lg:col-span-1">
            <div className="bg-rose-600 text-white p-8 rounded-3xl shadow-xl flex flex-col justify-center items-center text-center h-full relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full opacity-10 flex items-center justify-center pointer-events-none">
                <Flame className="w-48 h-48" />
              </div>
              <div className="relative z-10">
                <p className="text-rose-200 font-bold uppercase tracking-wider text-sm mb-4">Your Basal Metabolic Rate</p>
                <div className="text-6xl font-extrabold tracking-tight mb-2">
                  {bmr.toLocaleString()}
                </div>
                <p className="text-rose-100 font-medium">Calories / Day</p>
                <div className="mt-6 text-xs text-rose-300 leading-relaxed">
                  This is exactly how many calories your body burns if you stay in bed all day and do absolutely nothing.
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200">
            <h3 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
              <Activity className="w-5 h-5 text-rose-500" /> Total Daily Energy Expenditure (TDEE)
            </h3>
            <p className="text-sm text-gray-500 mb-6">Since you probably don't sleep all day, here is how many calories you ACTUALLY burn based on your activity level.</p>
            
            <div className="space-y-3">
              {activityLevels.map((lvl, i) => {
                const totalCals = Math.round(bmr * lvl.multiplier);
                return (
                  <div key={i} className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${lvl.color}`}>
                    <div className="font-medium text-sm sm:text-base">{lvl.label}</div>
                    <div className="font-extrabold text-lg whitespace-nowrap">{totalCals.toLocaleString()} <span className="text-sm font-normal opacity-75">cal/day</span></div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      )}
    </div>
  );
}
