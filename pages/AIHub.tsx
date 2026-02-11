
import React, { useState } from 'react';
import { Sparkles, Activity, History, Send, ChevronRight, Loader2, BarChart3 } from 'lucide-react';
import { generateWorkoutPlan } from '../services/geminiService';
import { UserProgress } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const AIHub: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'generator' | 'tracker'>('generator');
  
  // Generator State
  const [formData, setFormData] = useState({ height: 175, weight: 75, goal: 'Muscle Gain', experience: 'Intermediate' });
  const [plan, setPlan] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // Tracker State
  const [progress, setProgress] = useState<UserProgress[]>([
    { date: '2023-10-01', weight: 80 },
    { date: '2023-11-01', weight: 78 },
    { date: '2023-12-01', weight: 77 },
    { date: '2024-01-01', weight: 75 },
    { date: '2024-02-01', weight: 74 },
  ]);
  const [newWeight, setNewWeight] = useState('');

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const result = await generateWorkoutPlan(formData);
      setPlan(result);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const addWeight = () => {
    if (!newWeight) return;
    const today = new Date().toISOString().split('T')[0];
    setProgress(prev => [...prev, { date: today, weight: parseFloat(newWeight) }]);
    setNewWeight('');
  };

  return (
    <div className="pt-24 min-h-screen bg-slate-950 px-4 sm:px-6 lg:px-8 pb-12">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold heading-font mb-4">AI <span className="text-red-600">HUB</span></h1>
          <p className="text-slate-400">Unlock your potential with our advanced AI fitness tools.</p>
        </div>

        <div className="flex space-x-4 mb-8">
          <button 
            onClick={() => setActiveTab('generator')}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-bold uppercase tracking-wider transition-all ${
              activeTab === 'generator' ? 'bg-red-600 text-white shadow-lg' : 'bg-slate-900 text-slate-400 hover:bg-slate-800'
            }`}
          >
            <Sparkles className="w-5 h-5" />
            <span>Workout Generator</span>
          </button>
          <button 
            onClick={() => setActiveTab('tracker')}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-bold uppercase tracking-wider transition-all ${
              activeTab === 'tracker' ? 'bg-red-600 text-white shadow-lg' : 'bg-slate-900 text-slate-400 hover:bg-slate-800'
            }`}
          >
            <Activity className="w-5 h-5" />
            <span>Progress Tracker</span>
          </button>
        </div>

        {activeTab === 'generator' ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in duration-500">
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-slate-900/50 p-6 rounded-3xl border border-white/10 space-y-4">
                <h3 className="text-lg font-bold uppercase tracking-widest text-red-600">Details</h3>
                <div>
                  <label className="block text-xs text-slate-500 mb-2 uppercase">Weight (kg)</label>
                  <input 
                    type="number" 
                    value={formData.weight}
                    onChange={(e) => setFormData({...formData, weight: parseInt(e.target.value)})}
                    className="w-full bg-slate-950 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-red-600"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-2 uppercase">Goal</label>
                  <select 
                    value={formData.goal}
                    onChange={(e) => setFormData({...formData, goal: e.target.value})}
                    className="w-full bg-slate-950 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-red-600"
                  >
                    <option>Weight Loss</option>
                    <option>Muscle Gain</option>
                    <option>Endurance</option>
                    <option>Flexibility</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-2 uppercase">Experience</label>
                  <select 
                    value={formData.experience}
                    onChange={(e) => setFormData({...formData, experience: e.target.value})}
                    className="w-full bg-slate-950 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-red-600"
                  >
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </div>
                <button 
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
                >
                  {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                  <span>Generate Plan</span>
                </button>
              </div>
            </div>
            
            <div className="lg:col-span-2">
              <div className="bg-slate-900/30 border border-white/5 rounded-3xl min-h-[500px] p-8">
                {plan ? (
                  <div className="prose prose-invert max-w-none text-slate-300 animate-in fade-in slide-in-from-bottom-4">
                    <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
                      <h2 className="text-2xl font-bold heading-font text-white uppercase">Your Custom Plan</h2>
                      <button className="text-red-600 text-xs font-bold uppercase tracking-widest">Download PDF</button>
                    </div>
                    <div className="whitespace-pre-wrap font-sans leading-relaxed text-sm sm:text-base">
                      {plan}
                    </div>
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-slate-500 space-y-4">
                    <Sparkles className="w-16 h-16 opacity-10" />
                    <p className="text-center max-w-xs">Fill in your details and let our AI create a world-class training program for you.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8 animate-in fade-in duration-500">
             <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="md:col-span-1 space-y-4">
                   <div className="bg-slate-900 border border-white/10 p-6 rounded-3xl">
                      <h3 className="text-sm font-bold text-red-600 uppercase mb-4 tracking-widest">Log Weight</h3>
                      <div className="space-y-4">
                        <input 
                          type="number" 
                          value={newWeight}
                          onChange={(e) => setNewWeight(e.target.value)}
                          placeholder="Current weight"
                          className="w-full bg-slate-950 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-red-600"
                        />
                        <button 
                          onClick={addWeight}
                          className="w-full bg-red-600 text-white font-bold py-3 rounded-xl hover:bg-red-700 transition-colors"
                        >
                          Update Progress
                        </button>
                      </div>
                   </div>
                   <div className="bg-slate-900 border border-white/10 p-6 rounded-3xl">
                      <h3 className="text-sm font-bold text-slate-500 uppercase mb-2 tracking-widest">Current Avg</h3>
                      <p className="text-3xl font-black heading-font">{progress[progress.length-1].weight} KG</p>
                      <p className="text-xs text-green-500 font-bold uppercase tracking-widest mt-1">-5.2% from start</p>
                   </div>
                </div>

                <div className="md:col-span-3 bg-slate-900/50 border border-white/10 p-8 rounded-3xl min-h-[400px]">
                   <h3 className="text-xl font-bold heading-font mb-8 uppercase flex items-center space-x-2">
                     <BarChart3 className="w-6 h-6 text-red-600" />
                     <span>Weight Analysis</span>
                   </h3>
                   <div className="h-64 w-full">
                     <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={progress}>
                          <defs>
                            <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                          <XAxis dataKey="date" stroke="#475569" fontSize={10} tickFormatter={(val) => val.split('-').slice(1).join('/')} />
                          <YAxis stroke="#475569" fontSize={10} domain={['dataMin - 5', 'dataMax + 5']} />
                          <Tooltip 
                            contentStyle={{ backgroundColor: '#0f172a', borderColor: '#ef4444', borderRadius: '12px' }}
                            itemStyle={{ color: '#fff' }}
                          />
                          <Area type="monotone" dataKey="weight" stroke="#ef4444" fillOpacity={1} fill="url(#colorWeight)" strokeWidth={3} />
                        </AreaChart>
                     </ResponsiveContainer>
                   </div>
                   <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {progress.slice(-4).reverse().map((p, idx) => (
                        <div key={idx} className="bg-slate-950 p-4 rounded-2xl border border-white/5">
                           <p className="text-[10px] text-slate-500 uppercase font-bold">{p.date}</p>
                           <p className="text-xl font-bold">{p.weight} kg</p>
                        </div>
                      ))}
                   </div>
                </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIHub;
