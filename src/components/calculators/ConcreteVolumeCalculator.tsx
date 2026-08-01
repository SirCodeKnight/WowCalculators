import React, { useState } from 'react';
import { Box, Cylinder } from 'lucide-react';

export default function ConcreteVolumeCalculator() {
  const [shape, setShape] = useState<'slab' | 'tube'>('slab');
  
  // Slab state
  const [length, setLength] = useState<number>(10);
  const [width, setWidth] = useState<number>(10);
  const [thickness, setThickness] = useState<number>(4);
  
  // Tube state
  const [diameter, setDiameter] = useState<number>(12);
  const [depth, setDepth] = useState<number>(4);

  // Common state
  const [quantity, setQuantity] = useState<number>(1);
  const [pricePerYard, setPricePerYard] = useState<number>(150);

  // Slab Math
  const thicknessInFeet = thickness / 12;
  const slabCubicFeet = length * width * thicknessInFeet * quantity;
  
  // Tube Math (Volume of cylinder = pi * r^2 * h)
  const radiusInFeet = (diameter / 2) / 12;
  const tubeCubicFeet = Math.PI * Math.pow(radiusInFeet, 2) * depth * quantity;

  // Final Volumes
  const cubicFeet = shape === 'slab' ? slabCubicFeet : tubeCubicFeet;
  const cubicYards = cubicFeet / 27;
  
  // Bags calculation 
  const bags80lb = Math.ceil(cubicFeet / 0.6);
  const bags60lb = Math.ceil(cubicFeet / 0.45);

  const estimatedCost = cubicYards * pricePerYard;

  const formatNum = (val: number) => Number(val.toFixed(2));

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Shape Selector */}
      <div className="grid grid-cols-2 gap-4">
        <button 
          onClick={() => setShape('slab')}
          className={`p-6 rounded-2xl flex flex-col items-center justify-center gap-3 transition-all ${shape === 'slab' ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/20 ring-4 ring-blue-100 scale-100' : 'bg-white text-gray-500 border border-gray-200 hover:bg-gray-50 hover:scale-[1.02]'}`}
        >
          <Box size={36} className={shape === 'slab' ? 'text-white' : 'text-gray-400'} strokeWidth={1.5} />
          <span className="font-bold text-lg">Slab / Patio</span>
        </button>
        <button 
          onClick={() => setShape('tube')}
          className={`p-6 rounded-2xl flex flex-col items-center justify-center gap-3 transition-all ${shape === 'tube' ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/20 ring-4 ring-blue-100 scale-100' : 'bg-white text-gray-500 border border-gray-200 hover:bg-gray-50 hover:scale-[1.02]'}`}
        >
          <Cylinder size={36} className={shape === 'tube' ? 'text-white' : 'text-gray-400'} strokeWidth={1.5} />
          <span className="font-bold text-lg">Hole / Tube</span>
        </button>
      </div>

      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200">
        
        {/* Diagram & Inputs Container */}
        <div className="flex flex-col md:flex-row gap-8 mb-8">
          
          {/* Inputs Section */}
          <div className="flex-1 space-y-6">
            <div className="flex items-center justify-between border-b pb-4">
              <h2 className="text-2xl font-bold text-gray-900">Dimensions</h2>
              <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">{shape === 'slab' ? 'Rectangular' : 'Circular'}</span>
            </div>
            
            {shape === 'slab' ? (
              <div className="space-y-5">
                <div className="group">
                  <label className="block text-sm font-bold text-gray-700 mb-2 group-focus-within:text-blue-600 transition-colors">Length (feet)</label>
                  <div className="relative">
                    <input type="number" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-bold text-lg transition-all" value={length} onChange={(e) => setLength(Number(e.target.value) || 0)} />
                    <span className="absolute right-4 top-3 text-gray-400 font-bold">ft</span>
                  </div>
                </div>
                <div className="group">
                  <label className="block text-sm font-bold text-gray-700 mb-2 group-focus-within:text-blue-600 transition-colors">Width (feet)</label>
                  <div className="relative">
                    <input type="number" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-bold text-lg transition-all" value={width} onChange={(e) => setWidth(Number(e.target.value) || 0)} />
                    <span className="absolute right-4 top-3 text-gray-400 font-bold">ft</span>
                  </div>
                </div>
                <div className="group">
                  <label className="block text-sm font-bold text-gray-700 mb-2 group-focus-within:text-blue-600 transition-colors">Thickness (inches)</label>
                  <div className="relative">
                    <input type="number" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-bold text-lg transition-all" value={thickness} onChange={(e) => setThickness(Number(e.target.value) || 0)} />
                    <span className="absolute right-4 top-3 text-gray-400 font-bold">in</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="group">
                  <label className="block text-sm font-bold text-gray-700 mb-2 group-focus-within:text-blue-600 transition-colors">Diameter (inches)</label>
                  <div className="relative">
                    <input type="number" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-bold text-lg transition-all" value={diameter} onChange={(e) => setDiameter(Number(e.target.value) || 0)} />
                    <span className="absolute right-4 top-3 text-gray-400 font-bold">in</span>
                  </div>
                </div>
                <div className="group">
                  <label className="block text-sm font-bold text-gray-700 mb-2 group-focus-within:text-blue-600 transition-colors">Depth (feet)</label>
                  <div className="relative">
                    <input type="number" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-bold text-lg transition-all" value={depth} onChange={(e) => setDepth(Number(e.target.value) || 0)} />
                    <span className="absolute right-4 top-3 text-gray-400 font-bold">ft</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* High-End Visual Guide Section */}
          <div className="flex-1 bg-gradient-to-br from-slate-50 to-slate-100 rounded-3xl p-6 flex flex-col items-center justify-center border border-slate-200 relative min-h-[350px] shadow-inner overflow-hidden">
            <div className="absolute top-4 left-4 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
              <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest">Live Visual Guide</span>
            </div>
            
            {shape === 'slab' ? (
              <div className="relative w-full max-w-[320px] aspect-[4/3] drop-shadow-2xl transition-all duration-300">
                <svg viewBox="-30 0 320 200" className="w-full h-full overflow-visible">
                  <defs>
                    {/* Concrete Texture Pattern */}
                    <pattern id="concreteNoise" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                      <circle cx="2" cy="2" r="0.8" fill="#0f172a" opacity="0.06"/>
                      <circle cx="10" cy="8" r="0.5" fill="#0f172a" opacity="0.08"/>
                      <circle cx="16" cy="14" r="1.2" fill="#0f172a" opacity="0.04"/>
                      <circle cx="6" cy="18" r="0.8" fill="#ffffff" opacity="0.4"/>
                    </pattern>
                    
                    {/* 3D Gradients */}
                    <linearGradient id="slabTop" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#f8fafc"/>
                      <stop offset="100%" stopColor="#cbd5e1"/>
                    </linearGradient>
                    <linearGradient id="slabLeft" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#94a3b8"/>
                      <stop offset="100%" stopColor="#64748b"/>
                    </linearGradient>
                    <linearGradient id="slabRight" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#cbd5e1"/>
                      <stop offset="100%" stopColor="#94a3b8"/>
                    </linearGradient>
                    
                    {/* Realistic Drop Shadow */}
                    <filter id="slabShadow" x="-20%" y="-20%" width="140%" height="140%">
                      <feDropShadow dx="0" dy="25" stdDeviation="15" floodColor="#0f172a" floodOpacity="0.2"/>
                    </filter>
                  </defs>

                  <g filter="url(#slabShadow)">
                    {/* Top Face */}
                    <polygon points="120,40 210,85 120,130 30,85" fill="url(#slabTop)" stroke="#e2e8f0" strokeWidth="1"/>
                    <polygon points="120,40 210,85 120,130 30,85" fill="url(#concreteNoise)"/>
                    
                    {/* Left Face (Shadowed) */}
                    <polygon points="30,85 120,130 120,160 30,115" fill="url(#slabLeft)"/>
                    <polygon points="30,85 120,130 120,160 30,115" fill="url(#concreteNoise)"/>
                    
                    {/* Right Face (Deep Shadow) */}
                    <polygon points="120,130 210,85 210,115 120,160" fill="url(#slabRight)"/>
                    <polygon points="120,130 210,85 210,115 120,160" fill="url(#concreteNoise)"/>
                    
                    {/* Edges/Highlights */}
                    <polyline points="30,85 120,130 210,85" fill="none" stroke="#f1f5f9" strokeWidth="1.5" opacity="0.7"/>
                    <line x1="120" y1="130" x2="120" y2="160" stroke="#f1f5f9" strokeWidth="1.5" opacity="0.4"/>
                  </g>

                  {/* Dynamic Labels matching Isometric Angles */}
                  {/* Width (Left Top Edge) -> angle is approx -26.5 deg */}
                  <g transform="translate(65, 55) rotate(-26.5)">
                    <rect x="-40" y="-12" width="80" height="24" rx="12" fill="#ffffff" opacity="0.9"/>
                    <text x="0" y="4" fill="#334155" fontSize="12" fontWeight="800" textAnchor="middle">W: {width}'</text>
                  </g>
                  
                  {/* Length (Right Top Edge) -> angle is approx 26.5 deg */}
                  <g transform="translate(175, 55) rotate(26.5)">
                    <rect x="-40" y="-12" width="80" height="24" rx="12" fill="#ffffff" opacity="0.9"/>
                    <text x="0" y="4" fill="#334155" fontSize="12" fontWeight="800" textAnchor="middle">L: {length}'</text>
                  </g>

                  {/* Thickness (Right Vertical Edge) */}
                  <path d="M 220 85 L 225 85 M 220 115 L 225 115 M 222.5 85 L 222.5 115" stroke="#64748b" strokeWidth="1.5"/>
                  <rect x="228" y="90" width="55" height="20" rx="4" fill="#ffffff" opacity="0.9"/>
                  <text x="255.5" y="104" fill="#334155" fontSize="11" fontWeight="800" textAnchor="middle">{thickness}"</text>
                </svg>
              </div>
            ) : (
              <div className="relative w-full max-w-[240px] aspect-[3/4] drop-shadow-2xl transition-all duration-300">
                <svg viewBox="-30 0 240 220" className="w-full h-full overflow-visible">
                  <defs>
                    <pattern id="concreteNoiseTube" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                      <circle cx="2" cy="2" r="0.8" fill="#0f172a" opacity="0.06"/>
                      <circle cx="10" cy="8" r="0.5" fill="#0f172a" opacity="0.08"/>
                      <circle cx="16" cy="14" r="1.2" fill="#0f172a" opacity="0.04"/>
                      <circle cx="6" cy="18" r="0.8" fill="#ffffff" opacity="0.4"/>
                    </pattern>
                    
                    <linearGradient id="tubeBodyGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#64748b"/>
                      <stop offset="15%" stopColor="#94a3b8"/>
                      <stop offset="50%" stopColor="#e2e8f0"/>
                      <stop offset="85%" stopColor="#94a3b8"/>
                      <stop offset="100%" stopColor="#475569"/>
                    </linearGradient>
                    
                    <linearGradient id="tubeTopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#f8fafc"/>
                      <stop offset="100%" stopColor="#cbd5e1"/>
                    </linearGradient>
                    
                    <filter id="tubeShadow" x="-30%" y="-20%" width="160%" height="140%">
                      <feDropShadow dx="0" dy="25" stdDeviation="15" floodColor="#0f172a" floodOpacity="0.25"/>
                    </filter>
                  </defs>

                  <g filter="url(#tubeShadow)">
                    {/* Cylinder Body */}
                    <path d="M 30 60 L 30 170 A 50 20 0 0 0 130 170 L 130 60" fill="url(#tubeBodyGrad)"/>
                    <path d="M 30 60 L 30 170 A 50 20 0 0 0 130 170 L 130 60" fill="url(#concreteNoiseTube)"/>
                    
                    {/* Cylinder Top */}
                    <ellipse cx="80" cy="60" rx="50" ry="20" fill="url(#tubeTopGrad)"/>
                    <ellipse cx="80" cy="60" rx="50" ry="20" fill="url(#concreteNoiseTube)"/>
                    <ellipse cx="80" cy="60" rx="50" ry="20" fill="none" stroke="#f1f5f9" strokeWidth="1.5" opacity="0.8"/>
                  </g>

                  {/* Diameter Label */}
                  <line x1="30" y1="60" x2="130" y2="60" stroke="#0f172a" strokeWidth="1.5" strokeDasharray="4" opacity="0.4"/>
                  <rect x="50" y="48" width="60" height="24" rx="12" fill="#ffffff" opacity="0.95"/>
                  <text x="80" y="64" fill="#334155" fontSize="12" fontWeight="800" textAnchor="middle">Ø {diameter}"</text>
                  
                  {/* Depth Label */}
                  <path d="M 145 60 L 150 60 M 145 170 L 150 170 M 147.5 60 L 147.5 170" stroke="#64748b" strokeWidth="1.5"/>
                  <rect x="153" y="105" width="55" height="20" rx="4" fill="#ffffff" opacity="0.95"/>
                  <text x="180.5" y="119" fill="#334155" fontSize="11" fontWeight="800" textAnchor="middle">{depth}'</text>
                </svg>
              </div>
            )}
          </div>
        </div>

        {/* Global Settings */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 bg-gray-50 border border-gray-100 p-6 rounded-2xl">
          <div className="group">
            <label className="block text-sm font-bold text-gray-700 mb-2 group-focus-within:text-blue-600 transition-colors">Quantity (Number of {shape === 'slab' ? 'Slabs' : 'Holes'})</label>
            <input type="number" className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-bold text-lg" value={quantity} onChange={(e) => setQuantity(Number(e.target.value) || 0)} />
          </div>
          <div className="group">
            <label className="block text-sm font-bold text-gray-700 mb-2 group-focus-within:text-blue-600 transition-colors">Price per Cubic Yard</label>
            <div className="relative">
              <span className="absolute left-4 top-3 text-gray-400 font-bold">$</span>
              <input type="number" className="w-full pl-8 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-bold text-lg" value={pricePerYard} onChange={(e) => setPricePerYard(Number(e.target.value) || 0)} />
            </div>
          </div>
        </div>

        {/* High-End Results Dashboard */}
        <div className="bg-slate-900 p-6 md:p-8 rounded-3xl grid grid-cols-1 md:grid-cols-3 gap-8 relative overflow-hidden">
          {/* Decorative background circle */}
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-blue-500 rounded-full opacity-10 blur-3xl pointer-events-none"></div>

          <div className="md:col-span-1 relative z-10">
            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-2">Total Volume</p>
            <div className="text-5xl font-extrabold text-white mb-2">{formatNum(cubicYards)}<span className="text-2xl text-blue-400 ml-1">yd³</span></div>
            <p className="text-slate-400 font-medium font-mono text-sm">or {formatNum(cubicFeet)} cubic feet</p>
          </div>
          
          <div className="md:col-span-1 relative z-10">
            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-2">Estimated Cost</p>
            <div className="text-5xl font-extrabold text-emerald-400 mb-2">${formatNum(estimatedCost)}</div>
            <p className="text-slate-400 font-medium font-mono text-sm">at ${pricePerYard} per yard</p>
          </div>
          
          <div className="md:col-span-1 bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/10 relative z-10">
            <p className="text-xs font-bold text-slate-300 uppercase tracking-widest mb-4">Pre-mixed Bag Yields</p>
            <div className="flex justify-between items-center mb-3 pb-3 border-b border-white/10">
              <span className="text-slate-300 font-medium">80 lb bags</span>
              <span className="font-bold text-white text-lg bg-blue-500/20 px-3 py-1 rounded-lg">{bags80lb}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-300 font-medium">60 lb bags</span>
              <span className="font-bold text-white text-lg bg-blue-500/20 px-3 py-1 rounded-lg">{bags60lb}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
