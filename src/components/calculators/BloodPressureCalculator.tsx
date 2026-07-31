import React, { useState } from 'react';
import { Activity, Heart, Info } from 'lucide-react';

type BPCategory = {
  label: string;
  color: string;
  bg: string;
  border: string;
  advice: string;
};

const categories: BPCategory[] = [
  { label: 'Normal', color: 'text-emerald-700', bg: 'bg-emerald-50', border: 'border-emerald-200', advice: 'Excellent! Maintain a healthy lifestyle with regular exercise and a balanced diet.' },
  { label: 'Elevated', color: 'text-yellow-700', bg: 'bg-yellow-50', border: 'border-yellow-200', advice: 'Your blood pressure is slightly above normal. Lifestyle changes like reducing sodium and increasing physical activity can help bring it back to normal.' },
  { label: 'High Blood Pressure Stage 1', color: 'text-orange-700', bg: 'bg-orange-50', border: 'border-orange-200', advice: 'Stage 1 hypertension. Your doctor may recommend lifestyle changes or medication. Monitor your BP regularly.' },
  { label: 'High Blood Pressure Stage 2', color: 'text-rose-700', bg: 'bg-rose-50', border: 'border-rose-200', advice: 'Stage 2 hypertension requires a medical consultation soon. A combination of medication and lifestyle changes is usually needed.' },
  { label: 'Hypertensive Crisis', color: 'text-red-900', bg: 'bg-red-100', border: 'border-red-400', advice: 'SEEK IMMEDIATE MEDICAL CARE. Readings this high can cause stroke, heart attack, or organ damage.' },
  { label: 'Low Blood Pressure (Hypotension)', color: 'text-sky-700', bg: 'bg-sky-50', border: 'border-sky-200', advice: 'Low blood pressure. If you experience dizziness, fainting, or nausea, consult your doctor.' },
];

function classify(systolic: number, diastolic: number): BPCategory {
  if (systolic < 90 || diastolic < 60) return categories[5]; // Low
  if (systolic >= 180 || diastolic >= 120) return categories[4]; // Crisis
  if (systolic >= 140 || diastolic >= 90) return categories[3]; // Stage 2
  if (systolic >= 130 || diastolic >= 80) return categories[2]; // Stage 1
  if (systolic >= 120 && diastolic < 80) return categories[1]; // Elevated
  return categories[0]; // Normal
}

const SYSTOLIC_NORMAL = { min: 90, max: 120 };
const DIASTOLIC_NORMAL = { min: 60, max: 80 };

export default function BloodPressureCalculator() {
  const [systolic, setSystolic] = useState<string>('120');
  const [diastolic, setDiastolic] = useState<string>('80');

  const sys = parseFloat(systolic) || 0;
  const dia = parseFloat(diastolic) || 0;

  const isValid = sys > 0 && dia > 0 && sys > dia;
  const category = isValid ? classify(sys, dia) : null;

  // Gauge percent (0–180 mmHg systolic scale)
  const sysPercent = Math.min(100, Math.max(0, ((sys - 60) / (200 - 60)) * 100));
  const diaPercent = Math.min(100, Math.max(0, ((dia - 40) / (130 - 40)) * 100));

  return (
    <div className="max-w-4xl mx-auto space-y-8">

      {/* Input */}
      <div className="bg-white p-6 md:p-10 rounded-3xl shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2 border-b pb-4 mb-8">
          <Heart className="w-6 h-6 text-rose-500" /> Blood Pressure Calculator
        </h2>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
          {/* Systolic */}
          <div className="text-center">
            <label className="block text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">Systolic (Top)</label>
            <div className="relative">
              <input
                type="number" min="60" max="250"
                className="w-40 h-40 text-5xl font-black text-gray-900 text-center border-4 border-rose-200 rounded-full focus:ring-rose-400 focus:border-rose-400 bg-rose-50 transition-all appearance-none"
                value={systolic}
                onChange={(e) => setSystolic(e.target.value)}
              />
            </div>
            <p className="text-xs text-gray-400 mt-2 font-medium">mmHg</p>
            <div className="w-full mt-3">
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="h-2 rounded-full bg-rose-400 transition-all duration-500" style={{ width: `${sysPercent}%` }}></div>
              </div>
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>60</span><span>Normal 90–120</span><span>200</span>
              </div>
            </div>
          </div>

          <div className="text-4xl font-black text-gray-300">/</div>

          {/* Diastolic */}
          <div className="text-center">
            <label className="block text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">Diastolic (Bottom)</label>
            <div className="relative">
              <input
                type="number" min="40" max="150"
                className="w-40 h-40 text-5xl font-black text-gray-900 text-center border-4 border-sky-200 rounded-full focus:ring-sky-400 focus:border-sky-400 bg-sky-50 transition-all appearance-none"
                value={diastolic}
                onChange={(e) => setDiastolic(e.target.value)}
              />
            </div>
            <p className="text-xs text-gray-400 mt-2 font-medium">mmHg</p>
            <div className="w-full mt-3">
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="h-2 rounded-full bg-sky-400 transition-all duration-500" style={{ width: `${diaPercent}%` }}></div>
              </div>
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>40</span><span>Normal 60–80</span><span>130</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Result */}
      {category && (
        <div className={`p-8 rounded-3xl border-2 ${category.bg} ${category.border} animate-in fade-in slide-in-from-bottom-4 duration-500`}>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <Activity className={`w-12 h-12 flex-shrink-0 ${category.color}`} />
            <div>
              <p className={`text-xs font-bold uppercase tracking-widest mb-1 ${category.color}`}>Classification</p>
              <h3 className={`text-3xl font-black ${category.color} mb-3`}>{category.label}</h3>
              <p className="text-gray-700 font-medium leading-relaxed">{category.advice}</p>
            </div>
          </div>
        </div>
      )}

      {/* Chart: BP Range Table */}
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200 overflow-x-auto">
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Info className="w-5 h-5 text-gray-400" /> Blood Pressure Categories (AHA Guidelines)
        </h3>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs font-bold text-gray-400 uppercase tracking-wider border-b">
              <th className="pb-3 pr-6">Category</th>
              <th className="pb-3 pr-6">Systolic</th>
              <th className="pb-3 pr-6">Diastolic</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            <tr className="py-3"><td className="py-3 pr-6 font-bold text-emerald-700">Normal</td><td className="pr-6">Less than 120</td><td>Less than 80</td></tr>
            <tr className="py-3"><td className="py-3 pr-6 font-bold text-yellow-700">Elevated</td><td className="pr-6">120–129</td><td>Less than 80</td></tr>
            <tr className="py-3"><td className="py-3 pr-6 font-bold text-orange-700">High Stage 1</td><td className="pr-6">130–139</td><td>80–89</td></tr>
            <tr className="py-3"><td className="py-3 pr-6 font-bold text-rose-700">High Stage 2</td><td className="pr-6">140 or higher</td><td>90 or higher</td></tr>
            <tr className="py-3"><td className="py-3 pr-6 font-bold text-red-900">Hypertensive Crisis</td><td className="pr-6">Over 180</td><td>Over 120</td></tr>
            <tr className="py-3"><td className="py-3 pr-6 font-bold text-sky-700">Low (Hypotension)</td><td className="pr-6">Below 90</td><td>Below 60</td></tr>
          </tbody>
        </table>
      </div>

    </div>
  );
}
