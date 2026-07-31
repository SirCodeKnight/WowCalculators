import React, { useState } from 'react';

export default function ScientificCalculator() {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [isDegree, setIsDegree] = useState(true);

  const handleNum = (num: string) => {
    if (display === '0' || display === 'Error') {
      setDisplay(num);
    } else {
      setDisplay(display + num);
    }
  };

  const handleOp = (op: string) => {
    setEquation(display + ' ' + op + ' ');
    setDisplay('0');
  };

  const calculate = () => {
    try {
      // Basic safe eval for demonstration
      // In production, we'd use math.js or similar for complex eval
      const fullEq = equation + display;
      // Replaces visual operators with JS operators
      const safeEq = fullEq.replace(/×/g, '*').replace(/÷/g, '/');
      // eslint-disable-next-line no-new-func
      const result = new Function('return ' + safeEq)();
      
      let finalResult = String(result);
      if (finalResult.length > 12) finalResult = Number(result).toPrecision(12);
      
      setDisplay(finalResult);
      setEquation('');
    } catch (e) {
      setDisplay('Error');
      setEquation('');
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setEquation('');
  };

  const handleMathFunc = (funcName: string) => {
    try {
      let currentVal = parseFloat(display);
      let result = 0;
      
      // Handle degrees to radians if needed
      const rad = isDegree ? currentVal * (Math.PI / 180) : currentVal;

      switch(funcName) {
        case 'sin': result = Math.sin(rad); break;
        case 'cos': result = Math.cos(rad); break;
        case 'tan': result = Math.tan(rad); break;
        case 'sqrt': result = Math.sqrt(currentVal); break;
        case 'log': result = Math.log10(currentVal); break;
        case 'ln': result = Math.log(currentVal); break;
        case 'sq': result = Math.pow(currentVal, 2); break;
        case 'cube': result = Math.pow(currentVal, 3); break;
        case 'inv': result = 1 / currentVal; break;
      }
      
      let finalResult = String(result);
      if (finalResult.length > 12) finalResult = Number(result).toPrecision(12);
      setDisplay(finalResult);
    } catch (e) {
      setDisplay('Error');
    }
  };

  return (
    <div className="bg-[#4b6a9c] p-2 rounded shadow-md max-w-[480px] w-full border border-gray-400">
      <div className="bg-[#4b6a9c] px-4 py-2 text-right">
        <div className="text-white text-xs h-4">{equation}</div>
        <div className="text-white text-3xl font-bold bg-[#4b6a9c] outline-none text-right w-full">{display}</div>
      </div>
      
      <div className="bg-gray-100 p-2 mt-2">
        <div className="grid grid-cols-7 gap-1">
          {/* Row 1 */}
          <button onClick={() => handleMathFunc('sin')} className="bg-gradient-to-b from-gray-50 to-gray-200 border border-gray-300 rounded shadow-sm text-sm py-1 font-bold">sin</button>
          <button onClick={() => handleMathFunc('cos')} className="bg-gradient-to-b from-gray-50 to-gray-200 border border-gray-300 rounded shadow-sm text-sm py-1 font-bold">cos</button>
          <button onClick={() => handleMathFunc('tan')} className="bg-gradient-to-b from-gray-50 to-gray-200 border border-gray-300 rounded shadow-sm text-sm py-1 font-bold">tan</button>
          
          <div className="col-span-2 flex items-center justify-center text-xs gap-2">
            <label className="flex items-center gap-1 cursor-pointer">
              <input type="radio" name="angle" checked={isDegree} onChange={() => setIsDegree(true)} className="w-3 h-3" /> Deg
            </label>
            <label className="flex items-center gap-1 cursor-pointer">
              <input type="radio" name="angle" checked={!isDegree} onChange={() => setIsDegree(false)} className="w-3 h-3" /> Rad
            </label>
          </div>

          <button onClick={handleClear} className="bg-gradient-to-b from-gray-50 to-gray-200 border border-gray-300 rounded shadow-sm text-sm py-1 font-bold col-span-2">AC</button>
          
          {/* Row 2 */}
          <button className="bg-gradient-to-b from-gray-50 to-gray-200 border border-gray-300 rounded shadow-sm text-sm py-1 font-bold">sin⁻¹</button>
          <button className="bg-gradient-to-b from-gray-50 to-gray-200 border border-gray-300 rounded shadow-sm text-sm py-1 font-bold">cos⁻¹</button>
          <button className="bg-gradient-to-b from-gray-50 to-gray-200 border border-gray-300 rounded shadow-sm text-sm py-1 font-bold">tan⁻¹</button>
          <button onClick={() => setDisplay(String(Math.PI))} className="bg-gradient-to-b from-gray-50 to-gray-200 border border-gray-300 rounded shadow-sm text-sm py-1 font-bold">π</button>
          <button onClick={() => setDisplay(String(Math.E))} className="bg-gradient-to-b from-gray-50 to-gray-200 border border-gray-300 rounded shadow-sm text-sm py-1 font-bold">e</button>
          
          <button onClick={() => handleNum('7')} className="bg-gradient-to-b from-gray-300 to-gray-400 border border-gray-400 rounded shadow-sm text-sm py-1 font-bold">7</button>
          <button onClick={() => handleNum('8')} className="bg-gradient-to-b from-gray-300 to-gray-400 border border-gray-400 rounded shadow-sm text-sm py-1 font-bold">8</button>
          
          {/* Row 3 */}
          <button className="bg-gradient-to-b from-gray-50 to-gray-200 border border-gray-300 rounded shadow-sm text-sm py-1 font-bold">xʸ</button>
          <button onClick={() => handleMathFunc('cube')} className="bg-gradient-to-b from-gray-50 to-gray-200 border border-gray-300 rounded shadow-sm text-sm py-1 font-bold">x³</button>
          <button onClick={() => handleMathFunc('sq')} className="bg-gradient-to-b from-gray-50 to-gray-200 border border-gray-300 rounded shadow-sm text-sm py-1 font-bold">x²</button>
          <button className="bg-gradient-to-b from-gray-50 to-gray-200 border border-gray-300 rounded shadow-sm text-sm py-1 font-bold">eˣ</button>
          <button className="bg-gradient-to-b from-gray-50 to-gray-200 border border-gray-300 rounded shadow-sm text-sm py-1 font-bold">10ˣ</button>
          
          <button onClick={() => handleNum('9')} className="bg-gradient-to-b from-gray-300 to-gray-400 border border-gray-400 rounded shadow-sm text-sm py-1 font-bold">9</button>
          <button onClick={() => handleOp('/')} className="bg-gradient-to-b from-gray-50 to-gray-200 border border-gray-300 rounded shadow-sm text-sm py-1 font-bold">÷</button>
          
          {/* Row 4 */}
          <button onClick={() => handleMathFunc('sqrt')} className="bg-gradient-to-b from-gray-50 to-gray-200 border border-gray-300 rounded shadow-sm text-sm py-1 font-bold">√</button>
          <button className="bg-gradient-to-b from-gray-50 to-gray-200 border border-gray-300 rounded shadow-sm text-sm py-1 font-bold">³√</button>
          <button className="bg-gradient-to-b from-gray-50 to-gray-200 border border-gray-300 rounded shadow-sm text-sm py-1 font-bold">ʸ√</button>
          <button onClick={() => handleMathFunc('ln')} className="bg-gradient-to-b from-gray-50 to-gray-200 border border-gray-300 rounded shadow-sm text-sm py-1 font-bold">ln</button>
          <button onClick={() => handleMathFunc('log')} className="bg-gradient-to-b from-gray-50 to-gray-200 border border-gray-300 rounded shadow-sm text-sm py-1 font-bold">log</button>

          <button onClick={() => handleNum('4')} className="bg-gradient-to-b from-gray-300 to-gray-400 border border-gray-400 rounded shadow-sm text-sm py-1 font-bold">4</button>
          <button onClick={() => handleNum('5')} className="bg-gradient-to-b from-gray-300 to-gray-400 border border-gray-400 rounded shadow-sm text-sm py-1 font-bold">5</button>
          
          {/* Row 5 */}
          <button className="bg-gradient-to-b from-gray-50 to-gray-200 border border-gray-300 rounded shadow-sm text-sm py-1 font-bold">(</button>
          <button className="bg-gradient-to-b from-gray-50 to-gray-200 border border-gray-300 rounded shadow-sm text-sm py-1 font-bold">)</button>
          <button onClick={() => handleMathFunc('inv')} className="bg-gradient-to-b from-gray-50 to-gray-200 border border-gray-300 rounded shadow-sm text-sm py-1 font-bold">1/x</button>
          <button className="bg-gradient-to-b from-gray-50 to-gray-200 border border-gray-300 rounded shadow-sm text-sm py-1 font-bold">%</button>
          <button className="bg-gradient-to-b from-gray-50 to-gray-200 border border-gray-300 rounded shadow-sm text-sm py-1 font-bold">n!</button>
          
          <button onClick={() => handleNum('6')} className="bg-gradient-to-b from-gray-300 to-gray-400 border border-gray-400 rounded shadow-sm text-sm py-1 font-bold">6</button>
          <button onClick={() => handleOp('*')} className="bg-gradient-to-b from-gray-50 to-gray-200 border border-gray-300 rounded shadow-sm text-sm py-1 font-bold">×</button>

          {/* Row 6 */}
          <button onClick={() => handleNum('1')} className="bg-gradient-to-b from-gray-300 to-gray-400 border border-gray-400 rounded shadow-sm text-sm py-1 font-bold col-start-6">1</button>
          <button onClick={() => handleNum('2')} className="bg-gradient-to-b from-gray-300 to-gray-400 border border-gray-400 rounded shadow-sm text-sm py-1 font-bold">2</button>
          
          {/* Row 7 */}
          <button onClick={() => handleNum('3')} className="bg-gradient-to-b from-gray-300 to-gray-400 border border-gray-400 rounded shadow-sm text-sm py-1 font-bold col-start-6">3</button>
          <button onClick={() => handleOp('-')} className="bg-gradient-to-b from-gray-50 to-gray-200 border border-gray-300 rounded shadow-sm text-sm py-1 font-bold">-</button>

          {/* Row 8 */}
          <button onClick={() => handleNum('0')} className="bg-gradient-to-b from-gray-300 to-gray-400 border border-gray-400 rounded shadow-sm text-sm py-1 font-bold col-start-6">0</button>
          <button onClick={() => handleNum('.')} className="bg-gradient-to-b from-gray-50 to-gray-200 border border-gray-300 rounded shadow-sm text-sm py-1 font-bold">.</button>
          
          {/* Row 9 */}
          <button onClick={() => handleOp('+')} className="bg-gradient-to-b from-gray-50 to-gray-200 border border-gray-300 rounded shadow-sm text-sm py-1 font-bold col-start-6">+</button>
          <button onClick={calculate} className="bg-[#4b6a9c] text-white border border-[#3b5580] rounded shadow-sm text-sm py-1 font-bold">=</button>
        </div>
      </div>
    </div>
  );
}
