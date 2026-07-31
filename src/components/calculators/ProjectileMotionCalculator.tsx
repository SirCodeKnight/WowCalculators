import React, { useState, useMemo } from 'react';
import { Rocket } from 'lucide-react';

export default function ProjectileMotionCalculator() {
  const [velocity, setVelocity] = useState('');
  const [angle, setAngle] = useState('');
  const [height, setHeight] = useState('0');
  
  const results = useMemo(() => {
    const v = parseFloat(velocity);
    const theta = parseFloat(angle);
    const h0 = parseFloat(height);
    const g = 9.81;

    if (isNaN(v) || isNaN(theta) || isNaN(h0) || v < 0 || theta < 0 || theta > 90) return null;

    const rad = theta * (Math.PI / 180);
    const v_y = v * Math.sin(rad);
    const v_x = v * Math.cos(rad);

    // Time of flight: roots of -0.5*g*t^2 + v_y*t + h0 = 0
    // t = (-v_y - sqrt(v_y^2 - 4*(-0.5*g)*h0)) / (2*-0.5*g)
    const discriminant = Math.pow(v_y, 2) - (4 * (-0.5 * g) * h0);
    if (discriminant < 0) return null; // Shouldn't happen for valid inputs
    
    const timeOfFlight = (-v_y - Math.sqrt(discriminant)) / (-g);
    const range = v_x * timeOfFlight;
    const maxHeight = h0 + (Math.pow(v_y, 2) / (2 * g));

    return { timeOfFlight, range, maxHeight };
  }, [velocity, angle, height]);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Rocket className="w-5 h-5 text-blue-600" /> Projectile Inputs
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Initial Velocity (m/s)</label>
              <input type="number" className="block w-full px-4 py-3 border border-gray-300 rounded-xl" value={velocity} onChange={e => setVelocity(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Launch Angle (degrees)</label>
              <input type="number" className="block w-full px-4 py-3 border border-gray-300 rounded-xl" value={angle} onChange={e => setAngle(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Initial Height (m)</label>
              <input type="number" className="block w-full px-4 py-3 border border-gray-300 rounded-xl" value={height} onChange={e => setHeight(e.target.value)} />
            </div>
          </div>
        </div>

        <div className="bg-blue-600 text-white p-8 rounded-2xl flex flex-col shadow-lg">
          <p className="text-blue-200 font-medium uppercase tracking-wider text-sm mb-6 text-center">Trajectory Results</p>
          {results ? (
            <div className="space-y-6 text-lg">
               <div>
                  <p className="text-blue-200 text-sm">Time of Flight</p>
                  <p className="font-bold text-3xl">{results.timeOfFlight.toFixed(2)} <span className="text-lg font-normal">s</span></p>
               </div>
               <div>
                  <p className="text-blue-200 text-sm">Maximum Height</p>
                  <p className="font-bold text-3xl">{results.maxHeight.toFixed(2)} <span className="text-lg font-normal">m</span></p>
               </div>
               <div>
                  <p className="text-blue-200 text-sm">Horizontal Range</p>
                  <p className="font-bold text-3xl">{results.range.toFixed(2)} <span className="text-lg font-normal">m</span></p>
               </div>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center text-center">
              <p className="text-blue-200">Enter velocity and angle to calculate projectile motion.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
