
import React, { useState } from 'react';
import { Scale } from 'lucide-react';

const BMICalculator: React.FC = () => {
  const [weight, setWeight] = useState<string>('');
  const [height, setHeight] = useState<string>('');
  const [bmi, setBmi] = useState<number | null>(null);

  const calculateBMI = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height) / 100;
    if (w > 0 && h > 0) {
      setBmi(parseFloat((w / (h * h)).toFixed(1)));
    }
  };

  const getStatus = (val: number) => {
    if (val < 18.5) return 'Underweight';
    if (val < 25) return 'Healthy';
    if (val < 30) return 'Overweight';
    return 'Obese';
  };

  return (
    <div className="bg-slate-900/50 p-8 rounded-2xl border border-white/10 backdrop-blur-sm max-w-md mx-auto">
      <div className="flex items-center space-x-3 mb-6">
        <Scale className="w-8 h-8 text-red-600" />
        <h3 className="text-2xl font-bold heading-font">BMI Calculator</h3>
      </div>
      <div className="space-y-4">
        <div>
          <label className="block text-sm text-slate-400 mb-1 uppercase tracking-wider">Weight (kg)</label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full bg-slate-950 border border-white/20 rounded-lg p-3 focus:outline-none focus:border-red-600 transition-colors"
            placeholder="e.g. 70"
          />
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-1 uppercase tracking-wider">Height (cm)</label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className="w-full bg-slate-950 border border-white/20 rounded-lg p-3 focus:outline-none focus:border-red-600 transition-colors"
            placeholder="e.g. 175"
          />
        </div>
        <button
          onClick={calculateBMI}
          className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg transition-colors uppercase tracking-widest"
        >
          Calculate Now
        </button>
      </div>

      {bmi !== null && (
        <div className="mt-8 p-6 bg-red-600/10 border border-red-600/30 rounded-xl text-center animate-in zoom-in duration-300">
          <p className="text-sm text-slate-400 uppercase tracking-widest mb-1">Your BMI is</p>
          <h4 className="text-5xl font-black text-red-600 heading-font">{bmi}</h4>
          <p className="mt-2 font-bold text-white uppercase tracking-wider">{getStatus(bmi)}</p>
        </div>
      )}
    </div>
  );
};

export default BMICalculator;
