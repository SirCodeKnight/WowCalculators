import React, { useState, useMemo } from 'react';
import { Grid } from 'lucide-react';

export default function MatrixCalculator() {
  const [a11, setA11] = useState(''); const [a12, setA12] = useState('');
  const [a21, setA21] = useState(''); const [a22, setA22] = useState('');
  
  const [b11, setB11] = useState(''); const [b12, setB12] = useState('');
  const [b21, setB21] = useState(''); const [b22, setB22] = useState('');

  const results = useMemo(() => {
    const parse = (v: string) => v === '' ? 0 : parseFloat(v);
    const A = [[parse(a11), parse(a12)], [parse(a21), parse(a22)]];
    const B = [[parse(b11), parse(b12)], [parse(b21), parse(b22)]];

    const add = [[A[0][0]+B[0][0], A[0][1]+B[0][1]], [A[1][0]+B[1][0], A[1][1]+B[1][1]]];
    const sub = [[A[0][0]-B[0][0], A[0][1]-B[0][1]], [A[1][0]-B[1][0], A[1][1]-B[1][1]]];
    const mul = [
      [(A[0][0]*B[0][0]) + (A[0][1]*B[1][0]), (A[0][0]*B[0][1]) + (A[0][1]*B[1][1])],
      [(A[1][0]*B[0][0]) + (A[1][1]*B[1][0]), (A[1][0]*B[0][1]) + (A[1][1]*B[1][1])]
    ];
    
    const detA = (A[0][0]*A[1][1]) - (A[0][1]*A[1][0]);
    const detB = (B[0][0]*B[1][1]) - (B[0][1]*B[1][0]);

    return { add, sub, mul, detA, detB };
  }, [a11, a12, a21, a22, b11, b12, b21, b22]);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Grid className="w-5 h-5 text-blue-600" /> 2x2 Matrix Calculator
          </h2>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Matrix A</label>
              <div className="grid grid-cols-2 gap-2 max-w-[200px]">
                <input type="number" className="p-2 border rounded text-center" value={a11} onChange={e=>setA11(e.target.value)} placeholder="a11"/>
                <input type="number" className="p-2 border rounded text-center" value={a12} onChange={e=>setA12(e.target.value)} placeholder="a12"/>
                <input type="number" className="p-2 border rounded text-center" value={a21} onChange={e=>setA21(e.target.value)} placeholder="a21"/>
                <input type="number" className="p-2 border rounded text-center" value={a22} onChange={e=>setA22(e.target.value)} placeholder="a22"/>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Matrix B</label>
              <div className="grid grid-cols-2 gap-2 max-w-[200px]">
                <input type="number" className="p-2 border rounded text-center" value={b11} onChange={e=>setB11(e.target.value)} placeholder="b11"/>
                <input type="number" className="p-2 border rounded text-center" value={b12} onChange={e=>setB12(e.target.value)} placeholder="b12"/>
                <input type="number" className="p-2 border rounded text-center" value={b21} onChange={e=>setB21(e.target.value)} placeholder="b21"/>
                <input type="number" className="p-2 border rounded text-center" value={b22} onChange={e=>setB22(e.target.value)} placeholder="b22"/>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-blue-600 text-white p-6 rounded-2xl flex flex-col shadow-lg space-y-6 min-h-[300px]">
          <div>
            <p className="text-blue-200 text-sm mb-1">Determinants</p>
            <div className="flex gap-4">
               <div>det(A) = <span className="font-bold">{results.detA}</span></div>
               <div>det(B) = <span className="font-bold">{results.detB}</span></div>
            </div>
          </div>
          <div>
             <p className="text-blue-200 text-sm mb-1">A + B</p>
             <div className="grid grid-cols-2 gap-2 w-32 text-center bg-black/20 p-2 rounded-lg">
                <div>{results.add[0][0]}</div><div>{results.add[0][1]}</div>
                <div>{results.add[1][0]}</div><div>{results.add[1][1]}</div>
             </div>
          </div>
          <div>
             <p className="text-blue-200 text-sm mb-1">A × B</p>
             <div className="grid grid-cols-2 gap-2 w-32 text-center bg-black/20 p-2 rounded-lg">
                <div>{results.mul[0][0]}</div><div>{results.mul[0][1]}</div>
                <div>{results.mul[1][0]}</div><div>{results.mul[1][1]}</div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
