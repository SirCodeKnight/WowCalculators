import React, { useState } from 'react';
import { Activity, Ruler } from 'lucide-react';

export default function BodyFatCalculator() {
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [unit, setUnit] = useState<'us' | 'metric'>('us');

  // Metric (cm, kg) | US (inches, lbs)
  const [age, setAge] = useState<string>('30');
  const [weight, setWeight] = useState<string>('180');
  const [height, setHeight] = useState<string>('70');
  const [neck, setNeck] = useState<string>('15');
  const [waist, setWaist] = useState<string>('34');
  const [hip, setHip] = useState<string>('40'); // only for female

  const [result, setResult] = useState<number | null>(null);
  const [category, setCategory] = useState<{name: string, color: string, pct: number}>({name: '', color: '', pct: 0});

  const getCategory = (bf: number, g: 'male'|'female') => {
    if (g === 'male') {
      if (bf < 6) return { name: 'Essential Fat', color: 'bg-blue-400', pct: 5 };
      if (bf < 14) return { name: 'Athletes', color: 'bg-green-500', pct: 25 };
      if (bf < 18) return { name: 'Fitness', color: 'bg-green-400', pct: 50 };
      if (bf < 25) return { name: 'Average', color: 'bg-yellow-400', pct: 75 };
      return { name: 'Obese', color: 'bg-red-500', pct: 95 };
    } else {
      if (bf < 14) return { name: 'Essential Fat', color: 'bg-blue-400', pct: 5 };
      if (bf < 21) return { name: 'Athletes', color: 'bg-green-500', pct: 25 };
      if (bf < 25) return { name: 'Fitness', color: 'bg-green-400', pct: 50 };
      if (bf < 32) return { name: 'Average', color: 'bg-yellow-400', pct: 75 };
      return { name: 'Obese', color: 'bg-red-500', pct: 95 };
    }
  };

  const calculate = () => {
    // US Navy Method requires cm for the formula to work properly (or precise conversions in log10)
    // We will convert US inches to cm for the calculation logic
    const h = unit === 'us' ? parseFloat(height) * 2.54 : parseFloat(height);
    const n = unit === 'us' ? parseFloat(neck) * 2.54 : parseFloat(neck);
    const w = unit === 'us' ? parseFloat(waist) * 2.54 : parseFloat(waist);
    const hi = unit === 'us' ? parseFloat(hip) * 2.54 : parseFloat(hip);

    if (!h || !n || !w || (gender === 'female' && !hi)) {
      setResult(null);
      return;
    }

    let bf = 0;
    
    if (gender === 'male') {
      // US Navy formula for men: 495 / (1.0324 - 0.19077 * log10(waist - neck) + 0.15456 * log10(height)) - 450
      bf = 495 / (1.0324 - 0.19077 * Math.log10(w - n) + 0.15456 * Math.log10(h)) - 450;
    } else {
      // US Navy formula for women: 495 / (1.29579 - 0.35004 * log10(waist + hip - neck) + 0.22100 * log10(height)) - 450
      bf = 495 / (1.29579 - 0.35004 * Math.log10(w + hi - n) + 0.22100 * Math.log10(h)) - 450;
    }

    if (bf < 1) bf = 1; // Cap at 1% for safety
    if (bf > 80) bf = 80;

    setResult(parseFloat(bf.toFixed(1)));
    setCategory(getCategory(bf, gender));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200">
        
        {/* Toggle Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8 border-b border-gray-100 pb-8">
          <div className="flex items-center bg-gray-100 p-1 rounded-xl">
            <button 
              className={`px-6 py-2 rounded-lg text-sm font-bold transition-colors ${gender === 'male' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
              onClick={() => setGender('male')}
            >Male</button>
            <button 
              className={`px-6 py-2 rounded-lg text-sm font-bold transition-colors ${gender === 'female' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
              onClick={() => setGender('female')}
            >Female</button>
          </div>
          
          <div className="flex items-center bg-gray-100 p-1 rounded-xl">
            <button 
              className={`px-6 py-2 rounded-lg text-sm font-bold transition-colors ${unit === 'us' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
              onClick={() => setUnit('us')}
            >US Units</button>
            <button 
              className={`px-6 py-2 rounded-lg text-sm font-bold transition-colors ${unit === 'metric' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
              onClick={() => setUnit('metric')}
            >Metric</button>
          </div>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="space-y-5">
            <h3 className="font-bold text-gray-900 flex items-center gap-2">
              <Activity className="w-5 h-5 text-indigo-500" /> Basic Info
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
                <input type="number" className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-black focus:border-black" value={age} onChange={(e) => setAge(e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Weight ({unit === 'us' ? 'lbs' : 'kg'})</label>
                <input type="number" className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-black focus:border-black" value={weight} onChange={(e) => setWeight(e.target.value)} />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Height ({unit === 'us' ? 'inches' : 'cm'})</label>
              <input type="number" className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-black focus:border-black" value={height} onChange={(e) => setHeight(e.target.value)} />
            </div>
          </div>

          <div className="space-y-5">
            <h3 className="font-bold text-gray-900 flex items-center gap-2">
              <Ruler className="w-5 h-5 text-indigo-500" /> Measurements
            </h3>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Neck ({unit === 'us' ? 'inches' : 'cm'})</label>
              <input type="number" className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-black focus:border-black" value={neck} onChange={(e) => setNeck(e.target.value)} />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Waist ({unit === 'us' ? 'inches' : 'cm'})</label>
              <input type="number" className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-black focus:border-black" value={waist} onChange={(e) => setWaist(e.target.value)} />
            </div>

            {gender === 'female' && (
              <div className="animate-in fade-in slide-in-from-top-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Hip ({unit === 'us' ? 'inches' : 'cm'})</label>
                <input type="number" className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-black focus:border-black" value={hip} onChange={(e) => setHip(e.target.value)} />
              </div>
            )}
          </div>

        </div>

        <div className="mt-8 pt-8 border-t border-gray-100 flex justify-center">
          <button 
            onClick={calculate}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg px-10 py-4 rounded-xl shadow-md transition-transform active:scale-95"
          >
            Calculate Body Fat
          </button>
        </div>

      </div>

      {result !== null && (
        <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-200 animate-in fade-in slide-in-from-bottom-4">
          <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">Your Body Fat Results</h2>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-12">
            
            <div className="text-center">
              <div className="text-6xl font-extrabold text-indigo-900 mb-2 tracking-tight">
                {result}%
              </div>
              <div className={`inline-block px-4 py-1 rounded-full text-white font-bold text-sm uppercase tracking-wider ${category.color}`}>
                {category.name}
              </div>
            </div>

            {/* Visual Gauge */}
            <div className="flex-1 w-full max-w-md relative pt-6">
              <div className="h-4 w-full bg-gray-200 rounded-full flex overflow-hidden">
                <div className="h-full bg-blue-400" style={{width: gender === 'male' ? '15%' : '20%'}}></div>
                <div className="h-full bg-green-500" style={{width: gender === 'male' ? '20%' : '10%'}}></div>
                <div className="h-full bg-green-400" style={{width: gender === 'male' ? '10%' : '5%'}}></div>
                <div className="h-full bg-yellow-400" style={{width: gender === 'male' ? '18%' : '10%'}}></div>
                <div className="h-full bg-red-500 flex-1"></div>
              </div>
              
              {/* Marker */}
              <div 
                className="absolute top-2 -ml-3 w-6 h-8 flex flex-col items-center transition-all duration-1000 ease-out"
                style={{ left: `${Math.min(Math.max(category.pct, 5), 95)}%` }}
              >
                <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-l-transparent border-r-transparent border-t-gray-900 mb-1"></div>
                <div className="w-1 h-5 bg-gray-900 rounded-full"></div>
              </div>

              <div className="flex justify-between mt-2 text-[10px] text-gray-500 font-bold uppercase tracking-wider">
                <span>Lean</span>
                <span>Average</span>
                <span>Obese</span>
              </div>
            </div>

          </div>

          <div className="mt-8 bg-gray-50 p-6 rounded-2xl text-sm text-gray-600 border border-gray-200 leading-relaxed">
            <p><strong>Note:</strong> This calculator uses the U.S. Navy Body Fat formula. While highly regarded for general estimates without clinical equipment, variations in fat distribution can affect accuracy. For the most precise measurements, consult a professional for a DEXA scan or hydrostatic weighing.</p>
          </div>
        </div>
      )}
    </div>
  );
}
