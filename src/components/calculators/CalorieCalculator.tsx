import React, { useState, useMemo } from 'react';
import { Flame, Info } from 'lucide-react';

type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';

export default function CalorieCalculator() {
  const [unitSystem, setUnitSystem] = useState<'imperial' | 'metric'>('imperial');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [age, setAge] = useState<number>(30);
  
  // Imperial
  const [feet, setFeet] = useState<number>(5);
  const [inches, setInches] = useState<number>(10);
  const [lbs, setLbs] = useState<number>(175);

  // Metric
  const [cm, setCm] = useState<number>(178);
  const [kg, setKg] = useState<number>(79.5);

  const [activity, setActivity] = useState<ActivityLevel>('moderate');

  const activityMultipliers: Record<ActivityLevel, number> = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    very_active: 1.9,
  };

  const activityDescriptions: Record<ActivityLevel, string> = {
    sedentary: "Little to no exercise, desk job",
    light: "Light exercise/sports 1-3 days/week",
    moderate: "Moderate exercise/sports 3-5 days/week",
    active: "Hard exercise/sports 6-7 days a week",
    very_active: "Very hard exercise, physical job, or training twice a day",
  };

  const results = useMemo(() => {
    let weightKg = kg;
    let heightCm = cm;

    if (unitSystem === 'imperial') {
      weightKg = lbs * 0.453592;
      heightCm = ((feet * 12) + inches) * 2.54;
    }

    // Mifflin-St Jeor Equation
    let bmr = 0;
    if (gender === 'male') {
      bmr = (10 * weightKg) + (6.25 * heightCm) - (5 * age) + 5;
    } else {
      bmr = (10 * weightKg) + (6.25 * heightCm) - (5 * age) - 161;
    }

    const tdee = bmr * activityMultipliers[activity];

    // Targets
    const maintain = Math.round(tdee);
    const lose05 = Math.round(tdee - 250); // 0.5 lb / 0.25 kg week
    const lose1 = Math.round(tdee - 500);  // 1 lb / 0.5 kg week
    const lose2 = Math.round(tdee - 1000); // 2 lb / 1 kg week
    const gain1 = Math.round(tdee + 500);  // 1 lb / 0.5 kg week

    return {
      bmr: Math.round(bmr),
      maintain,
      lose05: Math.max(1200, lose05), // Prevent going below safe limits trivially
      lose1: Math.max(1200, lose1),
      lose2: Math.max(1200, lose2),
      gain1,
      macros: {
        protein: Math.round((maintain * 0.3) / 4), // 30% protein (4 cal/g)
        carbs: Math.round((maintain * 0.4) / 4), // 40% carbs (4 cal/g)
        fat: Math.round((maintain * 0.3) / 9),   // 30% fat (9 cal/g)
      }
    };
  }, [unitSystem, gender, age, feet, inches, lbs, cm, kg, activity]);

  return (
    <div className="max-w-5xl mx-auto bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <Flame className="w-6 h-6 text-orange-500" /> Calorie Calculator
        </h2>
        
        <div className="flex bg-gray-100 p-1 rounded-xl w-full sm:w-auto">
          <button 
            onClick={() => setUnitSystem('imperial')}
            className={`flex-1 sm:flex-none px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${unitSystem === 'imperial' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
          >
            Imperial (US)
          </button>
          <button 
            onClick={() => setUnitSystem('metric')}
            className={`flex-1 sm:flex-none px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${unitSystem === 'metric' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
          >
            Metric
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Input Section */}
        <div className="lg:col-span-5 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
              <input type="number" min="15" max="120" className="block w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-black focus:border-black" value={age} onChange={(e) => setAge(Number(e.target.value))} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
              <div className="flex bg-gray-100 p-1 rounded-xl h-[46px]">
                <button onClick={() => setGender('male')} className={`flex-1 rounded-lg text-sm font-medium transition-colors ${gender === 'male' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'}`}>Male</button>
                <button onClick={() => setGender('female')} className={`flex-1 rounded-lg text-sm font-medium transition-colors ${gender === 'female' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'}`}>Female</button>
              </div>
            </div>
          </div>

          {unitSystem === 'imperial' ? (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Height</label>
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative">
                    <input type="number" min="1" max="8" className="block w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-black focus:border-black" value={feet} onChange={(e) => setFeet(Number(e.target.value))} />
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-400">ft</div>
                  </div>
                  <div className="relative">
                    <input type="number" min="0" max="11" className="block w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-black focus:border-black" value={inches} onChange={(e) => setInches(Number(e.target.value))} />
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-400">in</div>
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Weight</label>
                <div className="relative">
                  <input type="number" min="50" className="block w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-black focus:border-black" value={lbs} onChange={(e) => setLbs(Number(e.target.value))} />
                  <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-400">lbs</div>
                </div>
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Height</label>
                <div className="relative">
                  <input type="number" min="100" className="block w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-black focus:border-black" value={cm} onChange={(e) => setCm(Number(e.target.value))} />
                  <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-400">cm</div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Weight</label>
                <div className="relative">
                  <input type="number" min="30" className="block w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-black focus:border-black" value={kg} onChange={(e) => setKg(Number(e.target.value))} />
                  <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-400">kg</div>
                </div>
              </div>
            </>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Activity Level</label>
            <select 
              className="block w-full px-4 py-3 border border-gray-300 rounded-xl bg-white focus:ring-black focus:border-black"
              value={activity}
              onChange={(e) => setActivity(e.target.value as ActivityLevel)}
            >
              <option value="sedentary">Sedentary (Office Job)</option>
              <option value="light">Light Exercise (1-2 days/week)</option>
              <option value="moderate">Moderate Exercise (3-5 days/week)</option>
              <option value="active">Active (6-7 days/week)</option>
              <option value="very_active">Very Active (Physical Job / 2x day)</option>
            </select>
            <p className="mt-2 text-sm text-gray-500 flex items-center gap-1.5">
              <Info className="w-4 h-4" /> {activityDescriptions[activity]}
            </p>
          </div>
        </div>

        {/* Results Section */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="bg-gray-900 text-white p-8 rounded-3xl shadow-xl flex-1 flex flex-col justify-center">
            <div className="text-center mb-8">
              <p className="text-gray-400 font-medium uppercase tracking-wider text-sm mb-2">Maintain Weight (TDEE)</p>
              <div className="text-6xl font-extrabold tracking-tight text-white flex items-end justify-center gap-2">
                {results.maintain.toLocaleString()} <span className="text-2xl text-gray-400 font-normal pb-2">cal/day</span>
              </div>
              <p className="text-sm text-gray-400 mt-4 max-w-md mx-auto">This is the total number of calories your body burns in a day based on your activity level.</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="bg-white/10 rounded-xl p-4 text-center border border-white/5">
                <p className="text-white/60 text-xs font-medium uppercase mb-1">{unitSystem === 'imperial' ? 'Lose 0.5 lb' : 'Lose 0.25 kg'}/wk</p>
                <p className="text-xl font-bold text-white">{results.lose05.toLocaleString()}</p>
              </div>
              <div className="bg-white/10 rounded-xl p-4 text-center border border-orange-500/30">
                <p className="text-white/60 text-xs font-medium uppercase mb-1">{unitSystem === 'imperial' ? 'Lose 1 lb' : 'Lose 0.5 kg'}/wk</p>
                <p className="text-xl font-bold text-orange-400">{results.lose1.toLocaleString()}</p>
              </div>
              <div className="bg-white/10 rounded-xl p-4 text-center border border-red-500/30">
                <p className="text-white/60 text-xs font-medium uppercase mb-1">{unitSystem === 'imperial' ? 'Lose 2 lbs' : 'Lose 1 kg'}/wk</p>
                <p className="text-xl font-bold text-red-400">{results.lose2.toLocaleString()}</p>
              </div>
              <div className="bg-white/10 rounded-xl p-4 text-center border border-green-500/30">
                <p className="text-white/60 text-xs font-medium uppercase mb-1">{unitSystem === 'imperial' ? 'Gain 1 lb' : 'Gain 0.5 kg'}/wk</p>
                <p className="text-xl font-bold text-green-400">{results.gain1.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="bg-orange-50 rounded-3xl p-6 md:p-8 border border-orange-100">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
               Suggested Maintenance Macros <span className="text-sm font-normal text-gray-500 ml-2">(30/40/30 split)</span>
            </h3>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-gray-500 text-sm font-medium mb-1">Protein</p>
                <p className="text-2xl font-bold text-gray-900">{results.macros.protein}g</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm font-medium mb-1">Carbohydrates</p>
                <p className="text-2xl font-bold text-gray-900">{results.macros.carbs}g</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm font-medium mb-1">Fat</p>
                <p className="text-2xl font-bold text-gray-900">{results.macros.fat}g</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
