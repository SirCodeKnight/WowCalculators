import React, { useState } from 'react';

// Math Utilities
const gcd = (a: number, b: number): number => b === 0 ? Math.abs(a) : gcd(b, a % b);
const lcm = (a: number, b: number): number => Math.abs(a * b) / gcd(a, b);

interface Fraction {
  w: number; // whole
  n: number; // numerator
  d: number; // denominator
}

export default function FractionCalculator() {
  const [f1, setF1] = useState<Fraction>({ w: 0, n: 1, d: 2 });
  const [f2, setF2] = useState<Fraction>({ w: 0, n: 1, d: 4 });
  const [operator, setOperator] = useState<'+' | '-' | '*' | '/'>('+');

  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    // 1. Convert to improper fractions
    const imp1 = { n: (f1.w * f1.d) + f1.n, d: f1.d };
    const imp2 = { n: (f2.w * f2.d) + f2.n, d: f2.d };

    let resN = 0;
    let resD = 1;
    let steps = [];

    steps.push(`First, we convert any mixed numbers to improper fractions:`);
    steps.push(`Fraction 1: (${f1.w} × ${f1.d}) + ${f1.n} / ${f1.d} = **${imp1.n}/${imp1.d}**`);
    steps.push(`Fraction 2: (${f2.w} × ${f2.d}) + ${f2.n} / ${f2.d} = **${imp2.n}/${imp2.d}**`);

    if (operator === '+') {
      resD = lcm(imp1.d, imp2.d);
      steps.push(`\nTo add fractions, we need a common denominator. The Least Common Multiple (LCM) of ${imp1.d} and ${imp2.d} is **${resD}**.`);
      
      const adjN1 = imp1.n * (resD / imp1.d);
      const adjN2 = imp2.n * (resD / imp2.d);
      steps.push(`Adjust numerators: (${imp1.n} × ${resD/imp1.d}) = ${adjN1} and (${imp2.n} × ${resD/imp2.d}) = ${adjN2}`);
      
      resN = adjN1 + adjN2;
      steps.push(`Add the numerators: ${adjN1} + ${adjN2} = **${resN}**`);

    } else if (operator === '-') {
      resD = lcm(imp1.d, imp2.d);
      steps.push(`\nTo subtract fractions, we need a common denominator. The Least Common Multiple (LCM) of ${imp1.d} and ${imp2.d} is **${resD}**.`);
      
      const adjN1 = imp1.n * (resD / imp1.d);
      const adjN2 = imp2.n * (resD / imp2.d);
      steps.push(`Adjust numerators: (${imp1.n} × ${resD/imp1.d}) = ${adjN1} and (${imp2.n} × ${resD/imp2.d}) = ${adjN2}`);
      
      resN = adjN1 - adjN2;
      steps.push(`Subtract the numerators: ${adjN1} - ${adjN2} = **${resN}**`);

    } else if (operator === '*') {
      steps.push(`\nTo multiply, we simply multiply the numerators together and denominators together.`);
      resN = imp1.n * imp2.n;
      resD = imp1.d * imp2.d;
      steps.push(`Numerators: ${imp1.n} × ${imp2.n} = **${resN}**`);
      steps.push(`Denominators: ${imp1.d} × ${imp2.d} = **${resD}**`);

    } else if (operator === '/') {
      steps.push(`\nTo divide, we multiply the first fraction by the reciprocal (flipped version) of the second fraction.`);
      steps.push(`Reciprocal of ${imp2.n}/${imp2.d} is **${imp2.d}/${imp2.n}**`);
      resN = imp1.n * imp2.d;
      resD = imp1.d * imp2.n;
      steps.push(`Numerators: ${imp1.n} × ${imp2.d} = **${resN}**`);
      steps.push(`Denominators: ${imp1.d} × ${imp2.n} = **${resD}**`);
    }

    steps.push(`\nResulting Fraction: **${resN}/${resD}**`);

    // Simplify
    const divisor = gcd(resN, resD);
    let finalN = resN / divisor;
    let finalD = resD / divisor;
    
    if (divisor > 1) {
      steps.push(`\nWe can simplify this fraction by dividing the numerator and denominator by their Greatest Common Divisor (GCD), which is ${divisor}.`);
      steps.push(`${resN} ÷ ${divisor} = ${finalN}`);
      steps.push(`${resD} ÷ ${divisor} = ${finalD}`);
      steps.push(`Simplified Fraction: **${finalN}/${finalD}**`);
    }

    // Convert back to mixed if necessary
    let finalW = 0;
    if (Math.abs(finalN) >= finalD && finalD !== 0) {
      finalW = Math.floor(finalN / finalD);
      finalN = finalN % finalD;
      
      if (finalN !== 0) {
        steps.push(`\nSince the numerator is larger than the denominator, we convert it to a mixed number:`);
        steps.push(`**${finalW} ${finalN}/${finalD}**`);
      } else {
        steps.push(`\nThis simplifies perfectly to the whole number: **${finalW}**`);
      }
    }

    setResult({ w: finalW, n: finalN, d: finalD, rawN: resN / divisor, rawD: resD / divisor, steps });
  };

  const renderInput = (f: Fraction, setF: (val: Fraction) => void, label: string) => (
    <div className="flex flex-col items-center">
      <div className="text-sm text-gray-500 font-medium mb-2">{label}</div>
      <div className="flex items-center gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
        {/* Whole Number */}
        <input 
          type="number" min="0" 
          className="w-16 h-16 text-center text-2xl font-bold border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
          value={f.w === 0 ? '' : f.w} 
          onChange={(e) => setF({ ...f, w: parseInt(e.target.value) || 0 })}
          placeholder="0"
        />
        
        {/* Fraction Stack */}
        <div className="flex flex-col gap-1 items-center">
          <input 
            type="number" min="0" 
            className="w-12 h-10 text-center text-lg font-bold border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
            value={f.n === 0 && f.d === 0 ? '' : f.n} 
            onChange={(e) => setF({ ...f, n: parseInt(e.target.value) || 0 })}
          />
          <div className="w-16 h-1 bg-gray-400 rounded-full"></div>
          <input 
            type="number" min="1" 
            className="w-12 h-10 text-center text-lg font-bold border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
            value={f.d === 0 ? '' : f.d} 
            onChange={(e) => setF({ ...f, d: parseInt(e.target.value) || 1 })}
          />
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      <div className="bg-gray-50 p-6 md:p-8 rounded-3xl border border-gray-200 shadow-inner">
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8">
          
          {renderInput(f1, setF1, "Fraction 1")}

          <div className="flex flex-col gap-2">
            <select 
              className="appearance-none bg-white text-3xl font-extrabold text-blue-600 px-6 py-4 rounded-xl shadow-md cursor-pointer border border-blue-200 focus:outline-none"
              value={operator}
              onChange={(e) => setOperator(e.target.value as any)}
            >
              <option value="+">+</option>
              <option value="-">-</option>
              <option value="*">×</option>
              <option value="/">÷</option>
            </select>
          </div>

          {renderInput(f2, setF2, "Fraction 2")}

        </div>

        <div className="mt-10 text-center">
          <button 
            onClick={calculate}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xl px-12 py-4 rounded-full shadow-lg transition-transform active:scale-95"
          >
            Calculate
          </button>
        </div>
      </div>

      {result && (
        <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-200 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h2 className="text-2xl font-extrabold text-center text-gray-900 mb-8 border-b pb-4">Final Answer</h2>
          
          <div className="flex items-center justify-center gap-6 mb-10">
            {/* Visual Final Result */}
            {result.w > 0 && <span className="text-6xl font-extrabold text-gray-900">{result.w}</span>}
            {result.n > 0 && (
              <div className="flex flex-col gap-2 items-center">
                <span className="text-4xl font-bold text-gray-900">{result.n}</span>
                <div className="w-16 h-2 bg-gray-900 rounded-full"></div>
                <span className="text-4xl font-bold text-gray-900">{result.d}</span>
              </div>
            )}
            {result.w === 0 && result.n === 0 && <span className="text-6xl font-extrabold text-gray-900">0</span>}
          </div>

          <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
            <h3 className="font-bold text-blue-900 mb-4 text-lg">Step-by-Step Breakdown</h3>
            <div className="space-y-3 text-blue-800">
              {result.steps.map((step: string, i: number) => {
                // simple markdown bolding for the UI
                const formattedStep = step.split('**').map((part, index) => 
                  index % 2 === 1 ? <strong key={index}>{part}</strong> : part
                );
                return <p key={i} className="leading-relaxed">{formattedStep}</p>;
              })}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
