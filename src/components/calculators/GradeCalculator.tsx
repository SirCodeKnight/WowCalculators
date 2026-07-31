import React, { useState, useEffect } from 'react';
import { Target, Calculator, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function GradeCalculator() {
  const [currentGrade, setCurrentGrade] = useState<string>('85');
  const [targetGrade, setTargetGrade] = useState<string>('90');
  const [examWeight, setExamWeight] = useState<string>('20');
  
  const [neededScore, setNeededScore] = useState<number | null>(null);
  const [status, setStatus] = useState<'easy' | 'doable' | 'hard' | 'impossible'>('doable');

  useEffect(() => {
    calculate();
  }, [currentGrade, targetGrade, examWeight]);

  const calculate = () => {
    const current = parseFloat(currentGrade);
    const target = parseFloat(targetGrade);
    const weight = parseFloat(examWeight);

    if (isNaN(current) || isNaN(target) || isNaN(weight) || weight <= 0 || weight >= 100) {
      setNeededScore(null);
      return;
    }

    // Formula: Required = (Target - Current * (1 - Weight)) / Weight
    // Note: weight must be a decimal
    const w = weight / 100;
    const req = (target - current * (1 - w)) / w;
    
    setNeededScore(req);

    if (req > 100) {
      setStatus('impossible');
    } else if (req > 90) {
      setStatus('hard');
    } else if (req > 70) {
      setStatus('doable');
    } else {
      setStatus('easy');
    }
  };

  const getStatusColor = () => {
    switch(status) {
      case 'easy': return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'doable': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'hard': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'impossible': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100';
    }
  };

  const getMessage = () => {
    switch(status) {
      case 'easy': return "You've got this in the bag! Keep up the good work.";
      case 'doable': return "Very achievable. Study hard and you'll hit your goal.";
      case 'hard': return "It's going to be tough, but it is mathematically possible. Time to grind.";
      case 'impossible': return "Mathematically impossible without extra credit. You might want to adjust your target.";
      default: return "";
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      <div className="bg-white p-6 md:p-10 rounded-3xl shadow-lg border border-gray-200 relative overflow-hidden">
        
        <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
          <Target className="w-64 h-64" />
        </div>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12">
          
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2 mb-8">
              <Calculator className="w-6 h-6 text-pink-600" /> Final Exam Target
            </h2>

            <div>
              <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">1. Your Current Grade (%)</label>
              <input 
                type="number" 
                className="block w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-pink-500 focus:border-pink-500 font-extrabold text-2xl text-center bg-gray-50" 
                value={currentGrade} 
                onChange={(e) => setCurrentGrade(e.target.value)} 
                placeholder="e.g. 85"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">2. Desired Class Grade (%)</label>
              <input 
                type="number" 
                className="block w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-pink-500 focus:border-pink-500 font-extrabold text-2xl text-center bg-gray-50" 
                value={targetGrade} 
                onChange={(e) => setTargetGrade(e.target.value)} 
                placeholder="e.g. 90"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">3. Final Exam Weight (%)</label>
              <input 
                type="number" 
                className="block w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-pink-500 focus:border-pink-500 font-extrabold text-2xl text-center bg-gray-50" 
                value={examWeight} 
                onChange={(e) => setExamWeight(e.target.value)} 
                placeholder="e.g. 20"
              />
              <p className="text-xs text-gray-500 mt-2 text-center">How much of your final grade is this test worth?</p>
            </div>
          </div>

          <div className="flex flex-col justify-center items-center h-full">
            
            {neededScore !== null ? (
              <div className="w-full text-center animate-in zoom-in-95 duration-500">
                <p className="text-gray-500 font-bold uppercase tracking-widest text-sm mb-4">You need to score at least</p>
                
                <div className="text-[120px] leading-none font-black text-gray-900 tracking-tighter mb-6 relative inline-block">
                  {neededScore.toFixed(1)}
                  <span className="text-5xl absolute top-4 -right-12">%</span>
                </div>

                <div className={`p-4 rounded-xl border-2 flex items-center justify-center gap-3 ${getStatusColor()}`}>
                  {status === 'impossible' ? <AlertTriangle className="w-6 h-6" /> : <CheckCircle2 className="w-6 h-6" />}
                  <span className="font-bold">{getMessage()}</span>
                </div>
              </div>
            ) : (
              <div className="text-center text-gray-400 p-8 border-2 border-dashed border-gray-200 rounded-3xl w-full">
                <Calculator className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="font-medium">Enter your grades on the left to see what you need on the final.</p>
              </div>
            )}

          </div>

        </div>
      </div>
    </div>
  );
}
