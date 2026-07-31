import React, { useState, useEffect } from 'react';
import { PieChart as PieChartIcon, Target, Utensils, Activity } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

type Goal = 'lose' | 'maintain' | 'gain';
type DietType = 'balanced' | 'lowcarb' | 'keto' | 'highprotein';

const ACTIVITY_MULTIPLIERS = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  extreme: 1.9
};

const DIET_RATIOS = {
  balanced: { p: 0.30, c: 0.40, f: 0.30 },
  lowcarb: { p: 0.40, c: 0.20, f: 0.40 },
  keto: { p: 0.20, c: 0.05, f: 0.75 },
  highprotein: { p: 0.40, c: 0.40, f: 0.20 }
};

const COLORS = ['#ef4444', '#3b82f6', '#eab308']; // Protein, Carbs, Fats

export default function MacrosCalculator() {
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [age, setAge] = useState<string>('30');
  
  // Height & Weight
  const [ft, setFt] = useState<string>('5');
  const [inVal, setInVal] = useState<string>('10');
  const [lbs, setLbs] = useState<string>('170');
  
  const [activity, setActivity] = useState<keyof typeof ACTIVITY_MULTIPLIERS>('moderate');
  const [goal, setGoal] = useState<Goal>('maintain');
  const [diet, setDiet] = useState<DietType>('balanced');

  const [results, setResults] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [gender, age, ft, inVal, lbs, activity, goal, diet]);

  const calculate = () => {
    const a = parseFloat(age);
    const weight = parseFloat(lbs);
    const feet = parseFloat(ft) || 0;
    const inches = parseFloat(inVal) || 0;

    if (isNaN(a) || isNaN(weight) || (feet === 0 && inches === 0)) {
      setResults(null);
      return;
    }

    // Convert to metric for Mifflin-St Jeor
    const weightKg = weight * 0.453592;
    const heightCm = ((feet * 12) + inches) * 2.54;

    // Mifflin-St Jeor BMR
    let bmr = (10 * weightKg) + (6.25 * heightCm) - (5 * a);
    if (gender === 'male') {
      bmr += 5;
    } else {
      bmr -= 161;
    }

    // TDEE
    const tdee = bmr * ACTIVITY_MULTIPLIERS[activity];

    // Goal adjustment
    let targetCalories = tdee;
    if (goal === 'lose') targetCalories -= 500;
    if (goal === 'gain') targetCalories += 500;

    // Minimum calorie safety
    if (gender === 'male' && targetCalories < 1500) targetCalories = 1500;
    if (gender === 'female' && targetCalories < 1200) targetCalories = 1200;

    // Macros
    const ratios = DIET_RATIOS[diet];
    
    const proteinCals = targetCalories * ratios.p;
    const carbCals = targetCalories * ratios.c;
    const fatCals = targetCalories * ratios.f;

    // Grams (Protein = 4 cal/g, Carbs = 4 cal/g, Fat = 9 cal/g)
    const proteinGrams = Math.round(proteinCals / 4);
    const carbGrams = Math.round(carbCals / 4);
    const fatGrams = Math.round(fatCals / 9);

    const chartData = [
      { name: 'Protein', value: proteinCals, grams: proteinGrams, percent: ratios.p * 100 },
      { name: 'Carbs', value: carbCals, grams: carbGrams, percent: ratios.c * 100 },
      { name: 'Fats', value: fatCals, grams: fatGrams, percent: ratios.f * 100 }
    ];

    setResults({
      calories: Math.round(targetCalories),
      tdee: Math.round(tdee),
      chartData,
      grams: {
        p: proteinGrams,
        c: carbGrams,
        f: fatGrams
      }
    });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Controls */}
        <div className="lg:col-span-5 bg-white p-6 rounded-3xl shadow-sm border border-gray-200 space-y-6">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-6 border-b pb-4">
            <Utensils className="w-6 h-6 text-orange-500" /> Your Details
          </h2>

          <div className="space-y-4">
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                <div className="flex bg-gray-100 p-1 rounded-lg">
                  <button className={`flex-1 py-2 text-sm font-bold rounded-md ${gender === 'male' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500'}`} onClick={() => setGender('male')}>Male</button>
                  <button className={`flex-1 py-2 text-sm font-bold rounded-md ${gender === 'female' ? 'bg-white shadow-sm text-pink-600' : 'text-gray-500'}`} onClick={() => setGender('female')}>Female</button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
                <input type="number" className="block w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-orange-500 focus:border-orange-500 font-bold" value={age} onChange={(e) => setAge(e.target.value)} />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Feet</label>
                <input type="number" className="block w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-orange-500 focus:border-orange-500 font-bold" value={ft} onChange={(e) => setFt(e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Inches</label>
                <input type="number" className="block w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-orange-500 focus:border-orange-500 font-bold" value={inVal} onChange={(e) => setInVal(e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Weight (lbs)</label>
                <input type="number" className="block w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-orange-500 focus:border-orange-500 font-bold" value={lbs} onChange={(e) => setLbs(e.target.value)} />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Activity Level</label>
              <select className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-orange-500 focus:border-orange-500 bg-white" value={activity} onChange={(e) => setActivity(e.target.value as any)}>
                <option value="sedentary">Sedentary (Office job, little exercise)</option>
                <option value="light">Lightly Active (1-3 days/wk)</option>
                <option value="moderate">Moderately Active (3-5 days/wk)</option>
                <option value="active">Very Active (6-7 days/wk)</option>
                <option value="extreme">Extra Active (Physical job or 2x training)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 mt-6">Your Goal</label>
              <div className="grid grid-cols-3 gap-2">
                <button className={`py-3 rounded-xl border-2 font-bold text-sm transition-colors ${goal === 'lose' ? 'bg-orange-50 border-orange-500 text-orange-700' : 'bg-white border-gray-200 text-gray-500'}`} onClick={() => setGoal('lose')}>Lose Fat</button>
                <button className={`py-3 rounded-xl border-2 font-bold text-sm transition-colors ${goal === 'maintain' ? 'bg-orange-50 border-orange-500 text-orange-700' : 'bg-white border-gray-200 text-gray-500'}`} onClick={() => setGoal('maintain')}>Maintain</button>
                <button className={`py-3 rounded-xl border-2 font-bold text-sm transition-colors ${goal === 'gain' ? 'bg-orange-50 border-orange-500 text-orange-700' : 'bg-white border-gray-200 text-gray-500'}`} onClick={() => setGoal('gain')}>Build Muscle</button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Diet Type (Macro Split)</label>
              <div className="grid grid-cols-2 gap-2">
                <button className={`py-3 px-2 rounded-xl border-2 font-bold text-xs transition-colors ${diet === 'balanced' ? 'bg-blue-50 border-blue-500 text-blue-700' : 'bg-white border-gray-200 text-gray-500'}`} onClick={() => setDiet('balanced')}>Balanced (30p/40c/30f)</button>
                <button className={`py-3 px-2 rounded-xl border-2 font-bold text-xs transition-colors ${diet === 'lowcarb' ? 'bg-blue-50 border-blue-500 text-blue-700' : 'bg-white border-gray-200 text-gray-500'}`} onClick={() => setDiet('lowcarb')}>Low Carb (40p/20c/40f)</button>
                <button className={`py-3 px-2 rounded-xl border-2 font-bold text-xs transition-colors ${diet === 'keto' ? 'bg-blue-50 border-blue-500 text-blue-700' : 'bg-white border-gray-200 text-gray-500'}`} onClick={() => setDiet('keto')}>Keto (20p/5c/75f)</button>
                <button className={`py-3 px-2 rounded-xl border-2 font-bold text-xs transition-colors ${diet === 'highprotein' ? 'bg-blue-50 border-blue-500 text-blue-700' : 'bg-white border-gray-200 text-gray-500'}`} onClick={() => setDiet('highprotein')}>High Protein (40p/40c/20f)</button>
              </div>
            </div>

          </div>
        </div>

        {/* Results */}
        {results && (
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            <div className="bg-gray-900 text-white p-6 md:p-8 rounded-3xl shadow-xl flex flex-col relative overflow-hidden">
              <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
                <Target className="w-64 h-64" />
              </div>
              
              <div className="relative z-10 w-full text-center">
                <p className="text-gray-400 font-bold uppercase tracking-wider text-sm mb-2">Daily Target Calories</p>
                <div className="text-6xl md:text-8xl font-extrabold tracking-tight text-orange-400 mb-2">
                  {results.calories.toLocaleString()}
                </div>
                <p className="text-gray-400 text-sm">Your Maintenance (TDEE) is {results.tdee.toLocaleString()} cal/day</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
              
              <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm flex flex-col items-center justify-center">
                <h3 className="font-bold text-gray-900 mb-2 text-center">Macro Split</h3>
                <div className="h-[200px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={results.chartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {results.chartData.map((entry: any, index: number) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip 
                        formatter={(value: any, name: any, props: any) => [`${props.payload.percent}%`, name]}
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm flex flex-col justify-center gap-4">
                <h3 className="font-bold text-gray-900 mb-2 text-center">Daily Grams</h3>
                
                <div className="bg-red-50 p-4 rounded-xl border border-red-100 flex justify-between items-center">
                  <div>
                    <p className="text-red-800 font-bold">Protein</p>
                    <p className="text-xs text-red-600">{results.chartData[0].percent}% of calories</p>
                  </div>
                  <div className="text-2xl font-black text-red-900">{results.grams.p}g</div>
                </div>

                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex justify-between items-center">
                  <div>
                    <p className="text-blue-800 font-bold">Carbohydrates</p>
                    <p className="text-xs text-blue-600">{results.chartData[1].percent}% of calories</p>
                  </div>
                  <div className="text-2xl font-black text-blue-900">{results.grams.c}g</div>
                </div>

                <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-100 flex justify-between items-center">
                  <div>
                    <p className="text-yellow-800 font-bold">Fats</p>
                    <p className="text-xs text-yellow-600">{results.chartData[2].percent}% of calories</p>
                  </div>
                  <div className="text-2xl font-black text-yellow-900">{results.grams.f}g</div>
                </div>

              </div>

            </div>

          </div>
        )}
      </div>

    </div>
  );
}
