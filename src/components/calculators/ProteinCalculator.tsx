import React, { useState, useEffect } from 'react';
import { Dumbbell, Scale, Activity } from 'lucide-react';

// Protein recommendations per kg body weight per day
const ACTIVITY_LEVELS = [
  { id: 'sedentary', label: 'Sedentary', desc: 'Little to no exercise', low: 0.8, high: 1.0 },
  { id: 'light', label: 'Lightly Active', desc: '1–3 days/week', low: 1.0, high: 1.2 },
  { id: 'moderate', label: 'Moderately Active', desc: '3–5 days/week', low: 1.2, high: 1.6 },
  { id: 'active', label: 'Very Active', desc: '6–7 days/week', low: 1.6, high: 2.0 },
  { id: 'athlete', label: 'Athlete / Heavy Training', desc: 'Twice daily or intense', low: 1.8, high: 2.2 },
];

const GOALS = [
  { id: 'maintain', label: 'Maintain Muscle', multiplier: 1.0 },
  { id: 'build', label: 'Build Muscle', multiplier: 1.1 },
  { id: 'lose', label: 'Lose Fat (Preserve Muscle)', multiplier: 1.15 },
];

const HIGH_PROTEIN_FOODS = [
  { name: 'Chicken Breast', per100g: 31, emoji: '🍗' },
  { name: 'Canned Tuna', per100g: 30, emoji: '🐟' },
  { name: 'Greek Yogurt', per100g: 10, emoji: '🥛' },
  { name: 'Eggs', per100g: 13, emoji: '🥚' },
  { name: 'Lentils', per100g: 9, emoji: '🌱' },
  { name: 'Cottage Cheese', per100g: 11, emoji: '🧀' },
];

export default function ProteinCalculator() {
  const [weight, setWeight] = useState<string>('75');
  const [unit, setUnit] = useState<'kg' | 'lbs'>('kg');
  const [activity, setActivity] = useState<string>('moderate');
  const [goal, setGoal] = useState<string>('build');
  const [results, setResults] = useState<any>(null);

  React.useEffect(() => {
    calculate();
  }, [weight, unit, activity, goal]);

  const calculate = () => {
    let wKg = parseFloat(weight) || 0;
    if (unit === 'lbs') wKg = wKg / 2.2046;
    if (wKg <= 0) { setResults(null); return; }

    const act = ACTIVITY_LEVELS.find(a => a.id === activity)!;
    const gol = GOALS.find(g => g.id === goal)!;

    const minProtein = Math.round(wKg * act.low * gol.multiplier);
    const maxProtein = Math.round(wKg * act.high * gol.multiplier);
    const targetProtein = Math.round((minProtein + maxProtein) / 2);

    // Calories from protein
    const proteinCalories = targetProtein * 4;

    setResults({ minProtein, maxProtein, targetProtein, proteinCalories, wKg: Math.round(wKg) });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Inputs */}
        <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200 space-y-6">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2 border-b pb-4">
            <Dumbbell className="w-6 h-6 text-indigo-500" /> Protein Calculator
          </h2>

          <div>
            <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Body Weight</label>
            <div className="flex gap-2">
              <input
                type="number" min="1"
                className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 font-bold text-gray-900 bg-gray-50"
                value={weight} onChange={(e) => setWeight(e.target.value)}
              />
              <div className="flex bg-gray-100 p-1 rounded-xl">
                {(['kg', 'lbs'] as const).map(u => (
                  <button key={u} onClick={() => setUnit(u)}
                    className={`px-3 py-2 rounded-lg text-sm font-bold transition-all ${unit === u ? 'bg-white shadow text-indigo-600' : 'text-gray-500'}`}>
                    {u}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-3">Activity Level</label>
            <div className="space-y-2">
              {ACTIVITY_LEVELS.map(act => (
                <button key={act.id} onClick={() => setActivity(act.id)}
                  className={`w-full text-left p-3 rounded-xl border-2 transition-all ${activity === act.id ? 'border-indigo-400 bg-indigo-50' : 'border-gray-100 bg-gray-50 hover:border-gray-200'}`}>
                  <div className="font-bold text-gray-900 text-sm">{act.label}</div>
                  <div className="text-xs text-gray-500">{act.desc}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-3">Your Goal</label>
            <div className="grid grid-cols-1 gap-2">
              {GOALS.map(g => (
                <button key={g.id} onClick={() => setGoal(g.id)}
                  className={`py-3 px-4 rounded-xl border-2 font-bold text-sm transition-all ${goal === g.id ? 'border-indigo-400 bg-indigo-50 text-indigo-700' : 'border-gray-100 text-gray-600 hover:border-gray-200'}`}>
                  {g.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-6">
          {results && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500 space-y-6">

              <div className="bg-indigo-900 p-8 md:p-10 rounded-3xl text-white shadow-xl text-center">
                <p className="text-indigo-300 font-bold uppercase tracking-widest text-sm mb-2">Daily Protein Target</p>
                <div className="text-7xl md:text-8xl font-black text-white tracking-tighter mb-2">{results.targetProtein}g</div>
                <p className="text-indigo-200 font-medium">
                  Range: {results.minProtein}g – {results.maxProtein}g per day
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-gray-200 text-center shadow-sm">
                  <Scale className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Per kg bodyweight</p>
                  <p className="text-2xl font-black text-gray-900">{(results.targetProtein / results.wKg).toFixed(1)}g</p>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-gray-200 text-center shadow-sm">
                  <Activity className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Calories from protein</p>
                  <p className="text-2xl font-black text-gray-900">{results.proteinCalories} kcal</p>
                </div>
              </div>

              {/* Food Sources */}
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-200">
                <h3 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wider">Servings needed to hit goal</h3>
                <div className="space-y-3">
                  {HIGH_PROTEIN_FOODS.map(food => {
                    const servings = Math.ceil(results.targetProtein / food.per100g);
                    const grams = servings * 100;
                    return (
                      <div key={food.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{food.emoji}</span>
                          <span className="font-medium text-gray-700 text-sm">{food.name}</span>
                          <span className="text-xs text-gray-400">({food.per100g}g protein/100g)</span>
                        </div>
                        <span className="font-bold text-gray-900 text-sm">{grams}g</span>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          )}
        </div>
      </div>

    </div>
  );
}
