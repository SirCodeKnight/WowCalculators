import React, { useState, useEffect } from 'react';
import { Flame, Activity, TrendingDown, TrendingUp, Target, Scale } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

type Gender = 'male' | 'female';
type Goal = 'cut' | 'maintain' | 'bulk';

const activityLevels = [
  { value: 1.2, label: 'Sedentary', desc: 'Little or no exercise, desk job' },
  { value: 1.375, label: 'Lightly Active', desc: 'Light exercise/sports 1-3 days/week' },
  { value: 1.55, label: 'Moderately Active', desc: 'Moderate exercise/sports 3-5 days/week' },
  { value: 1.725, label: 'Very Active', desc: 'Hard exercise/sports 6-7 days a week' },
  { value: 1.9, label: 'Extra Active', desc: 'Very hard exercise, physical job or 2x training' }
];

export default function TdeeCalculator() {
  const [gender, setGender] = useState<Gender>('male');
  const [age, setAge] = useState<string>('30');
  const [weight, setWeight] = useState<string>('180');
  const [heightFeet, setHeightFeet] = useState<string>('5');
  const [heightInches, setHeightInches] = useState<string>('10');
  const [activity, setActivity] = useState<number>(1.55);
  
  const [goal, setGoal] = useState<Goal>('maintain');
  const [results, setResults] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [gender, age, weight, heightFeet, heightInches, activity, goal]);

  const calculate = () => {
    const w = parseFloat(weight) || 0;
    const hF = parseFloat(heightFeet) || 0;
    const hI = parseFloat(heightInches) || 0;
    const a = parseInt(age) || 0;

    if (w <= 0 || hF < 0 || hI < 0 || a <= 0) {
      setResults(null);
      return;
    }

    // Convert to metric for Mifflin-St Jeor
    const weightKg = w * 0.453592;
    const heightCm = ((hF * 12) + hI) * 2.54;

    // Mifflin-St Jeor BMR
    let bmr = (10 * weightKg) + (6.25 * heightCm) - (5 * a);
    if (gender === 'male') {
      bmr += 5;
    } else {
      bmr -= 161;
    }

    const tdee = Math.round(bmr * activity);
    
    let targetCalories = tdee;
    if (goal === 'cut') targetCalories -= 500;
    if (goal === 'bulk') targetCalories += 500;

    // Macro estimation based on standard goals
    let p = 0; let f = 0; let c = 0;
    if (goal === 'cut') {
      // High protein to preserve muscle
      p = targetCalories * 0.40;
      f = targetCalories * 0.30;
      c = targetCalories * 0.30;
    } else if (goal === 'maintain') {
      p = targetCalories * 0.30;
      f = targetCalories * 0.30;
      c = targetCalories * 0.40;
    } else if (goal === 'bulk') {
      // Higher carbs for energy
      p = targetCalories * 0.25;
      f = targetCalories * 0.25;
      c = targetCalories * 0.50;
    }

    const proteinGrams = Math.round(p / 4);
    const fatGrams = Math.round(f / 9);
    const carbGrams = Math.round(c / 4);

    setResults({
      bmr: Math.round(bmr),
      tdee,
      targetCalories,
      macros: [
        { name: 'Protein', value: proteinGrams, color: '#f43f5e' },
        { name: 'Fat', value: fatGrams, color: '#eab308' },
        { name: 'Carbs', value: carbGrams, color: '#3b82f6' }
      ]
    });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Input Section */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-200">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-6 border-b pb-4">
              <Activity className="w-6 h-6 text-orange-500" /> Stats & Activity
            </h2>

            <div className="space-y-5">
              
              <div className="flex gap-2">
                <button onClick={() => setGender('male')} className={`flex-1 py-3 rounded-xl font-bold text-sm transition-colors ${gender === 'male' ? 'bg-orange-100 text-orange-700 border-2 border-orange-500' : 'bg-gray-50 text-gray-500 border-2 border-transparent hover:bg-gray-100'}`}>Male</button>
                <button onClick={() => setGender('female')} className={`flex-1 py-3 rounded-xl font-bold text-sm transition-colors ${gender === 'female' ? 'bg-orange-100 text-orange-700 border-2 border-orange-500' : 'bg-gray-50 text-gray-500 border-2 border-transparent hover:bg-gray-100'}`}>Female</button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Age</label>
                  <input type="number" className="block w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-orange-500 focus:border-orange-500 font-bold bg-gray-50" value={age} onChange={(e) => setAge(e.target.value)} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Weight (lbs)</label>
                  <input type="number" className="block w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-orange-500 focus:border-orange-500 font-bold bg-gray-50" value={weight} onChange={(e) => setWeight(e.target.value)} />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Height</label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <input type="number" className="block w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-orange-500 focus:border-orange-500 font-bold bg-gray-50" value={heightFeet} onChange={(e) => setHeightFeet(e.target.value)} />
                    <span className="absolute inset-y-0 right-4 flex items-center text-gray-400 font-bold pointer-events-none">ft</span>
                  </div>
                  <div className="relative flex-1">
                    <input type="number" className="block w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-orange-500 focus:border-orange-500 font-bold bg-gray-50" value={heightInches} onChange={(e) => setHeightInches(e.target.value)} />
                    <span className="absolute inset-y-0 right-4 flex items-center text-gray-400 font-bold pointer-events-none">in</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Activity Level</label>
                <div className="space-y-2">
                  {activityLevels.map((lvl) => (
                     <button 
                       key={lvl.value} 
                       onClick={() => setActivity(lvl.value)}
                       className={`w-full text-left px-4 py-3 rounded-xl border-2 transition-all flex flex-col ${activity === lvl.value ? 'bg-orange-50 border-orange-500' : 'bg-white border-gray-200 hover:border-orange-200'}`}
                     >
                       <span className={`font-bold text-sm ${activity === lvl.value ? 'text-orange-900' : 'text-gray-700'}`}>{lvl.label}</span>
                       <span className={`text-xs ${activity === lvl.value ? 'text-orange-600' : 'text-gray-500'}`}>{lvl.desc}</span>
                     </button>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Results Section */}
        {results ? (
          <div className="lg:col-span-7 space-y-6">
            
            {/* TDEE Hero */}
            <div className="bg-gray-900 p-8 rounded-3xl text-white shadow-xl relative overflow-hidden text-center">
              <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
                <Flame className="w-64 h-64 text-orange-500" />
              </div>
              <div className="relative z-10">
                <p className="text-orange-400 font-bold uppercase tracking-widest text-sm mb-2">Your Maintenance Calories (TDEE)</p>
                <div className="text-6xl md:text-7xl font-black mb-2">{results.tdee}</div>
                <p className="text-gray-400 font-medium text-sm">Calories per day to maintain your current weight.</p>
                
                <div className="mt-6 pt-6 border-t border-white/10 max-w-sm mx-auto flex justify-between text-sm">
                   <span className="text-gray-400 uppercase tracking-wider font-bold">Basal Metabolic Rate (BMR)</span>
                   <span className="font-bold text-white">{results.bmr} kcal</span>
                </div>
              </div>
            </div>

            {/* Goal Selector */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-200">
               <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><Target className="w-5 h-5 text-orange-500"/> Select Your Goal</h3>
               
               <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                 <button onClick={() => setGoal('cut')} className={`p-4 rounded-2xl border-2 text-center transition-all ${goal === 'cut' ? 'bg-orange-50 border-orange-500' : 'border-gray-200 hover:border-orange-200'}`}>
                   <TrendingDown className={`w-6 h-6 mx-auto mb-2 ${goal === 'cut' ? 'text-orange-600' : 'text-gray-400'}`} />
                   <p className={`font-bold ${goal === 'cut' ? 'text-orange-900' : 'text-gray-700'}`}>Cut</p>
                   <p className="text-xs text-gray-500 mt-1">-500 cal/day</p>
                 </button>
                 <button onClick={() => setGoal('maintain')} className={`p-4 rounded-2xl border-2 text-center transition-all ${goal === 'maintain' ? 'bg-orange-50 border-orange-500' : 'border-gray-200 hover:border-orange-200'}`}>
                   <Scale className={`w-6 h-6 mx-auto mb-2 ${goal === 'maintain' ? 'text-orange-600' : 'text-gray-400'}`} />
                   <p className={`font-bold ${goal === 'maintain' ? 'text-orange-900' : 'text-gray-700'}`}>Maintain</p>
                   <p className="text-xs text-gray-500 mt-1">Same as TDEE</p>
                 </button>
                 <button onClick={() => setGoal('bulk')} className={`p-4 rounded-2xl border-2 text-center transition-all ${goal === 'bulk' ? 'bg-orange-50 border-orange-500' : 'border-gray-200 hover:border-orange-200'}`}>
                   <TrendingUp className={`w-6 h-6 mx-auto mb-2 ${goal === 'bulk' ? 'text-orange-600' : 'text-gray-400'}`} />
                   <p className={`font-bold ${goal === 'bulk' ? 'text-orange-900' : 'text-gray-700'}`}>Bulk</p>
                   <p className="text-xs text-gray-500 mt-1">+500 cal/day</p>
                 </button>
               </div>
            </div>

            {/* Recommended Target */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-200 flex flex-col md:flex-row items-center gap-8">
               
               <div className="w-full md:w-1/2 text-center md:text-left">
                  <p className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">Daily Target</p>
                  <p className="text-5xl font-black text-gray-900 mb-2">{results.targetCalories} <span className="text-xl text-gray-400">kcal</span></p>
                  <p className="text-sm text-gray-600">
                    {goal === 'cut' && 'Eat this amount to lose roughly 1 lb per week.'}
                    {goal === 'maintain' && 'Eat this amount to keep your weight exactly the same.'}
                    {goal === 'bulk' && 'Eat this amount to gain roughly 1 lb per week (focus on strength training to build muscle!).'}
                  </p>
               </div>

               <div className="w-full md:w-1/2 flex items-center justify-center">
                  <div className="w-full max-w-[200px] h-[200px] relative">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={results.macros} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={5} dataKey="value">
                          {results.macros.map((entry: any, index: number) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                       <span className="text-xs font-bold text-gray-400 uppercase">Macros</span>
                    </div>
                  </div>
               </div>
            </div>
            
            {/* Macro Breakdown */}
            <div className="grid grid-cols-3 gap-4">
               {results.macros.map((m: any) => (
                  <div key={m.name} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-200 text-center">
                     <div className="w-3 h-3 rounded-full mx-auto mb-2" style={{ backgroundColor: m.color }}></div>
                     <p className="text-xs font-bold text-gray-500 uppercase">{m.name}</p>
                     <p className="text-2xl font-black text-gray-900">{m.value}g</p>
                  </div>
               ))}
            </div>

          </div>
        ) : (
          <div className="lg:col-span-7 flex flex-col items-center justify-center text-gray-400 p-8 text-center border-2 border-dashed border-gray-200 rounded-3xl min-h-[400px]">
             <Activity className="w-16 h-16 mb-4 opacity-50" />
             <p className="font-medium text-lg">Enter your stats to discover your total daily energy expenditure</p>
          </div>
        )}

      </div>

    </div>
  );
}
