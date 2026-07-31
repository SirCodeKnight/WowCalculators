import React, { useState } from 'react';
import { Percent, ArrowRight, Hash, Calculator } from 'lucide-react';

export default function PercentageCalculator() {
  const [val1A, setVal1A] = useState<number>(20);
  const [val1B, setVal1B] = useState<number>(150);

  const [val2A, setVal2A] = useState<number>(30);
  const [val2B, setVal2B] = useState<number>(150);

  const [val3A, setVal3A] = useState<number>(50);
  const [val3B, setVal3B] = useState<number>(75);

  const res1 = (val1A / 100) * val1B;
  const res2 = val2B === 0 ? 0 : (val2A / val2B) * 100;
  const res3 = val3A === 0 ? 0 : ((val3B - val3A) / Math.abs(val3A)) * 100;

  const formatNum = (val: number) => Number.isFinite(val) ? Number(val.toFixed(4)).toString() : '0';

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Phrase 1: What is X% of Y? */}
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200">
        <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
          <span className="text-xl font-bold text-gray-700">What is</span>
          <div className="relative">
            <input type="number" className="w-32 px-4 py-3 border border-gray-300 rounded-xl focus:ring-black focus:border-black text-center text-xl font-bold" value={val1A} onChange={(e) => setVal1A(Number(e.target.value))} />
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-gray-400 font-bold">%</div>
          </div>
          <span className="text-xl font-bold text-gray-700">of</span>
          <input type="number" className="w-32 px-4 py-3 border border-gray-300 rounded-xl focus:ring-black focus:border-black text-center text-xl font-bold" value={val1B} onChange={(e) => setVal1B(Number(e.target.value))} />
          <span className="text-xl font-bold text-gray-700">?</span>
        </div>
        
        <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-sm text-blue-600 font-bold uppercase tracking-wider mb-2">Answer</p>
            <div className="text-4xl font-extrabold text-blue-900">{formatNum(res1)}</div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm text-sm text-gray-600 font-mono flex-1 w-full md:w-auto">
            <p className="font-bold text-gray-900 mb-1 font-sans">Step-by-step:</p>
            <p>1. Convert percentage to decimal: {val1A} ÷ 100 = {val1A / 100}</p>
            <p>2. Multiply by base: {val1A / 100} × {val1B} = <span className="font-bold text-black">{formatNum(res1)}</span></p>
          </div>
        </div>
      </div>

      {/* Phrase 2: X is what % of Y? */}
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200">
        <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
          <input type="number" className="w-32 px-4 py-3 border border-gray-300 rounded-xl focus:ring-black focus:border-black text-center text-xl font-bold" value={val2A} onChange={(e) => setVal2A(Number(e.target.value))} />
          <span className="text-xl font-bold text-gray-700">is what % of</span>
          <input type="number" className="w-32 px-4 py-3 border border-gray-300 rounded-xl focus:ring-black focus:border-black text-center text-xl font-bold" value={val2B} onChange={(e) => setVal2B(Number(e.target.value))} />
          <span className="text-xl font-bold text-gray-700">?</span>
        </div>
        
        <div className="bg-green-50 p-6 rounded-2xl border border-green-100 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-sm text-green-700 font-bold uppercase tracking-wider mb-2">Answer</p>
            <div className="text-4xl font-extrabold text-green-900">{formatNum(res2)}%</div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm text-sm text-gray-600 font-mono flex-1 w-full md:w-auto">
            <p className="font-bold text-gray-900 mb-1 font-sans">Step-by-step:</p>
            <p>1. Divide part by whole: {val2A} ÷ {val2B} = {val2B !== 0 ? formatNum(val2A / val2B) : '0'}</p>
            <p>2. Multiply by 100: {val2B !== 0 ? formatNum(val2A / val2B) : '0'} × 100 = <span className="font-bold text-black">{formatNum(res2)}%</span></p>
          </div>
        </div>
      </div>

      {/* Phrase 3: Percentage change */}
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200">
        <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
          <span className="text-xl font-bold text-gray-700">What is the % change from</span>
          <input type="number" className="w-32 px-4 py-3 border border-gray-300 rounded-xl focus:ring-black focus:border-black text-center text-xl font-bold" value={val3A} onChange={(e) => setVal3A(Number(e.target.value))} />
          <span className="text-xl font-bold text-gray-700">to</span>
          <input type="number" className="w-32 px-4 py-3 border border-gray-300 rounded-xl focus:ring-black focus:border-black text-center text-xl font-bold" value={val3B} onChange={(e) => setVal3B(Number(e.target.value))} />
          <span className="text-xl font-bold text-gray-700">?</span>
        </div>
        
        <div className="bg-purple-50 p-6 rounded-2xl border border-purple-100 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-sm text-purple-700 font-bold uppercase tracking-wider mb-2">Answer</p>
            <div className="flex items-center gap-2">
              <div className={`text-4xl font-extrabold ${res3 > 0 ? 'text-green-600' : res3 < 0 ? 'text-red-600' : 'text-purple-900'}`}>
                {res3 > 0 ? '+' : ''}{formatNum(res3)}%
              </div>
              {res3 > 0 && <span className="text-green-600 font-bold text-xl uppercase tracking-wider">Increase</span>}
              {res3 < 0 && <span className="text-red-600 font-bold text-xl uppercase tracking-wider">Decrease</span>}
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm text-sm text-gray-600 font-mono flex-1 w-full md:w-auto">
            <p className="font-bold text-gray-900 mb-1 font-sans">Step-by-step:</p>
            <p>1. Find the difference: {val3B} - {val3A} = {val3B - val3A}</p>
            <p>2. Divide by absolute initial value: {val3B - val3A} ÷ {Math.abs(val3A)} = {val3A !== 0 ? formatNum((val3B - val3A) / Math.abs(val3A)) : '0'}</p>
            <p>3. Multiply by 100: <span className="font-bold text-black">{formatNum(res3)}%</span></p>
          </div>
        </div>
      </div>
    </div>
  );
}
