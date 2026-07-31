import React, { useState, useEffect } from 'react';
import { Timer, Footprints, Map, Activity, Clock } from 'lucide-react';

const PRESET_DISTANCES = [
  { label: '5K', value: 3.10686, unit: 'mi' },
  { label: '10K', value: 6.21371, unit: 'mi' },
  { label: 'Half Marathon', value: 13.1094, unit: 'mi' },
  { label: 'Marathon', value: 26.2188, unit: 'mi' }
];

export default function PaceCalculator() {
  const [solveFor, setSolveFor] = useState<'pace' | 'time' | 'distance'>('pace');
  
  // States
  const [distVal, setDistVal] = useState<string>('5');
  const [distUnit, setDistUnit] = useState<'mi' | 'km' | 'm'>('km');
  
  const [timeH, setTimeH] = useState<string>('0');
  const [timeM, setTimeM] = useState<string>('25');
  const [timeS, setTimeS] = useState<string>('0');
  
  const [paceM, setPaceM] = useState<string>('8');
  const [paceS, setPaceS] = useState<string>('0');
  const [paceUnit, setPaceUnit] = useState<'mi' | 'km'>('mi');

  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [solveFor, distVal, distUnit, timeH, timeM, timeS, paceM, paceS, paceUnit]);

  const calculate = () => {
    // Helper to get total seconds
    const tSecs = (parseInt(timeH) || 0) * 3600 + (parseInt(timeM) || 0) * 60 + (parseInt(timeS) || 0);
    const pSecs = (parseInt(paceM) || 0) * 60 + (parseInt(paceS) || 0);
    
    // Helper to normalize distance to kilometers for internal math
    let dKm = parseFloat(distVal) || 0;
    if (distUnit === 'mi') dKm = dKm * 1.60934;
    if (distUnit === 'm') dKm = dKm / 1000;

    if (solveFor === 'pace') {
      if (dKm <= 0 || tSecs <= 0) { setResult(null); return; }
      
      let paceSecsPerKm = tSecs / dKm;
      let finalPaceSecs = paceUnit === 'mi' ? paceSecsPerKm * 1.60934 : paceSecsPerKm;
      
      setResult({
        type: 'pace',
        value: formatTime(finalPaceSecs, false),
        unit: `per ${paceUnit}`
      });

    } else if (solveFor === 'time') {
      if (dKm <= 0 || pSecs <= 0) { setResult(null); return; }
      
      let paceSecsPerKm = paceUnit === 'mi' ? pSecs / 1.60934 : pSecs;
      let totalSecs = paceSecsPerKm * dKm;
      
      setResult({
        type: 'time',
        value: formatTime(totalSecs, true),
        unit: ''
      });

    } else if (solveFor === 'distance') {
      if (tSecs <= 0 || pSecs <= 0) { setResult(null); return; }
      
      let paceSecsPerKm = paceUnit === 'mi' ? pSecs / 1.60934 : pSecs;
      let calculatedKm = tSecs / paceSecsPerKm;
      
      let finalDist = distUnit === 'mi' ? calculatedKm / 1.60934 : (distUnit === 'm' ? calculatedKm * 1000 : calculatedKm);
      
      setResult({
        type: 'distance',
        value: finalDist.toFixed(2),
        unit: distUnit
      });
    }
  };

  const formatTime = (totalSeconds: number, includeHours: boolean) => {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = Math.floor(totalSeconds % 60);
    
    if (includeHours && h > 0) {
      return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    }
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const handlePreset = (val: number, unit: 'mi'|'km') => {
    setDistVal(val.toString());
    setDistUnit(unit);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200">
        
        {/* Mode Selector */}
        <div className="flex flex-col sm:flex-row bg-gray-100 p-1 rounded-xl mb-8 gap-1">
          <button 
            className={`flex-1 py-3 rounded-lg text-sm font-bold transition-colors flex items-center justify-center gap-2 ${solveFor === 'pace' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
            onClick={() => setSolveFor('pace')}
          >
            <Activity className="w-4 h-4" /> Find Pace
          </button>
          <button 
            className={`flex-1 py-3 rounded-lg text-sm font-bold transition-colors flex items-center justify-center gap-2 ${solveFor === 'time' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
            onClick={() => setSolveFor('time')}
          >
            <Clock className="w-4 h-4" /> Find Time
          </button>
          <button 
            className={`flex-1 py-3 rounded-lg text-sm font-bold transition-colors flex items-center justify-center gap-2 ${solveFor === 'distance' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
            onClick={() => setSolveFor('distance')}
          >
            <Map className="w-4 h-4" /> Find Distance
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          <div className="space-y-8">
            
            {/* DISTANCE INPUT */}
            {solveFor !== 'distance' && (
              <div className="space-y-3 animate-in fade-in slide-in-from-left-4 duration-300">
                <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider flex items-center gap-2">
                  <Map className="w-4 h-4 text-orange-500" /> Distance
                </label>
                <div className="flex gap-2">
                  <input type="number" step="0.01" className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-orange-500 focus:border-orange-500 font-bold text-xl" value={distVal} onChange={(e) => setDistVal(e.target.value)} />
                  <select className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-orange-500 focus:border-orange-500 bg-white font-bold" value={distUnit} onChange={(e) => setDistUnit(e.target.value as any)}>
                    <option value="mi">Miles</option>
                    <option value="km">Km</option>
                    <option value="m">Meters</option>
                  </select>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  {PRESET_DISTANCES.map(preset => (
                    <button key={preset.label} onClick={() => handlePreset(preset.value, preset.unit as any)} className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-lg text-xs font-bold transition-colors">
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* TIME INPUT */}
            {solveFor !== 'time' && (
              <div className="space-y-3 animate-in fade-in slide-in-from-left-4 duration-300">
                <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-500" /> Time
                </label>
                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <input type="number" min="0" className="block w-full px-2 py-3 border border-gray-300 rounded-xl focus:ring-blue-500 focus:border-blue-500 font-bold text-xl text-center" value={timeH} onChange={(e) => setTimeH(e.target.value)} />
                    <span className="absolute -top-2 left-1/2 -translate-x-1/2 bg-white px-1 text-[10px] font-bold text-gray-400">HRS</span>
                  </div>
                  <span className="text-xl font-bold text-gray-400">:</span>
                  <div className="relative flex-1">
                    <input type="number" min="0" max="59" className="block w-full px-2 py-3 border border-gray-300 rounded-xl focus:ring-blue-500 focus:border-blue-500 font-bold text-xl text-center" value={timeM} onChange={(e) => setTimeM(e.target.value)} />
                    <span className="absolute -top-2 left-1/2 -translate-x-1/2 bg-white px-1 text-[10px] font-bold text-gray-400">MIN</span>
                  </div>
                  <span className="text-xl font-bold text-gray-400">:</span>
                  <div className="relative flex-1">
                    <input type="number" min="0" max="59" className="block w-full px-2 py-3 border border-gray-300 rounded-xl focus:ring-blue-500 focus:border-blue-500 font-bold text-xl text-center" value={timeS} onChange={(e) => setTimeS(e.target.value)} />
                    <span className="absolute -top-2 left-1/2 -translate-x-1/2 bg-white px-1 text-[10px] font-bold text-gray-400">SEC</span>
                  </div>
                </div>
              </div>
            )}

            {/* PACE INPUT */}
            {solveFor !== 'pace' && (
              <div className="space-y-3 animate-in fade-in slide-in-from-left-4 duration-300">
                <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider flex items-center gap-2">
                  <Activity className="w-4 h-4 text-emerald-500" /> Pace
                </label>
                <div className="flex gap-2">
                  <div className="flex flex-1 items-center gap-2">
                    <div className="relative flex-1">
                      <input type="number" min="0" className="block w-full px-2 py-3 border border-gray-300 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 font-bold text-xl text-center" value={paceM} onChange={(e) => setPaceM(e.target.value)} />
                      <span className="absolute -top-2 left-1/2 -translate-x-1/2 bg-white px-1 text-[10px] font-bold text-gray-400">MIN</span>
                    </div>
                    <span className="text-xl font-bold text-gray-400">:</span>
                    <div className="relative flex-1">
                      <input type="number" min="0" max="59" className="block w-full px-2 py-3 border border-gray-300 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 font-bold text-xl text-center" value={paceS} onChange={(e) => setPaceS(e.target.value)} />
                      <span className="absolute -top-2 left-1/2 -translate-x-1/2 bg-white px-1 text-[10px] font-bold text-gray-400">SEC</span>
                    </div>
                  </div>
                  <select className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 bg-white font-bold" value={paceUnit} onChange={(e) => setPaceUnit(e.target.value as any)}>
                    <option value="mi">/ mi</option>
                    <option value="km">/ km</option>
                  </select>
                </div>
              </div>
            )}

          </div>

          <div className="flex items-center justify-center">
            {result ? (
              <div className="w-full bg-gray-900 text-white rounded-3xl p-8 text-center shadow-xl relative overflow-hidden animate-in zoom-in-95 duration-300">
                <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
                  <Footprints className="w-48 h-48" />
                </div>
                
                <div className="relative z-10">
                  <p className="text-gray-400 font-bold uppercase tracking-widest text-sm mb-4">
                    Your calculated {result.type}
                  </p>
                  <div className="text-5xl md:text-6xl font-extrabold tracking-tight mb-2">
                    {result.value}
                  </div>
                  {result.unit && (
                    <p className="text-xl text-gray-400 font-medium">{result.unit}</p>
                  )}
                </div>
              </div>
            ) : (
              <div className="w-full h-full min-h-[250px] border-2 border-dashed border-gray-200 rounded-3xl flex flex-col items-center justify-center text-gray-400 p-8 text-center">
                <Timer className="w-16 h-16 mb-4 opacity-50" />
                <p className="font-medium">Enter your details on the left to calculate</p>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
