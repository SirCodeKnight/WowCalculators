import React, { useState, useEffect } from 'react';
import { Box, Cylinder, Database, Component, ArrowRight, Calculator } from 'lucide-react';

type Shape = 'cube' | 'rectangular_prism' | 'cylinder' | 'sphere' | 'cone';

export default function VolumeCalculator() {
  const [shape, setShape] = useState<Shape>('rectangular_prism');
  
  // Inputs
  const [length, setLength] = useState<string>('10');
  const [width, setWidth] = useState<string>('5');
  const [height, setHeight] = useState<string>('5');
  const [radius, setRadius] = useState<string>('5');

  const [results, setResults] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [shape, length, width, height, radius]);

  const calculate = () => {
    let volume = 0;
    let formula = '';
    let calculation = '';

    const l = parseFloat(length) || 0;
    const w = parseFloat(width) || 0;
    const h = parseFloat(height) || 0;
    const r = parseFloat(radius) || 0;

    const round = (num: number) => Math.round(num * 1000) / 1000;

    try {
      if (shape === 'rectangular_prism') {
        if (l <= 0 || w <= 0 || h <= 0) { setResults(null); return; }
        volume = l * w * h;
        formula = 'Volume = length × width × height';
        calculation = `Volume = ${l} × ${w} × ${h}`;
      } else if (shape === 'cube') {
        if (l <= 0) { setResults(null); return; }
        volume = l * l * l;
        formula = 'Volume = side³';
        calculation = `Volume = ${l}³`;
      } else if (shape === 'cylinder') {
        if (r <= 0 || h <= 0) { setResults(null); return; }
        volume = Math.PI * r * r * h;
        formula = 'Volume = π × r² × height';
        calculation = `Volume = π × ${r}² × ${h} = ${round(Math.PI * r * r)} × ${h}`;
      } else if (shape === 'sphere') {
        if (r <= 0) { setResults(null); return; }
        volume = (4/3) * Math.PI * Math.pow(r, 3);
        formula = 'Volume = (4/3) × π × r³';
        calculation = `Volume = (4/3) × π × ${r}³`;
      } else if (shape === 'cone') {
        if (r <= 0 || h <= 0) { setResults(null); return; }
        volume = (1/3) * Math.PI * r * r * h;
        formula = 'Volume = (1/3) × π × r² × height';
        calculation = `Volume = (1/3) × π × ${r}² × ${h}`;
      }

      setResults({
        volume: round(volume),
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
          <Box className="w-6 h-6 text-purple-500" /> Volume Calculator
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
          <button onClick={() => setShape('rectangular_prism')} className={`p-4 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition-all ${shape === 'rectangular_prism' ? 'bg-purple-50 border-purple-500 text-purple-700' : 'bg-gray-50 border-gray-200 text-gray-500 hover:border-purple-200'}`}>
            <Box className="w-8 h-8" strokeWidth={1.5} />
            <span className="font-bold text-xs text-center">Rectangular Box</span>
          </button>
          <button onClick={() => setShape('cube')} className={`p-4 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition-all ${shape === 'cube' ? 'bg-purple-50 border-purple-500 text-purple-700' : 'bg-gray-50 border-gray-200 text-gray-500 hover:border-purple-200'}`}>
            <Box className="w-8 h-8" strokeWidth={1.5} />
            <span className="font-bold text-xs text-center">Cube</span>
          </button>
          <button onClick={() => setShape('cylinder')} className={`p-4 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition-all ${shape === 'cylinder' ? 'bg-purple-50 border-purple-500 text-purple-700' : 'bg-gray-50 border-gray-200 text-gray-500 hover:border-purple-200'}`}>
            <Cylinder className="w-8 h-8" strokeWidth={1.5} />
            <span className="font-bold text-xs text-center">Cylinder</span>
          </button>
          <button onClick={() => setShape('sphere')} className={`p-4 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition-all ${shape === 'sphere' ? 'bg-purple-50 border-purple-500 text-purple-700' : 'bg-gray-50 border-gray-200 text-gray-500 hover:border-purple-200'}`}>
            <div className="w-8 h-8 rounded-full border-2 border-current flex items-center justify-center opacity-80">
              <div className="w-full h-2 border-b-2 border-current rounded-[50%]"></div>
            </div>
            <span className="font-bold text-xs text-center">Sphere</span>
          </button>
          <button onClick={() => setShape('cone')} className={`p-4 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition-all ${shape === 'cone' ? 'bg-purple-50 border-purple-500 text-purple-700' : 'bg-gray-50 border-gray-200 text-gray-500 hover:border-purple-200'}`}>
             <div className="w-8 h-8 relative opacity-80 flex justify-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                   <path d="M12 2L2 20C2 21 6 22 12 22C18 22 22 21 22 20L12 2Z" />
                </svg>
             </div>
            <span className="font-bold text-xs text-center">Cone</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          
          {/* Dynamic SVG Visualizer */}
          <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-3xl p-8 flex items-center justify-center min-h-[300px] relative">
             {shape === 'rectangular_prism' && (
               <div className="relative w-48 h-40">
                  <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                    {/* Back faces */}
                    <polygon points="30,10 90,10 90,60 30,60" fill="#e9d5ff" stroke="#a855f7" strokeWidth="2" strokeDasharray="4" opacity="0.5"/>
                    <polygon points="10,30 30,10 30,60 10,80" fill="#d8b4fe" stroke="#a855f7" strokeWidth="2" strokeDasharray="4" opacity="0.5"/>
                    {/* Front faces */}
                    <polygon points="10,30 70,30 90,10 30,10" fill="#d8b4fe" stroke="#9333ea" strokeWidth="2" strokeLinejoin="round"/>
                    <polygon points="10,30 70,30 70,80 10,80" fill="#c084fc" stroke="#7e22ce" strokeWidth="2" strokeLinejoin="round"/>
                    <polygon points="70,30 90,10 90,60 70,80" fill="#a855f7" stroke="#6b21a8" strokeWidth="2" strokeLinejoin="round"/>
                    
                    <text x="40" y="95" className="text-sm font-bold fill-purple-700">{length || 'l'}</text>
                    <text x="85" y="80" className="text-sm font-bold fill-purple-700">{width || 'w'}</text>
                    <text x="-5" y="55" className="text-sm font-bold fill-purple-700">{height || 'h'}</text>
                  </svg>
               </div>
             )}
             {shape === 'cube' && (
               <div className="relative w-40 h-40">
                  <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                    <polygon points="10,30 70,30 70,90 10,90" fill="#c084fc" stroke="#7e22ce" strokeWidth="2" strokeLinejoin="round"/>
                    <polygon points="10,30 30,10 90,10 70,30" fill="#d8b4fe" stroke="#9333ea" strokeWidth="2" strokeLinejoin="round"/>
                    <polygon points="70,30 90,10 90,70 70,90" fill="#a855f7" stroke="#6b21a8" strokeWidth="2" strokeLinejoin="round"/>
                    <text x="40" y="105" className="text-sm font-bold fill-purple-700">{length || 's'}</text>
                  </svg>
               </div>
             )}
             {shape === 'cylinder' && (
               <div className="relative w-40 h-48">
                  <svg viewBox="0 0 100 120" className="w-full h-full overflow-visible">
                    <path d="M10 20 C10 35, 90 35, 90 20 L90 100 C90 115, 10 115, 10 100 Z" fill="#d8b4fe" stroke="#9333ea" strokeWidth="2"/>
                    <ellipse cx="50" cy="20" rx="40" ry="15" fill="#e9d5ff" stroke="#9333ea" strokeWidth="2"/>
                    <line x1="50" y1="20" x2="90" y2="20" stroke="#7e22ce" strokeWidth="2" strokeDasharray="4"/>
                    <text x="65" y="15" className="text-sm font-bold fill-purple-900">{radius || 'r'}</text>
                    <text x="-5" y="60" className="text-sm font-bold fill-purple-700">{height || 'h'}</text>
                  </svg>
               </div>
             )}
             {shape === 'sphere' && (
               <div className="relative w-48 h-48">
                  <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                    <circle cx="50" cy="50" r="45" fill="#d8b4fe" stroke="#9333ea" strokeWidth="2"/>
                    <ellipse cx="50" cy="50" rx="45" ry="15" fill="none" stroke="#7e22ce" strokeWidth="2" strokeDasharray="4"/>
                    <line x1="50" y1="50" x2="95" y2="50" stroke="#6b21a8" strokeWidth="2"/>
                    <circle cx="50" cy="50" r="2" fill="#4c1d95"/>
                    <text x="65" y="45" className="text-sm font-bold fill-purple-900">{radius || 'r'}</text>
                  </svg>
               </div>
             )}
             {shape === 'cone' && (
               <div className="relative w-48 h-48">
                  <svg viewBox="0 0 100 120" className="w-full h-full overflow-visible">
                    <path d="M50 10 L10 90 A 40 15 0 0 0 90 90 Z" fill="#d8b4fe" stroke="#9333ea" strokeWidth="2"/>
                    <ellipse cx="50" cy="90" rx="40" ry="15" fill="#e9d5ff" stroke="#9333ea" strokeWidth="2" strokeDasharray="4"/>
                    <line x1="50" y1="10" x2="50" y2="90" stroke="#7e22ce" strokeWidth="2" strokeDasharray="4"/>
                    <line x1="50" y1="90" x2="90" y2="90" stroke="#7e22ce" strokeWidth="2"/>
                    <text x="65" y="85" className="text-sm font-bold fill-purple-900">{radius || 'r'}</text>
                    <text x="35" y="50" className="text-sm font-bold fill-purple-900">{height || 'h'}</text>
                  </svg>
               </div>
             )}
          </div>

          {/* Inputs */}
          <div className="space-y-4">
             {(shape === 'rectangular_prism' || shape === 'cube') && (
               <div>
                 <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">
                   {shape === 'cube' ? 'Side Length' : 'Length'}
                 </label>
                 <input type="number" min="0" className="block w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-purple-500 focus:border-purple-500 font-extrabold text-xl bg-gray-50" value={length} onChange={(e) => setLength(e.target.value)} />
               </div>
             )}
             {shape === 'rectangular_prism' && (
               <div>
                 <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Width</label>
                 <input type="number" min="0" className="block w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-purple-500 focus:border-purple-500 font-extrabold text-xl bg-gray-50" value={width} onChange={(e) => setWidth(e.target.value)} />
               </div>
             )}
             {(shape === 'rectangular_prism' || shape === 'cylinder' || shape === 'cone') && (
               <div>
                 <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Height</label>
                 <input type="number" min="0" className="block w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-purple-500 focus:border-purple-500 font-extrabold text-xl bg-gray-50" value={height} onChange={(e) => setHeight(e.target.value)} />
               </div>
             )}
             {(shape === 'cylinder' || shape === 'sphere' || shape === 'cone') && (
               <div>
                 <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Radius</label>
                 <input type="number" min="0" className="block w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-purple-500 focus:border-purple-500 font-extrabold text-xl bg-gray-50" value={radius} onChange={(e) => setRadius(e.target.value)} />
               </div>
             )}
          </div>
        </div>

      </div>

      {results && (
        <div className="bg-gray-900 p-8 md:p-10 rounded-3xl text-white shadow-xl relative overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
           <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
             <Database className="w-64 h-64 text-purple-400" />
           </div>
           
           <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
             <div>
               <p className="text-purple-300 font-bold uppercase tracking-wider text-sm mb-2">Total Volume</p>
               <div className="text-5xl md:text-7xl font-black tracking-tighter text-white">
                 {results.volume.toLocaleString()}
               </div>
               <p className="text-gray-400 font-medium mt-2">cubic units</p>
             </div>

             <div className="bg-white/10 p-6 rounded-2xl border border-white/20 w-full md:w-auto min-w-[300px]">
                <p className="text-white/60 text-xs font-bold uppercase tracking-wider mb-3 border-b border-white/10 pb-2">Mathematical Formula</p>
                <div className="space-y-2 font-mono text-sm">
                  <p className="text-purple-300 font-bold">{results.formula}</p>
                  <p className="text-white flex items-center gap-2"><ArrowRight className="w-3 h-3 text-purple-400"/> {results.calculation}</p>
                  <p className="text-white flex items-center gap-2"><ArrowRight className="w-3 h-3 text-purple-400"/> Volume = {results.volume}</p>
                </div>
             </div>
           </div>
        </div>
      )}

    </div>
  );
}
