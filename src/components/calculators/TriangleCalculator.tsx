import React, { useState, useEffect } from 'react';
import { Triangle, BookOpen, AlertCircle, Info } from 'lucide-react';

type Mode = 'SSS' | 'SAS' | 'ASA' | 'AAS' | 'SSA';

export default function TriangleCalculator() {
  const [mode, setMode] = useState<Mode>('SSS');
  
  const [sideA, setSideA] = useState<string>('3');
  const [sideB, setSideB] = useState<string>('4');
  const [sideC, setSideC] = useState<string>('5');
  
  const [angleA, setAngleA] = useState<string>('');
  const [angleB, setAngleB] = useState<string>('');
  const [angleC, setAngleC] = useState<string>('');

  const [results, setResults] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  // Math helpers
  const toRad = (deg: number) => deg * (Math.PI / 180);
  const toDeg = (rad: number) => rad * (180 / Math.PI);
  const round = (num: number) => Math.round(num * 1000) / 1000;

  useEffect(() => {
    // Reset inputs when mode changes to prevent confusing state
    setSideA(''); setSideB(''); setSideC('');
    setAngleA(''); setAngleB(''); setAngleC('');
    setResults(null);
    setError(null);
    
    // Set some defaults based on mode to help user
    if (mode === 'SSS') { setSideA('3'); setSideB('4'); setSideC('5'); }
    if (mode === 'SAS') { setSideA('3'); setAngleC('90'); setSideB('4'); }
    if (mode === 'ASA') { setAngleA('45'); setSideC('5'); setAngleB('45'); }
    if (mode === 'AAS') { setAngleA('30'); setAngleB('60'); setSideA('4'); }
  }, [mode]);

  useEffect(() => {
    calculate();
  }, [mode, sideA, sideB, sideC, angleA, angleB, angleC]);

  const calculate = () => {
    setError(null);
    setResults(null);

    let a = parseFloat(sideA) || 0;
    let b = parseFloat(sideB) || 0;
    let c = parseFloat(sideC) || 0;
    let A = parseFloat(angleA) || 0;
    let B = parseFloat(angleB) || 0;
    let C = parseFloat(angleC) || 0;

    try {
      let methodUsed = '';

      if (mode === 'SSS') {
        if (a <= 0 || b <= 0 || c <= 0) return;
        if (a + b <= c || a + c <= b || b + c <= a) {
          setError("Triangle Inequality Theorem Violation: The sum of any two sides must be greater than the third side.");
          return;
        }
        methodUsed = 'Law of Cosines';
        A = toDeg(Math.acos((b*b + c*c - a*a) / (2*b*c)));
        B = toDeg(Math.acos((a*a + c*c - b*b) / (2*a*c)));
        C = 180 - A - B;
      } 
      else if (mode === 'SAS') {
        if (a <= 0 || b <= 0 || C <= 0 || C >= 180) return;
        methodUsed = 'Law of Cosines';
        c = Math.sqrt(a*a + b*b - 2*a*b*Math.cos(toRad(C)));
        A = toDeg(Math.acos((b*b + c*c - a*a) / (2*b*c)));
        B = 180 - A - C;
      }
      else if (mode === 'ASA') {
        if (c <= 0 || A <= 0 || B <= 0) return;
        if (A + B >= 180) {
          setError("The sum of angles must be less than 180°.");
          return;
        }
        methodUsed = 'Law of Sines';
        C = 180 - A - B;
        a = (c * Math.sin(toRad(A))) / Math.sin(toRad(C));
        b = (c * Math.sin(toRad(B))) / Math.sin(toRad(C));
      }
      else if (mode === 'AAS') {
        if (a <= 0 || A <= 0 || B <= 0) return;
        if (A + B >= 180) {
          setError("The sum of angles must be less than 180°.");
          return;
        }
        methodUsed = 'Law of Sines';
        C = 180 - A - B;
        c = (a * Math.sin(toRad(C))) / Math.sin(toRad(A));
        b = (a * Math.sin(toRad(B))) / Math.sin(toRad(A));
      }
      else if (mode === 'SSA') {
         // SSA is ambiguous, simplifying for this calculator by just picking the first valid case if it exists
         if (a <= 0 || b <= 0 || A <= 0 || A >= 180) return;
         methodUsed = 'Law of Sines (Ambiguous Case)';
         
         const sinB = (b * Math.sin(toRad(A))) / a;
         if (sinB > 1) {
             setError("No valid triangle exists for these inputs (sin(B) > 1).");
             return;
         }
         
         B = toDeg(Math.asin(sinB));
         C = 180 - A - B;
         if (C <= 0) {
             setError("No valid triangle exists.");
             return;
         }
         c = (a * Math.sin(toRad(C))) / Math.sin(toRad(A));
      }

      // Calculate properties
      const perimeter = a + b + c;
      const s = perimeter / 2;
      const area = Math.sqrt(s * (s - a) * (s - b) * (s - c)); // Heron's Formula
      
      let type = '';
      if (Math.abs(A-90)<0.1 || Math.abs(B-90)<0.1 || Math.abs(C-90)<0.1) type = 'Right Triangle';
      else if (A>90 || B>90 || C>90) type = 'Obtuse Triangle';
      else type = 'Acute Triangle';

      if (Math.abs(a-b)<0.1 && Math.abs(b-c)<0.1) type = 'Equilateral Triangle';
      else if (Math.abs(a-b)<0.1 || Math.abs(b-c)<0.1 || Math.abs(a-c)<0.1) type = `Isosceles ${type}`;
      else type = `Scalene ${type}`;

      setResults({
        a: round(a), b: round(b), c: round(c),
        A: round(A), B: round(B), C: round(C),
        area: round(area),
        perimeter: round(perimeter),
        type,
        methodUsed
      });

    } catch (err) {
      setError("Calculation error. Please check your inputs.");
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      
      {/* Modes */}
      <div className="flex flex-wrap bg-gray-100 p-1 rounded-xl w-full mx-auto gap-1">
        {(['SSS', 'SAS', 'ASA', 'AAS', 'SSA'] as Mode[]).map(m => (
          <button 
            key={m}
            className={`flex-1 py-3 px-2 rounded-lg text-sm font-bold transition-colors ${mode === m ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
            onClick={() => setMode(m)}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Input Form */}
        <div className="lg:col-span-5 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200">
          
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-6 border-b pb-4">
            <BookOpen className="w-6 h-6 text-indigo-500" /> Enter Knowns
          </h2>
          
          <div className="grid grid-cols-2 gap-6">
            
            <div className="space-y-4">
              <h3 className="font-bold text-indigo-700 border-b border-indigo-100 pb-2">Sides</h3>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Side a</label>
                <input type="number" className="block w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 font-bold bg-gray-50 disabled:opacity-50" value={sideA} onChange={(e) => setSideA(e.target.value)} disabled={mode === 'ASA'} />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Side b</label>
                <input type="number" className="block w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 font-bold bg-gray-50 disabled:opacity-50" value={sideB} onChange={(e) => setSideB(e.target.value)} disabled={mode === 'ASA' || mode === 'AAS'} />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Side c</label>
                <input type="number" className="block w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 font-bold bg-gray-50 disabled:opacity-50" value={sideC} onChange={(e) => setSideC(e.target.value)} disabled={mode === 'SAS' || mode === 'AAS' || mode === 'SSA'} />
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-bold text-rose-700 border-b border-rose-100 pb-2">Angles (Deg)</h3>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Angle A</label>
                <input type="number" className="block w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:ring-rose-500 focus:border-rose-500 font-bold bg-gray-50 disabled:opacity-50" value={angleA} onChange={(e) => setAngleA(e.target.value)} disabled={mode === 'SSS' || mode === 'SAS'} />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Angle B</label>
                <input type="number" className="block w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:ring-rose-500 focus:border-rose-500 font-bold bg-gray-50 disabled:opacity-50" value={angleB} onChange={(e) => setAngleB(e.target.value)} disabled={mode === 'SSS' || mode === 'SAS' || mode === 'SSA'} />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Angle C</label>
                <input type="number" className="block w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:ring-rose-500 focus:border-rose-500 font-bold bg-gray-50 disabled:opacity-50" value={angleC} onChange={(e) => setAngleC(e.target.value)} disabled={mode === 'SSS' || mode === 'AAS' || mode === 'SSA'} />
              </div>
            </div>

          </div>

          <div className="mt-6 bg-blue-50 p-4 rounded-xl border border-blue-100 flex gap-3 text-sm text-blue-800">
            <Info className="w-5 h-5 flex-shrink-0" />
            <p><strong>{mode} Mode:</strong> Enter the known values based on your selection. The calculator will automatically solve for the rest using trigonometry.</p>
          </div>

          {error && (
            <div className="mt-4 bg-red-50 p-4 rounded-xl border border-red-100 flex gap-3 text-sm text-red-800 font-medium">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <p>{error}</p>
            </div>
          )}

        </div>

        {/* Results Box */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {results ? (
            <>
              <div className="bg-gray-900 p-8 rounded-3xl text-white shadow-lg relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
                 <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
                   <Triangle className="w-64 h-64 text-indigo-400" />
                 </div>
                 
                 <div className="relative z-10 text-left w-full md:w-1/2">
                   <p className="text-indigo-300 font-bold uppercase tracking-wider text-xs mb-1">Solved</p>
                   <div className="text-3xl font-black mb-4">{results.type}</div>
                   
                   <div className="grid grid-cols-2 gap-4">
                     <div>
                       <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Area</p>
                       <p className="text-xl font-bold">{results.area}</p>
                     </div>
                     <div>
                       <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Perimeter</p>
                       <p className="text-xl font-bold">{results.perimeter}</p>
                     </div>
                   </div>
                 </div>

                 <div className="relative z-10 bg-black/30 p-6 rounded-2xl border border-white/10 w-full md:w-1/2">
                    <p className="text-indigo-300 font-bold uppercase tracking-wider text-xs mb-2">Math Used</p>
                    <p className="font-medium text-sm text-gray-300 mb-4">{results.methodUsed}</p>
                    <div className="flex items-center gap-2 text-xs font-mono text-gray-400">
                      <Triangle className="w-3 h-3" fill="currentColor" /> Heron's Formula (Area)
                    </div>
                 </div>
              </div>

              <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm">
                 <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2 border-b pb-4">
                   <Triangle className="w-5 h-5 text-indigo-500" /> Complete Breakdown
                 </h3>
                 
                 <div className="grid grid-cols-2 gap-8">
                   <div className="space-y-4">
                     <h4 className="font-bold text-indigo-600 uppercase tracking-wider text-xs">Sides</h4>
                     <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                       <span className="text-gray-500 font-medium">Side a</span>
                       <span className="font-bold text-lg">{results.a}</span>
                     </div>
                     <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                       <span className="text-gray-500 font-medium">Side b</span>
                       <span className="font-bold text-lg">{results.b}</span>
                     </div>
                     <div className="flex justify-between items-center">
                       <span className="text-gray-500 font-medium">Side c</span>
                       <span className="font-bold text-lg">{results.c}</span>
                     </div>
                   </div>
                   
                   <div className="space-y-4">
                     <h4 className="font-bold text-rose-600 uppercase tracking-wider text-xs">Angles (Degrees)</h4>
                     <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                       <span className="text-gray-500 font-medium">Angle A</span>
                       <span className="font-bold text-lg">{results.A}°</span>
                     </div>
                     <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                       <span className="text-gray-500 font-medium">Angle B</span>
                       <span className="font-bold text-lg">{results.B}°</span>
                     </div>
                     <div className="flex justify-between items-center">
                       <span className="text-gray-500 font-medium">Angle C</span>
                       <span className="font-bold text-lg">{results.C}°</span>
                     </div>
                   </div>
                 </div>

              </div>
            </>
          ) : (
            <div className="border-2 border-dashed border-gray-200 rounded-3xl flex flex-col items-center justify-center text-gray-400 p-8 text-center min-h-[400px]">
               <Triangle className="w-16 h-16 mb-4 opacity-50" />
               <p className="font-medium text-lg">Enter known values to solve the triangle</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
