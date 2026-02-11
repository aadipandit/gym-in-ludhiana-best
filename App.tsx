
import React, { useState, useEffect } from 'react';
import { Page, MembershipPlan } from './types';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import AIHub from './pages/AIHub';
// Fixed: Using ESM import instead of require and corrected the path to match pages/Admin.tsx
import AdminDashboard from './pages/Admin';
import { INITIAL_MEMBERSHIP_PLANS, CONTACT_PHONE } from './constants';
import AIChatbot from './components/AIChatbot';
import { MessageCircle } from 'lucide-react';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<Page>(Page.Home);
  const [plans, setPlans] = useState<MembershipPlan[]>(INITIAL_MEMBERSHIP_PLANS);

  // Auto-scroll to top when page changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activePage]);

  const renderPage = () => {
    switch (activePage) {
      case Page.Home:
        return <Home setActivePage={setActivePage} plans={plans} />;
      case Page.AIHub:
        return <AIHub />;
      case Page.Admin:
        // Fixed: Rendering AdminDashboard directly to avoid dynamic require issues
        return <AdminDashboard />;
      case Page.Programs:
        return <ProgramsView />;
      case Page.Membership:
        return <MembershipView plans={plans} />;
      case Page.About:
        return <AboutView />;
      case Page.Contact:
        return <ContactView />;
      default:
        return <Home setActivePage={setActivePage} plans={plans} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-red-600 selection:text-white">
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      
      <main className="min-h-screen">
        {renderPage()}
      </main>

      <Footer />
      
      {/* AI Assistant */}
      <AIChatbot />

      {/* WhatsApp Floating Button */}
      <a 
        href={`https://wa.me/91${CONTACT_PHONE}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-[60] bg-green-600 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform neon-border flex items-center justify-center"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </div>
  );
};

// --- Sub-views (typically in separate files, but kept here for completeness in a single response) ---

const ProgramsView: React.FC = () => (
  <section className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-16">
      <h1 className="text-5xl font-black heading-font mb-4">Our <span className="text-red-600">Programs</span></h1>
      <p className="text-slate-400 uppercase tracking-widest">Designed for all fitness levels</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[
        { title: 'Weight Loss', icon: '🔥', desc: 'Focus on high-intensity interval training and personalized diet plans.' },
        { title: 'Muscle Gain', icon: '💪', desc: 'Strength training protocols and hypertrophy focused workouts.' },
        { title: 'CrossFit', icon: '🏋️', desc: 'Functional movements performed at high intensity for total fitness.' },
        { title: 'Personal Training', icon: '👤', desc: '1-on-1 sessions with our certified elite coaches.' },
        { title: 'Women\'s Fitness', icon: '🌸', desc: 'Specialized programs focusing on female health and strength.' },
        { title: 'Diet Planning', icon: '🥗', desc: 'Science-based nutrition plans to fuel your transformation.' },
      ].map((prog, i) => (
        <div key={i} className="group bg-slate-900 p-8 rounded-3xl border border-white/10 hover:border-red-600 transition-all hover:-translate-y-2">
           <span className="text-5xl mb-6 block">{prog.icon}</span>
           <h3 className="text-2xl font-bold heading-font mb-4">{prog.title}</h3>
           <p className="text-slate-400 leading-relaxed mb-6">{prog.desc}</p>
           <button className="text-red-600 font-bold uppercase tracking-widest text-sm flex items-center group-hover:underline">
             Learn More <span className="ml-2">→</span>
           </button>
        </div>
      ))}
    </div>
  </section>
);

const MembershipView: React.FC<{plans: MembershipPlan[]}> = ({ plans }) => (
  <section className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-16">
      <h1 className="text-5xl font-black heading-font mb-4">Membership <span className="text-red-600">Plans</span></h1>
      <p className="text-slate-400 uppercase tracking-widest">Premium fitness, accessible to everyone</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
      {plans.map((p) => (
        <div key={p.id} className="bg-slate-900 p-10 rounded-3xl border border-white/10 flex flex-col items-center text-center">
           <h3 className="text-2xl font-bold heading-font mb-2">{p.name}</h3>
           <p className="text-slate-500 text-sm uppercase mb-8">{p.billing} billing</p>
           <div className="mb-8">
              <span className="text-5xl font-black text-white">₹{p.price}</span>
           </div>
           <ul className="space-y-4 mb-10 text-slate-400 w-full">
              {p.features.map((f, i) => <li key={i} className="text-sm">• {f}</li>)}
           </ul>
           <button className="w-full bg-red-600 text-white font-bold py-4 rounded-xl uppercase tracking-widest hover:bg-red-700 transition-all">Select Plan</button>
        </div>
      ))}
    </div>
    <div className="bg-slate-900 border border-white/10 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between">
       <div>
          <h3 className="text-2xl font-bold heading-font mb-2">Student <span className="text-red-600">Special</span></h3>
          <p className="text-slate-400">Get 20% off on all plans with a valid student ID.</p>
       </div>
       <button className="mt-4 md:mt-0 px-8 py-3 bg-white/5 border border-white/20 rounded-xl font-bold hover:bg-white/10 transition-colors uppercase tracking-widest">Claim Discount</button>
    </div>
  </section>
);

const AboutView: React.FC = () => (
  <section className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
       <div className="space-y-6">
          <h1 className="text-5xl font-black heading-font mb-4">Our <span className="text-red-600">Mission</span></h1>
          <p className="text-slate-300 text-lg leading-relaxed">
            Founded with the vision to bring international standards of fitness to Ludhiana, Prime Elite Gym is more than just a workout space. We are a family of goal-getters, athletes, and beginners who believe in the power of physical and mental resilience.
          </p>
          <div className="grid grid-cols-2 gap-6">
             <div className="p-4 bg-slate-900 border-l-4 border-red-600 rounded-r-xl">
                <p className="text-2xl font-black heading-font">10+</p>
                <p className="text-slate-500 text-xs uppercase font-bold tracking-widest">Certified Trainers</p>
             </div>
             <div className="p-4 bg-slate-900 border-l-4 border-red-600 rounded-r-xl">
                <p className="text-2xl font-black heading-font">5000+</p>
                <p className="text-slate-500 text-xs uppercase font-bold tracking-widest">Square Feet</p>
             </div>
          </div>
       </div>
       <div className="relative rounded-3xl overflow-hidden aspect-video">
          <img src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&fit=crop" className="w-full h-full object-cover" alt="Gym" />
       </div>
    </div>
    
    <div className="text-center mb-16">
      <h2 className="text-4xl font-black heading-font mb-4">Certified <span className="text-red-600">Trainers</span></h2>
      <p className="text-slate-400 uppercase tracking-widest">Learn from the experts</p>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {[
        { name: 'Vikram Singh', specialty: 'Elite Coach', img: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&fit=crop' },
        { name: 'Sanya Malhotra', specialty: 'Yoga Master', img: 'https://images.unsplash.com/photo-1548690312-e3b507d17a12?w=400&fit=crop' },
        { name: 'Rahul Verma', specialty: 'Weight Specialist', img: 'https://images.unsplash.com/photo-1491756975177-a13d74ed1e2f?w=400&fit=crop' },
      ].map((t, i) => (
        <div key={i} className="group relative overflow-hidden rounded-3xl bg-slate-900 border border-white/10">
           <img src={t.img} className="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-110 brightness-75 group-hover:brightness-100" />
           <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-slate-950 to-transparent">
              <h3 className="text-2xl font-bold heading-font">{t.name}</h3>
              <p className="text-red-600 text-sm font-bold uppercase tracking-widest">{t.specialty}</p>
           </div>
        </div>
      ))}
    </div>
  </section>
);

const ContactView: React.FC = () => (
  <section className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="text-center mb-16">
        <h1 className="text-5xl font-black heading-font mb-4">Contact <span className="text-red-600">Us</span></h1>
        <p className="text-slate-400 uppercase tracking-widest">Visit our premium facility in Ludhiana</p>
     </div>
     <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="bg-slate-900 p-8 rounded-3xl border border-white/10">
           <h3 className="text-2xl font-bold heading-font mb-8 uppercase">Drop an Inquiry</h3>
           <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                 <div>
                    <label className="block text-xs text-slate-500 mb-2 uppercase tracking-widest">Full Name</label>
                    <input type="text" className="w-full bg-slate-950 border border-white/10 rounded-xl p-4 focus:outline-none focus:border-red-600" />
                 </div>
                 <div>
                    <label className="block text-xs text-slate-500 mb-2 uppercase tracking-widest">Phone</label>
                    <input type="tel" className="w-full bg-slate-950 border border-white/10 rounded-xl p-4 focus:outline-none focus:border-red-600" />
                 </div>
              </div>
              <div>
                 <label className="block text-xs text-slate-500 mb-2 uppercase tracking-widest">Message</label>
                 <textarea rows={4} className="w-full bg-slate-950 border border-white/10 rounded-xl p-4 focus:outline-none focus:border-red-600"></textarea>
              </div>
              <button className="w-full bg-red-600 text-white font-bold py-4 rounded-xl uppercase tracking-widest hover:bg-red-700 transition-all shadow-xl shadow-red-600/20">Send Inquiry</button>
           </form>
        </div>
        <div className="space-y-8">
           <div className="bg-slate-900 p-8 rounded-3xl border border-white/10 overflow-hidden h-[300px]">
              {/* Fake Google Map Placeholder */}
              <div className="w-full h-full bg-slate-800 flex items-center justify-center relative">
                 <img src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?w=800&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-50" />
                 <div className="relative z-10 text-center">
                    <p className="font-bold heading-font text-xl mb-2">Prime Elite Gym Ludhiana</p>
                    <p className="text-sm text-slate-300">Sarabha Nagar, Ludhiana, Punjab 141001</p>
                    <button className="mt-4 px-4 py-2 bg-red-600 text-xs font-bold rounded-lg uppercase">Open in Maps</button>
                 </div>
              </div>
           </div>
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-slate-900 p-6 rounded-2xl border border-white/10 flex items-center space-x-4">
                 <div className="bg-red-600 p-3 rounded-full"><MessageCircle className="w-6 h-6" /></div>
                 <div>
                    <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">WhatsApp</p>
                    <p className="font-bold">+91 {CONTACT_PHONE}</p>
                 </div>
              </div>
              <div className="bg-slate-900 p-6 rounded-2xl border border-white/10 flex items-center space-x-4">
                 <div className="bg-slate-950 p-3 rounded-full">🕒</div>
                 <div>
                    <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Working Hours</p>
                    <p className="font-bold">5:00 AM - 10:00 PM</p>
                 </div>
              </div>
           </div>
        </div>
     </div>
  </section>
);

export default App;
