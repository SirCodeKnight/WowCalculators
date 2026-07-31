import React, { useState, useEffect } from 'react';
import { Scale, Activity, Info, Ruler } from 'lucide-react';

export default function IdealWeightCalculator() {
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [unitSystem, setUnitSystem] = useState<'us' | 'metric'>('us');
  
  // Height State
  const [ft, setFt] = useState<string>('5');
  const [inVal, setInVal] = useState<string>('10');
  const [cm, setCm] = useState<string>('178');

  const [results, setResults] = useState<any>(null);

  useEffect(() => {
    calculateIBW();
  }, [gender, unitSystem, ft, inVal, cm]);

  const calculateIBW = () => {
    let heightInInches = 0;

    if (unitSystem === 'us') {
      const feet = parseFloat(ft) || 0;
      const inches = parseFloat(inVal) || 0;
      heightInInches = (feet * 12) + inches;
    } else {
      const cent = parseFloat(cm) || 0;
      heightInInches = cent / 2.54;
    }

    if (heightInInches < 60) {
      // Formulas are generally only accurate for heights over 5 feet (60 inches)
      // If under 5ft, we calculate based on BMI alone
      const heightInMeters = heightInInches * 0.0254;
      const minKg = 18.5 * (heightInMeters * heightInMeters);
      const maxKg = 24.9 * (heightInMeters * heightInMeters);
      
      setResults({
        isUnder5ft: true,
        healthyRange: {
          min: unitSystem === 'us' ? minKg * 2.20462 : minKg,
          max: unitSystem === 'us' ? maxKg * 2.20462 : maxKg
        }
      });
      return;
    }

    const over5ft = heightInInches - 60;

    // Devine Formula (1974)
    const devineBase = gender === 'male' ? 50.0 : 45.5;
    const devine = devineBase + (2.3 * over5ft);

    // Robinson Formula (1983)
    const robinsonBase = gender === 'male' ? 52.0 : 49.0;
    const robinsonMult = gender === 'male' ? 1.9 : 1.7;
    const robinson = robinsonBase + (robinsonMult * over5ft);

    // Miller Formula (1983)
    const millerBase = gender === 'male' ? 56.2 : 53.1;
    const millerMult = gender === 'male' ? 1.41 : 1.36;
    const miller = millerBase + (millerMult * over5ft);

    // Hamwi Formula (1964)
    const hamwiBase = gender === 'male' ? 48.0 : 45.5;
    const hamwiMult = gender === 'male' ? 2.7 : 2.2;
    const hamwi = hamwiBase + (hamwiMult * over5ft);

    const averageKg = (devine + robinson + miller + hamwi) / 4;

    // Healthy BMI Range (18.5 - 24.9)
    const heightInMeters = heightInInches * 0.0254;
    const minKg = 18.5 * (heightInMeters * heightInMeters);
    const maxKg = 24.9 * (heightInMeters * heightInMeters);

    const formatWeight = (kg: number) => {
      if (unitSystem === 'metric') return kg.toFixed(1);
      return (kg * 2.20462).toFixed(1);
    };

    setResults({
      isUnder5ft: false,
      average: formatWeight(averageKg),
      devine: formatWeight(devine),
      robinson: formatWeight(robinson),
      miller: formatWeight(miller),
      hamwi: formatWeight(hamwi),
      healthyRange: {
        min: formatWeight(minKg),
        max: formatWeight(maxKg)
      },
      unit: unitSystem === 'us' ? 'lbs' : 'kg'
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200">
        
        <div className="flex bg-gray-100 p-1 rounded-xl mb-8">
          <button 
            className={`flex-1 py-3 rounded-lg text-sm font-bold transition-colors ${unitSystem === 'us' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
            onClick={() => setUnitSystem('us')}
          >
            US Units (lbs/ft)
          </button>
          <button 
            className={`flex-1 py-3 rounded-lg text-sm font-bold transition-colors ${unitSystem === 'metric' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
            onClick={() => setUnitSystem('metric')}
          >
            Metric (kg/cm)
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-10">
          
          <div>
            <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-3">Gender</label>
            <div className="flex gap-4">
              <button
                className={`flex-1 py-4 rounded-xl border-2 font-bold transition-colors ${gender === 'male' ? 'bg-blue-50 border-blue-500 text-blue-700' : 'bg-white border-gray-200 text-gray-500 hover:border-gray-300'}`}
                onClick={() => setGender('male')}
              >
                Male
              </button>
              <button
                className={`flex-1 py-4 rounded-xl border-2 font-bold transition-colors ${gender === 'female' ? 'bg-pink-50 border-pink-500 text-pink-700' : 'bg-white border-gray-200 text-gray-500 hover:border-gray-300'}`}
                onClick={() => setGender('female')}
              >
                Female
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Ruler className="w-4 h-4 text-emerald-500" /> Height
            </label>
            {unitSystem === 'us' ? (
              <div className="flex gap-4">
                <div className="flex-1 relative">
                  <input type="number" min="0" max="8" className="block w-full pl-4 pr-12 py-4 border-2 border-gray-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 font-extrabold text-xl text-center bg-gray-50" value={ft} onChange={(e) => setFt(e.target.value)} />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">ft</span>
                </div>
                <div className="flex-1 relative">
                  <input type="number" min="0" max="11" className="block w-full pl-4 pr-12 py-4 border-2 border-gray-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 font-extrabold text-xl text-center bg-gray-50" value={inVal} onChange={(e) => setInVal(e.target.value)} />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">in</span>
                </div>
              </div>
            ) : (
              <div className="relative">
                <input type="number" min="50" max="300" className="block w-full pl-4 pr-16 py-4 border-2 border-gray-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 font-extrabold text-xl text-center bg-gray-50" value={cm} onChange={(e) => setCm(e.target.value)} />
                <span className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 font-medium">cm</span>
              </div>
            )}
          </div>

        </div>

        {results && (
          <div className="animate-in fade-in zoom-in-95 duration-300 space-y-6">
            
            {results.isUnder5ft ? (
              <div className="bg-emerald-50 p-6 md:p-8 rounded-3xl border border-emerald-100 text-center">
                 <p className="text-emerald-800 font-bold uppercase tracking-wider text-sm mb-4">Healthy BMI Range</p>
                 <div className="text-4xl md:text-5xl font-extrabold text-emerald-900 tracking-tight">
                    {results.healthyRange.min} - {results.healthyRange.max} <span className="text-2xl text-emerald-700">kg</span>
                 </div>
                 <p className="text-sm text-emerald-600 mt-4 max-w-lg mx-auto">Standard ideal weight formulas are designed for heights over 5 feet. For your height, maintaining a weight within this healthy BMI range is recommended.</p>
              </div>
            ) : (
              <>
                <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-8 md:p-10 rounded-3xl text-center text-white shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
                    <Scale className="w-64 h-64" />
                  </div>
                  
                  <div className="relative z-10">
                    <p className="text-emerald-100 font-bold uppercase tracking-wider text-sm mb-4 flex items-center justify-center gap-2">
                      <Activity className="w-4 h-4" /> Target Ideal Weight
                    </p>
                    <div className="text-6xl md:text-7xl font-extrabold tracking-tight mb-6">
                      {results.average} <span className="text-3xl text-emerald-200">{results.unit}</span>
                    </div>
                    
                    <div className="inline-block bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20">
                      <span className="text-emerald-50 font-medium mr-2">Healthy BMI Range:</span>
                      <span className="font-bold text-white">{results.healthyRange.min} - {results.healthyRange.max} {results.unit}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                  <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Info className="w-4 h-4" /> Formula Breakdown
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm text-center">
                      <p className="text-xs font-bold text-gray-400 mb-1">Devine (1974)</p>
                      <p className="font-extrabold text-lg text-gray-800">{results.devine}</p>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm text-center">
                      <p className="text-xs font-bold text-gray-400 mb-1">Robinson (1983)</p>
                      <p className="font-extrabold text-lg text-gray-800">{results.robinson}</p>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm text-center">
                      <p className="text-xs font-bold text-gray-400 mb-1">Miller (1983)</p>
                      <p className="font-extrabold text-lg text-gray-800">{results.miller}</p>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm text-center">
                      <p className="text-xs font-bold text-gray-400 mb-1">Hamwi (1964)</p>
                      <p className="font-extrabold text-lg text-gray-800">{results.hamwi}</p>
                    </div>
                  </div>
                </div>
              </>
            )}

          </div>
        )}

      </div>
    </div>
  );
}
