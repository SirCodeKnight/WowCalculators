import React, { useState, useMemo, useEffect } from 'react';
import { Activity, ArrowRight } from 'lucide-react';

export default function BmiCalculator() {
  const [unitSystem, setUnitSystem] = useState<'imperial' | 'metric'>('imperial');
  
  // Imperial state
  const [feet, setFeet] = useState<number>(5);
  const [inches, setInches] = useState<number>(9);
  const [lbs, setLbs] = useState<number>(160);

  // Metric state
  const [cm, setCm] = useState<number>(175);
  const [kg, setKg] = useState<number>(72.5);

  const results = useMemo(() => {
    let bmi = 0;
    let heightInMeters = 0;
    
    if (unitSystem === 'imperial') {
      const totalInches = (feet * 12) + inches;
      if (totalInches > 0) {
        bmi = 703 * (lbs / (totalInches * totalInches));
        heightInMeters = totalInches * 0.0254;
      }
    } else {
      if (cm > 0) {
        heightInMeters = cm / 100;
        bmi = kg / (heightInMeters * heightInMeters);
      }
    }

    // Determine Category
    let category = '';
    let color = '';
    let position = 0; // 0 to 100 for the visual gauge

    if (bmi < 18.5) {
      category = 'Underweight';
      color = 'text-blue-500';
      position = (bmi / 18.5) * 25; // First 25% of bar
    } else if (bmi >= 18.5 && bmi < 25) {
      category = 'Normal Weight';
      color = 'text-green-500';
      position = 25 + (((bmi - 18.5) / 6.5) * 25); // 25% to 50%
    } else if (bmi >= 25 && bmi < 30) {
      category = 'Overweight';
      color = 'text-yellow-500';
      position = 50 + (((bmi - 25) / 5) * 25); // 50% to 75%
    } else {
      category = 'Obese';
      color = 'text-red-500';
      position = 75 + (Math.min((bmi - 30) / 10, 1) * 25); // 75% to 100%
    }

    // Calculate Healthy Weight Range (BMI 18.5 - 24.9)
    const minHealthyKg = 18.5 * (heightInMeters * heightInMeters);
    const maxHealthyKg = 24.9 * (heightInMeters * heightInMeters);
    
    const minHealthyLbs = minHealthyKg * 2.20462;
    const maxHealthyLbs = maxHealthyKg * 2.20462;

    return {
      bmi: Number.isFinite(bmi) ? bmi.toFixed(1) : '0.0',
      category,
      color,
      position: Math.max(0, Math.min(position, 100)),
      healthyRange: unitSystem === 'imperial' 
        ? `${minHealthyLbs.toFixed(1)} - ${maxHealthyLbs.toFixed(1)} lbs`
        : `${minHealthyKg.toFixed(1)} - ${maxHealthyKg.toFixed(1)} kg`
    };
  }, [unitSystem, feet, inches, lbs, cm, kg]);

  return (
    <div className="max-w-4xl mx-auto bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <Activity className="w-6 h-6 text-blue-600" /> BMI Calculator
        </h2>
        
        <div className="flex bg-gray-100 p-1 rounded-xl">
          <button 
            onClick={() => setUnitSystem('imperial')}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${unitSystem === 'imperial' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
          >
            Imperial (US)
          </button>
          <button 
            onClick={() => setUnitSystem('metric')}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${unitSystem === 'metric' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
          >
            Metric
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Input Section */}
        <div className="space-y-6">
          {unitSystem === 'imperial' ? (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Height</label>
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative">
                    <input type="number" min="1" max="8" className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-black focus:border-black text-lg" value={feet} onChange={(e) => setFeet(Number(e.target.value))} />
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-400">ft</div>
                  </div>
                  <div className="relative">
                    <input type="number" min="0" max="11" className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-black focus:border-black text-lg" value={inches} onChange={(e) => setInches(Number(e.target.value))} />
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-400">in</div>
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Weight</label>
                <div className="relative">
                  <input type="number" min="1" className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-black focus:border-black text-lg" value={lbs} onChange={(e) => setLbs(Number(e.target.value))} />
                  <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-400">lbs</div>
                </div>
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Height</label>
                <div className="relative">
                  <input type="number" min="1" className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-black focus:border-black text-lg" value={cm} onChange={(e) => setCm(Number(e.target.value))} />
                  <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-400">cm</div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Weight</label>
                <div className="relative">
                  <input type="number" min="1" className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-black focus:border-black text-lg" value={kg} onChange={(e) => setKg(Number(e.target.value))} />
                  <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-400">kg</div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Results Section */}
        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 flex flex-col justify-center">
          <div className="text-center mb-8">
            <p className="text-gray-500 font-medium uppercase tracking-wider text-sm mb-2">Your BMI</p>
            <div className={`text-6xl font-extrabold tracking-tight ${results.color}`}>
              {results.bmi}
            </div>
            <p className={`text-xl font-bold mt-2 ${results.color}`}>{results.category}</p>
          </div>

          {/* Visual Gauge */}
          <div className="relative w-full h-4 bg-gray-200 rounded-full overflow-hidden mb-2 flex">
            <div className="h-full bg-blue-400 w-1/4"></div>
            <div className="h-full bg-green-400 w-1/4 border-l border-white/50"></div>
            <div className="h-full bg-yellow-400 w-1/4 border-l border-white/50"></div>
            <div className="h-full bg-red-400 w-1/4 border-l border-white/50"></div>
            
            {/* Indicator */}
            <div 
              className="absolute top-0 bottom-0 w-1.5 bg-gray-900 rounded-full shadow-md transition-all duration-500 ease-out z-10"
              style={{ left: `calc(${results.position}% - 3px)` }}
            ></div>
          </div>
          
          <div className="flex justify-between text-xs text-gray-400 font-medium px-1 mb-8">
            <span>18.5</span>
            <span>25</span>
            <span>30</span>
          </div>

          <div className="bg-white p-4 rounded-xl border border-gray-200 flex items-start gap-4">
            <div className="bg-green-100 p-2 rounded-lg text-green-700 shrink-0">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Your Healthy Weight Range:</p>
              <p className="font-bold text-gray-900">{results.healthyRange}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
