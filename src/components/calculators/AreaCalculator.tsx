import React, { useState, useEffect } from 'react';
import { Square, Circle, Triangle, BoxSelect, Calculator, ArrowRight } from 'lucide-react';

type Shape = 'square' | 'rectangle' | 'circle' | 'triangle' | 'parallelogram';

export default function AreaCalculator() {
  const [shape, setShape] = useState<Shape>('rectangle');
  
  // Inputs
  const [width, setWidth] = useState<string>('10');
  const [height, setHeight] = useState<string>('5');
  const [radius, setRadius] = useState<string>('5');
  const [base, setBase] = useState<string>('10');

  const [results, setResults] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [shape, width, height, radius, base]);

  const calculate = () => {
    let area = 0;
    let formula = '';
    let calculation = '';

    const w = parseFloat(width) || 0;
    const h = parseFloat(height) || 0;
    const r = parseFloat(radius) || 0;
    const b = parseFloat(base) || 0;

    const round = (num: number) => Math.round(num * 1000) / 1000;

    try {
      if (shape === 'rectangle') {
        if (w <= 0 || h <= 0) { setResults(null); return; }
        area = w * h;
        formula = 'Area = width × height';
        calculation = `Area = ${w} × ${h}`;
      } else if (shape === 'square') {
        if (w <= 0) { setResults(null); return; }
        area = w * w;
        formula = 'Area = side²';
        calculation = `Area = ${w}²`;
      } else if (shape === 'circle') {
        if (r <= 0) { setResults(null); return; }
        area = Math.PI * r * r;
        formula = 'Area = π × r²';
        calculation = `Area = π × ${r}² = π × ${round(r*r)}`;
      } else if (shape === 'triangle') {
        if (b <= 0 || h <= 0) { setResults(null); return; }
        area = 0.5 * b * h;
        formula = 'Area = ½ × base × height';
        calculation = `Area = ½ × ${b} × ${h}`;
      } else if (shape === 'parallelogram') {
        if (b <= 0 || h <= 0) { setResults(null); return; }
        area = b * h;
        formula = 'Area = base × vertical height';
        calculation = `Area = ${b} × ${h}`;
      }

      setResults({
        area: round(area),
        formula,
        calculation
      });
    } catch (e) {
      setResults(null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-6 border-b pb-4">
          <BoxSelect className="w-6 h-6 text-indigo-500" /> Area Calculator
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          <button onClick={() => setShape('rectangle')} className={`p-4 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition-all ${shape === 'rectangle' ? 'bg-indigo-50 border-indigo-500 text-indigo-700' : 'bg-gray-50 border-gray-200 text-gray-500 hover:border-indigo-200'}`}>
            <Square className="w-8 h-8" strokeWidth={1.5} style={{ transform: 'scaleX(1.5)' }} />
            <span className="font-bold text-sm">Rectangle</span>
          </button>
          <button onClick={() => setShape('square')} className={`p-4 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition-all ${shape === 'square' ? 'bg-indigo-50 border-indigo-500 text-indigo-700' : 'bg-gray-50 border-gray-200 text-gray-500 hover:border-indigo-200'}`}>
            <Square className="w-8 h-8" strokeWidth={1.5} />
            <span className="font-bold text-sm">Square</span>
          </button>
          <button onClick={() => setShape('circle')} className={`p-4 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition-all ${shape === 'circle' ? 'bg-indigo-50 border-indigo-500 text-indigo-700' : 'bg-gray-50 border-gray-200 text-gray-500 hover:border-indigo-200'}`}>
            <Circle className="w-8 h-8" strokeWidth={1.5} />
            <span className="font-bold text-sm">Circle</span>
          </button>
          <button onClick={() => setShape('triangle')} className={`p-4 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition-all ${shape === 'triangle' ? 'bg-indigo-50 border-indigo-500 text-indigo-700' : 'bg-gray-50 border-gray-200 text-gray-500 hover:border-indigo-200'}`}>
            <Triangle className="w-8 h-8" strokeWidth={1.5} />
            <span className="font-bold text-sm">Triangle</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          
          {/* Dynamic SVG Visualizer */}
          <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-3xl p-8 flex items-center justify-center min-h-[300px] relative">
             {shape === 'rectangle' && (
               <div className="relative w-48 h-32 bg-indigo-200 border-4 border-indigo-500 rounded flex items-center justify-center shadow-lg transition-all duration-300">
                  <div className="absolute -bottom-6 font-bold text-indigo-700">{width || 'w'}</div>
                  <div className="absolute -right-6 top-1/2 -translate-y-1/2 font-bold text-indigo-700">{height || 'h'}</div>
               </div>
             )}
             {shape === 'square' && (
               <div className="relative w-40 h-40 bg-indigo-200 border-4 border-indigo-500 rounded flex items-center justify-center shadow-lg transition-all duration-300">
                  <div className="absolute -bottom-6 font-bold text-indigo-700">{width || 'a'}</div>
                  <div className="absolute -right-6 top-1/2 -translate-y-1/2 font-bold text-indigo-700">{width || 'a'}</div>
               </div>
             )}
             {shape === 'circle' && (
               <div className="relative w-48 h-48 bg-indigo-200 border-4 border-indigo-500 rounded-full flex items-center justify-center shadow-lg transition-all duration-300">
                  <div className="absolute top-1/2 left-1/2 w-1/2 h-[2px] bg-indigo-700 origin-left"></div>
                  <div className="absolute top-1/2 left-3/4 -translate-y-6 font-bold text-indigo-700">{radius || 'r'}</div>
                  <div className="w-2 h-2 bg-indigo-900 rounded-full z-10"></div>
               </div>
             )}
             {shape === 'triangle' && (
               <div className="relative w-48 h-40">
                  <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                    <polygon points="50,10 10,90 90,90" fill="#c7d2fe" stroke="#6366f1" strokeWidth="4" strokeLinejoin="round" />
                    <line x1="50" y1="10" x2="50" y2="90" stroke="#4f46e5" strokeWidth="2" strokeDasharray="4" />
                    <text x="55" y="60" className="text-sm font-bold fill-indigo-700">{height || 'h'}</text>
                    <text x="50" y="105" textAnchor="middle" className="text-sm font-bold fill-indigo-700">{base || 'b'}</text>
                  </svg>
               </div>
             )}
             {shape === 'parallelogram' && (
               <div className="relative w-56 h-32">
                  <svg viewBox="0 0 120 80" className="w-full h-full overflow-visible">
                    <polygon points="30,10 110,10 90,70 10,70" fill="#c7d2fe" stroke="#6366f1" strokeWidth="4" strokeLinejoin="round" />
                    <line x1="30" y1="10" x2="30" y2="70" stroke="#4f46e5" strokeWidth="2" strokeDasharray="4" />
                    <text x="35" y="45" className="text-sm font-bold fill-indigo-700">{height || 'h'}</text>
                    <text x="50" y="85" textAnchor="middle" className="text-sm font-bold fill-indigo-700">{base || 'b'}</text>
                  </svg>
               </div>
             )}
          </div>

          {/* Inputs */}
          <div className="space-y-4">
             {(shape === 'rectangle' || shape === 'square') && (
               <div>
                 <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">
                   {shape === 'square' ? 'Side Length' : 'Width'}
                 </label>
                 <input type="number" min="0" className="block w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 font-extrabold text-xl bg-gray-50" value={width} onChange={(e) => setWidth(e.target.value)} />
               </div>
             )}
             {shape === 'rectangle' && (
               <div>
                 <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Height</label>
                 <input type="number" min="0" className="block w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 font-extrabold text-xl bg-gray-50" value={height} onChange={(e) => setHeight(e.target.value)} />
               </div>
             )}
             {shape === 'circle' && (
               <div>
                 <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Radius</label>
                 <input type="number" min="0" className="block w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 font-extrabold text-xl bg-gray-50" value={radius} onChange={(e) => setRadius(e.target.value)} />
               </div>
             )}
             {(shape === 'triangle' || shape === 'parallelogram') && (
               <>
                 <div>
                   <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Base</label>
                   <input type="number" min="0" className="block w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 font-extrabold text-xl bg-gray-50" value={base} onChange={(e) => setBase(e.target.value)} />
                 </div>
                 <div>
                   <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Vertical Height</label>
                   <input type="number" min="0" className="block w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 font-extrabold text-xl bg-gray-50" value={height} onChange={(e) => setHeight(e.target.value)} />
                 </div>
               </>
             )}
          </div>
        </div>

      </div>

      {results && (
        <div className="bg-gray-900 p-8 md:p-10 rounded-3xl text-white shadow-xl relative overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
           <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
             <Calculator className="w-64 h-64 text-indigo-400" />
           </div>
           
           <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
             <div>
               <p className="text-indigo-300 font-bold uppercase tracking-wider text-sm mb-2">Total Area</p>
               <div className="text-5xl md:text-7xl font-black tracking-tighter text-white">
                 {results.area.toLocaleString()}
               </div>
               <p className="text-gray-400 font-medium mt-2">square units</p>
             </div>

             <div className="bg-white/10 p-6 rounded-2xl border border-white/20 w-full md:w-auto min-w-[300px]">
                <p className="text-white/60 text-xs font-bold uppercase tracking-wider mb-3 border-b border-white/10 pb-2">Mathematical Formula</p>
                <div className="space-y-2 font-mono text-sm">
                  <p className="text-indigo-300 font-bold">{results.formula}</p>
                  <p className="text-white flex items-center gap-2"><ArrowRight className="w-3 h-3 text-indigo-400"/> {results.calculation}</p>
                  <p className="text-white flex items-center gap-2"><ArrowRight className="w-3 h-3 text-indigo-400"/> Area = {results.area}</p>
                </div>
             </div>
           </div>
        </div>
      )}

    </div>
  );
}
