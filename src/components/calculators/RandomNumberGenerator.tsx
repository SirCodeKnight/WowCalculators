import React, { useState, useEffect, useRef } from 'react';
import { Dices, Copy, CheckCircle2 } from 'lucide-react';

export default function RandomNumberGenerator() {
  const [min, setMin] = useState<number>(1);
  const [max, setMax] = useState<number>(100);
  const [count, setCount] = useState<number>(1);
  const [allowDupes, setAllowDupes] = useState<boolean>(true);
  const [sortResults, setSortResults] = useState<boolean>(false);

  const [results, setResults] = useState<number[]>([]);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const displayRef = useRef<HTMLDivElement>(null);

  const generate = () => {
    if (min >= max) {
      alert("Minimum must be less than maximum.");
      return;
    }
    
    const range = (max - min) + 1;
    if (!allowDupes && count > range) {
      alert(`Cannot generate ${count} unique numbers between ${min} and ${max}.`);
      return;
    }

    setIsGenerating(true);
    setCopied(false);
    
    // The "Slot Machine" effect
    let cycles = 0;
    const maxCycles = 15;
    
    const interval = setInterval(() => {
      const tempResults = [];
      for(let i=0; i<count; i++) {
        tempResults.push(Math.floor(Math.random() * range) + min);
      }
      setResults(tempResults);
      
      cycles++;
      if (cycles >= maxCycles) {
        clearInterval(interval);
        
        // Final generation with actual rules applied
        let finalResults: number[] = [];
        if (allowDupes) {
          for(let i=0; i<count; i++) {
            finalResults.push(Math.floor(Math.random() * range) + min);
          }
        } else {
          const pool = new Set<number>();
          while(pool.size < count) {
            pool.add(Math.floor(Math.random() * range) + min);
          }
          finalResults = Array.from(pool);
        }

        if (sortResults) {
          finalResults.sort((a, b) => a - b);
        }

        setResults(finalResults);
        setIsGenerating(false);
      }
    }, 50);
  };

  const copyToClipboard = () => {
    if (results.length > 0) {
      navigator.clipboard.writeText(results.join(', '));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200 grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Settings Panel */}
        <div className="md:col-span-5 space-y-6">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <Dices className="w-6 h-6 text-indigo-600" /> RNG Settings
          </h2>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Lower Limit</label>
              <input type="number" className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 font-bold" value={min} onChange={(e) => setMin(parseInt(e.target.value) || 0)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Upper Limit</label>
              <input type="number" className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 font-bold" value={max} onChange={(e) => setMax(parseInt(e.target.value) || 0)} />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">How many numbers?</label>
            <input type="number" min="1" max="1000" className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 font-bold" value={count} onChange={(e) => setCount(parseInt(e.target.value) || 1)} />
          </div>

          <div className="space-y-3 pt-4 border-t border-gray-100">
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className={`w-12 h-6 rounded-full p-1 transition-colors ${allowDupes ? 'bg-indigo-600' : 'bg-gray-300'}`}>
                <div className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform ${allowDupes ? 'translate-x-6' : 'translate-x-0'}`}></div>
              </div>
              <input type="checkbox" className="hidden" checked={allowDupes} onChange={() => setAllowDupes(!allowDupes)} />
              <span className="text-sm font-medium text-gray-700 group-hover:text-black">Allow Duplicates</span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer group">
              <div className={`w-12 h-6 rounded-full p-1 transition-colors ${sortResults ? 'bg-indigo-600' : 'bg-gray-300'}`}>
                <div className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform ${sortResults ? 'translate-x-6' : 'translate-x-0'}`}></div>
              </div>
              <input type="checkbox" className="hidden" checked={sortResults} onChange={() => setSortResults(!sortResults)} />
              <span className="text-sm font-medium text-gray-700 group-hover:text-black">Sort Results (Low to High)</span>
            </label>
          </div>

          <button 
            onClick={generate}
            disabled={isGenerating}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-bold text-lg px-6 py-4 rounded-xl shadow-md transition-all active:scale-95"
          >
            {isGenerating ? 'Generating...' : 'Generate Numbers'}
          </button>
        </div>

        {/* Display Panel */}
        <div className="md:col-span-7 bg-gray-900 rounded-2xl p-6 md:p-8 flex flex-col items-center justify-center relative overflow-hidden min-h-[300px]">
          
          {results.length === 0 ? (
            <div className="text-gray-600 text-center font-medium">
              <Dices className="w-16 h-16 mx-auto mb-4 opacity-50" />
              Click Generate to begin
            </div>
          ) : (
            <div className="w-full h-full flex flex-col">
              <div className="flex justify-end mb-4">
                <button 
                  onClick={copyToClipboard}
                  className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors bg-white/10 px-3 py-1.5 rounded-lg"
                >
                  {copied ? <CheckCircle2 className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
              
              <div 
                ref={displayRef}
                className={`flex-1 flex flex-wrap content-center justify-center gap-4 overflow-y-auto max-h-[400px] ${isGenerating ? 'blur-[2px] scale-105' : 'blur-0 scale-100'} transition-all duration-100`}
              >
                {results.map((num, i) => (
                  <div key={i} className={`bg-white/10 border border-white/20 text-white font-extrabold rounded-xl flex items-center justify-center shadow-lg ${results.length > 20 ? 'text-xl p-3' : results.length > 5 ? 'text-3xl p-5' : 'text-6xl p-8 min-w-[120px]'}`}>
                    {num}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
