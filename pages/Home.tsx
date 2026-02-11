
import React from 'react';
import { Play, ArrowRight, Star, Quote, ChevronRight } from 'lucide-react';
import { Page, MembershipPlan } from '../types';
import BMICalculator from '../components/BMICalculator';
import { INITIAL_MEMBERSHIP_PLANS, INITIAL_TRANSFORMATIONS } from '../constants';

interface HomeProps {
  setActivePage: (page: Page) => void;
  plans: MembershipPlan[];
}

const Home: React.FC<HomeProps> = ({ setActivePage, plans }) => {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1920" 
            className="w-full h-full object-cover brightness-50"
            alt="Gym Background"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-8 animate-in fade-in slide-in-from-left-8 duration-1000">
            <div className="inline-flex items-center space-x-2 bg-red-600/10 border border-red-600/30 px-4 py-2 rounded-full">
              <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
              <span className="text-xs font-bold text-red-600 uppercase tracking-widest">Ludhiana's #1 Fitness Hub</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black heading-font leading-tight">
              ELEVATE YOUR <br />
              <span className="text-red-600">LIMITS</span>
            </h1>
            <p className="text-xl text-slate-300 max-w-xl leading-relaxed">
              Experience the pinnacle of fitness in Ludhiana. Premium equipment, expert coaching, and an unstoppable community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => setActivePage(Page.Contact)}
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest flex items-center justify-center space-x-2 transition-all hover:scale-105"
              >
                <span>Book Free Trial</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setActivePage(Page.Membership)}
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest flex items-center justify-center space-x-2 border border-white/20 transition-all"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>Join Now</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Quick Look */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold heading-font mb-4">Membership Plans</h2>
            <p className="text-slate-400 uppercase tracking-widest">Choose the best path for your journey</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <div 
                key={plan.id} 
                className={`p-8 rounded-3xl border ${plan.billing === 'quarterly' ? 'border-red-600 bg-slate-900/50 scale-105' : 'border-white/10 bg-slate-900/20'} relative flex flex-col`}
              >
                {plan.billing === 'quarterly' && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-red-600 text-white text-[10px] font-bold px-4 py-1 rounded-full uppercase tracking-widest">Most Popular</span>
                )}
                <h3 className="text-2xl font-bold mb-2 heading-font">{plan.name}</h3>
                <div className="flex items-baseline mb-6">
                  <span className="text-4xl font-black text-white">₹{plan.price}</span>
                  <span className="text-slate-500 ml-2 uppercase text-sm tracking-widest">/ {plan.billing}</span>
                </div>
                <ul className="space-y-4 mb-8 flex-1">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-center space-x-3 text-slate-300">
                      <ChevronRight className="w-4 h-4 text-red-600" />
                      <span className="text-sm">{f}</span>
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={() => setActivePage(Page.Membership)}
                  className="w-full bg-white/5 hover:bg-red-600 text-white font-bold py-3 rounded-xl transition-all uppercase tracking-widest border border-white/10"
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transformations Gallery */}
      <section className="py-24 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold heading-font mb-4">Real Results</h2>
              <p className="text-slate-400 uppercase tracking-widest">See how our members transformed their lives in Ludhiana</p>
            </div>
            <button 
              onClick={() => setActivePage(Page.Programs)}
              className="text-red-600 font-bold uppercase tracking-widest hover:underline"
            >
              View More Stories
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {INITIAL_TRANSFORMATIONS.map((t) => (
              <div key={t.id} className="group overflow-hidden rounded-3xl bg-slate-950 border border-white/10">
                <div className="flex flex-col sm:flex-row">
                  <div className="relative w-full sm:w-1/2 aspect-square">
                    <img src={t.before} className="w-full h-full object-cover" alt="Before" />
                    <span className="absolute top-4 left-4 bg-black/60 backdrop-blur px-2 py-1 text-[10px] font-bold uppercase tracking-widest">Before</span>
                  </div>
                  <div className="relative w-full sm:w-1/2 aspect-square">
                    <img src={t.after} className="w-full h-full object-cover" alt="After" />
                    <span className="absolute top-4 left-4 bg-red-600 px-2 py-1 text-[10px] font-bold uppercase tracking-widest">After</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold heading-font mb-2">{t.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{t.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BMI Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200')] bg-cover bg-center"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-16 relative z-10">
          <div className="lg:w-1/2 space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold heading-font">Know Your <span className="text-red-600">Numbers</span></h2>
            <p className="text-slate-300 text-lg leading-relaxed">
              Your fitness journey starts with understanding your body. Use our precise BMI calculator to get your current health status and set realistic goals for weight loss or muscle gain.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-900 border border-white/5 rounded-2xl">
                <p className="text-red-600 font-bold heading-font text-2xl">18.5 - 24.9</p>
                <p className="text-slate-400 text-xs uppercase tracking-widest">Normal BMI Range</p>
              </div>
              <div className="p-4 bg-slate-900 border border-white/5 rounded-2xl">
                <p className="text-red-600 font-bold heading-font text-2xl">3000+</p>
                <p className="text-slate-400 text-xs uppercase tracking-widest">Calories for Bulk</p>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 w-full">
            <BMICalculator />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold heading-font mb-4">What Members Say</h2>
            <div className="flex justify-center space-x-1 mb-2">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />)}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "Harpreet Singh", text: "The best gym in Ludhiana hands down. The equipment is top-notch and the atmosphere is pure fire." },
              { name: "Riya Kapoor", text: "Prime Elite transformed my lifestyle. The trainers are actually certified and care about your form." },
              { name: "Amit Sharma", text: "Love the CrossFit sessions here. Very energetic and motivating people all around." }
            ].map((test, idx) => (
              <div key={idx} className="bg-slate-900 p-8 rounded-3xl border border-white/10 relative">
                <Quote className="absolute top-4 right-4 w-12 h-12 text-white/5" />
                <p className="text-slate-300 italic mb-6 leading-relaxed">"{test.text}"</p>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center font-bold text-lg">
                    {test.name[0]}
                  </div>
                  <span className="font-bold text-white">{test.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
