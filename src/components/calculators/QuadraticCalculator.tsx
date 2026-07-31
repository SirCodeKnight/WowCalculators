import React, { useState, useEffect } from 'react';
import { FunctionSquare, HelpCircle, List, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function QuadraticCalculator() {
  const [a, setA] = useState<string>('1');
  const [b, setB] = useState<string>('5');
  const [c, setC] = useState<string>('6');

  const [results, setResults] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [a, b, c]);

  const calculate = () => {
    const aVal = parseFloat(a);
    const bVal = parseFloat(b);
    const cVal = parseFloat(c);

    if (isNaN(aVal) || isNaN(bVal) || isNaN(cVal)) {
      setResults(null);
      return;
    }

    if (aVal === 0) {
      // Not a quadratic equation
      setResults({ notQuadratic: true });
      return;
    }

    const discriminant = (bVal * bVal) - (4 * aVal * cVal);
    const round = (num: number) => Math.round(num * 10000) / 10000;

    let roots = [];
    let type = '';
    let explanation = '';

    if (discriminant > 0) {
      type = 'Two Real Roots';
      explanation = 'Because the discriminant is positive, the parabola crosses the x-axis twice.';
      const root1 = (-bVal + Math.sqrt(discriminant)) / (2 * aVal);
      const root2 = (-bVal - Math.sqrt(discriminant)) / (2 * aVal);
      roots = [`x = ${round(root1)}`, `x = ${round(root2)}`];
    } else if (discriminant === 0) {
      type = 'One Real Root (Repeated)';
      explanation = 'Because the discriminant is exactly zero, the peak/valley of the parabola rests perfectly on the x-axis.';
      const root = -bVal / (2 * aVal);
      roots = [`x = ${round(root)}`];
    } else {
      type = 'Two Complex (Imaginary) Roots';
      explanation = 'Because the discriminant is negative, we must take the square root of a negative number. The parabola never crosses the x-axis.';
      const realPart = -bVal / (2 * aVal);
      const imaginaryPart = Math.sqrt(Math.abs(discriminant)) / (2 * aVal);
      
      const realStr = round(realPart) === 0 ? '' : `${round(realPart)}`;
      const imagStr = round(Math.abs(imaginaryPart)) === 1 ? 'i' : `${round(Math.abs(imaginaryPart))}i`;
      const separator1 = round(imaginaryPart) >= 0 ? (realStr ? ' + ' : '') : (realStr ? ' - ' : '-');
      const separator2 = round(imaginaryPart) < 0 ? (realStr ? ' + ' : '') : (realStr ? ' - ' : '-');

      roots = [
        `x = ${realStr}${separator1}${imagStr}`,
        `x = ${realStr}${separator2}${imagStr}`
      ];
    }

    setResults({
      notQuadratic: false,
      a: aVal, b: bVal, c: cVal,
      discriminant: round(discriminant),
      type,
      explanation,
      roots
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200 text-center">
        
        <h2 className="text-xl font-bold text-gray-900 flex items-center justify-center gap-2 mb-6">
          <FunctionSquare className="w-6 h-6 text-indigo-500" /> Quadratic Equation Solver
        </h2>

        {/* Equation Builder */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 text-2xl md:text-4xl font-serif text-gray-800 mb-8 bg-gray-50 p-6 rounded-2xl border-2 border-gray-100">
           
           <div className="flex items-center">
             <input type="number" className="w-20 md:w-24 bg-white border-2 border-indigo-200 rounded-xl px-2 py-2 text-center text-indigo-700 font-bold focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all" value={a} onChange={(e) => setA(e.target.value)} />
             <span className="ml-1 md:ml-2 italic">x<sup className="text-lg md:text-2xl">2</sup></span>
           </div>
           
           <span className="font-bold">+</span>
           
           <div className="flex items-center">
             <input type="number" className="w-20 md:w-24 bg-white border-2 border-indigo-200 rounded-xl px-2 py-2 text-center text-indigo-700 font-bold focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all" value={b} onChange={(e) => setB(e.target.value)} />
             <span className="ml-1 md:ml-2 italic">x</span>
           </div>
           
           <span className="font-bold">+</span>
           
           <div className="flex items-center">
             <input type="number" className="w-20 md:w-24 bg-white border-2 border-indigo-200 rounded-xl px-2 py-2 text-center text-indigo-700 font-bold focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all" value={c} onChange={(e) => setC(e.target.value)} />
           </div>

           <span className="font-bold text-gray-400 ml-2">= 0</span>
           
        </div>
      </div>

      {results && results.notQuadratic ? (
         <div className="bg-rose-50 p-6 rounded-2xl border border-rose-200 text-center text-rose-700 font-medium">
            Because 'a' is 0, this is a linear equation (not quadratic). Set 'a' to a non-zero value.
         </div>
      ) : results && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
           
           {/* Final Answer Box */}
           <div className="bg-gray-900 p-8 md:p-10 rounded-3xl text-white shadow-xl text-center">
              <p className="text-indigo-400 font-bold uppercase tracking-wider text-sm mb-4">Solution ({results.type})</p>
              <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 text-3xl md:text-5xl font-serif font-bold text-white tracking-wider">
                {results.roots.map((root: string, idx: number) => (
                  <div key={idx} className="bg-white/10 px-6 py-4 rounded-2xl border border-white/20 shadow-inner">
                    <span className="italic">x</span> = {root.replace('x = ', '')}
                  </div>
                ))}
              </div>
           </div>

           {/* Step by Step Breakdown */}
           <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2 mb-6 border-b pb-4">
                 <List className="w-5 h-5 text-indigo-500" /> Step-by-Step Breakdown
              </h3>
              
              <div className="space-y-8 font-serif text-lg text-gray-700">
                 
                 {/* Step 1 */}
                 <div className="flex gap-4 items-start">
                   <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold flex-shrink-0 mt-1 font-sans">1</div>
                   <div>
                     <p className="font-sans font-bold text-gray-900 mb-2">Identify a, b, and c</p>
                     <p className="bg-gray-50 p-4 rounded-xl border border-gray-100 italic">a = {results.a}, b = {results.b}, c = {results.c}</p>
                   </div>
                 </div>

                 {/* Step 2 */}
                 <div className="flex gap-4 items-start">
                   <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold flex-shrink-0 mt-1 font-sans">2</div>
                   <div className="w-full">
                     <p className="font-sans font-bold text-gray-900 mb-2">Plug into the Quadratic Formula</p>
                     
                     <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 flex flex-col items-center justify-center overflow-x-auto">
                        <div className="flex items-center italic">
                           <span className="mr-4">x =</span>
                           <div className="flex flex-col items-center">
                              <span className="border-b-2 border-gray-400 pb-2 mb-2 px-4 whitespace-nowrap">
                                -b ± √(b² - 4ac)
                              </span>
                              <span>2a</span>
                           </div>
                        </div>
                        
                        <div className="my-4"><ArrowRight className="w-4 h-4 text-gray-300" /></div>
                        
                        <div className="flex items-center italic">
                           <span className="mr-4">x =</span>
                           <div className="flex flex-col items-center">
                              <span className="border-b-2 border-gray-400 pb-2 mb-2 px-4 whitespace-nowrap">
                                -({results.b}) ± √(({results.b})² - 4({results.a})({results.c}))
                              </span>
                              <span>2({results.a})</span>
                           </div>
                        </div>
                     </div>
                   </div>
                 </div>

                 {/* Step 3 */}
                 <div className="flex gap-4 items-start">
                   <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold flex-shrink-0 mt-1 font-sans">3</div>
                   <div className="w-full">
                     <p className="font-sans font-bold text-gray-900 mb-2 flex items-center gap-2">Calculate the Discriminant (Δ)</p>
                     <p className="font-sans text-sm text-gray-500 mb-4">{results.explanation}</p>
                     <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 flex flex-col items-center justify-center">
                        <div className="italic mb-2">Δ = b² - 4ac</div>
                        <div className="italic mb-2">Δ = ({results.b})² - 4({results.a})({results.c})</div>
                        <div className="italic mb-2">Δ = {results.b * results.b} - ({4 * results.a * results.c})</div>
                        <div className="italic font-bold text-indigo-600 bg-indigo-50 px-4 py-2 rounded-lg border border-indigo-100">Δ = {results.discriminant}</div>
                     </div>
                   </div>
                 </div>

                 {/* Step 4 */}
                 <div className="flex gap-4 items-start">
                   <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold flex-shrink-0 mt-1 font-sans"><CheckCircle2 className="w-5 h-5"/></div>
                   <div className="w-full">
                     <p className="font-sans font-bold text-gray-900 mb-2">Solve for Final Roots</p>
                     <div className="bg-emerald-50 p-6 rounded-xl border border-emerald-100 flex flex-col items-center justify-center">
                        <div className="flex items-center italic mb-4">
                           <span className="mr-4">x =</span>
                           <div className="flex flex-col items-center">
                              <span className="border-b-2 border-gray-400 pb-2 mb-2 px-4 whitespace-nowrap text-emerald-900 font-bold">
                                {-results.b} ± √{results.discriminant}
                              </span>
                              <span className="text-emerald-900 font-bold">{2 * results.a}</span>
                           </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                           <div className="bg-white p-4 rounded-lg text-center shadow-sm border border-emerald-200">
                             <div className="text-sm font-sans font-bold text-gray-400 uppercase tracking-wider mb-2">Root 1 (+)</div>
                             <div className="font-bold text-emerald-700">{results.roots[0]}</div>
                           </div>
                           {results.roots.length > 1 && (
                             <div className="bg-white p-4 rounded-lg text-center shadow-sm border border-emerald-200">
                               <div className="text-sm font-sans font-bold text-gray-400 uppercase tracking-wider mb-2">Root 2 (-)</div>
                               <div className="font-bold text-emerald-700">{results.roots[1]}</div>
                             </div>
                           )}
                        </div>
                     </div>
                   </div>
                 </div>

              </div>
           </div>

        </div>
      )}

    </div>
  );
}
