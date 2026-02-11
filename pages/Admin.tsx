
import React, { useState } from 'react';
import { 
  Users, DollarSign, Image as ImageIcon, MessageSquare, Settings, LogOut,
  ChevronRight, Plus, Trash2, Edit, CheckCircle, Bell
} from 'lucide-react';
import { INITIAL_MEMBERSHIP_PLANS, INITIAL_TRANSFORMATIONS } from '../constants';
import { MembershipPlan, Transformation } from '../types';

const AdminDashboard: React.FC = () => {
  const [activeView, setActiveView] = useState<'overview' | 'members' | 'pricing' | 'content'>('overview');
  const [plans, setPlans] = useState<MembershipPlan[]>(INITIAL_MEMBERSHIP_PLANS);
  const [inquiries, setInquiries] = useState([
    { id: 1, name: 'Rahul Dev', service: 'Free Trial', date: '2024-03-20', status: 'pending' },
    { id: 2, name: 'Sandeep K.', service: 'Yearly Plan', date: '2024-03-19', status: 'completed' },
  ]);

  const stats = [
    { label: 'Active Members', value: '1,284', icon: Users, color: 'text-blue-500' },
    { label: 'Revenue (MTD)', value: '₹4.2L', icon: DollarSign, color: 'text-green-500' },
    { label: 'New Inquiries', value: '28', icon: MessageSquare, color: 'text-yellow-500' },
    { label: 'Renewal Rate', value: '88%', icon: CheckCircle, color: 'text-red-500' },
  ];

  return (
    <div className="pt-24 min-h-screen bg-slate-950 flex flex-col md:flex-row">
      {/* Admin Sidebar */}
      <aside className="w-full md:w-64 bg-slate-900 border-r border-white/10 p-6 space-y-8">
        <div>
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Management</h3>
          <nav className="space-y-2">
            {[
              { id: 'overview', icon: Settings, label: 'Overview' },
              { id: 'members', icon: Users, label: 'Members' },
              { id: 'pricing', icon: DollarSign, label: 'Plans & Pricing' },
              { id: 'content', icon: ImageIcon, label: 'CMS / Transformations' },
            ].map((btn) => (
              <button
                key={btn.id}
                onClick={() => setActiveView(btn.id as any)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  activeView === btn.id ? 'bg-red-600 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <btn.icon className="w-5 h-5" />
                <span>{btn.label}</span>
              </button>
            ))}
          </nav>
        </div>
        
        <div className="pt-8 border-t border-white/5">
          <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-400 hover:text-red-500 transition-colors">
            <LogOut className="w-5 h-5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Admin Main Content */}
      <main className="flex-1 p-6 md:p-12">
        {activeView === 'overview' && (
          <div className="space-y-12 animate-in fade-in duration-500">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((s, i) => (
                <div key={i} className="bg-slate-900 border border-white/10 p-6 rounded-3xl">
                  <div className={`p-3 rounded-xl bg-slate-950 inline-block mb-4 ${s.color}`}>
                    <s.icon className="w-6 h-6" />
                  </div>
                  <p className="text-slate-400 text-sm font-medium">{s.label}</p>
                  <p className="text-3xl font-bold heading-font mt-1">{s.value}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-slate-900 border border-white/10 rounded-3xl overflow-hidden">
                <div className="p-6 border-b border-white/5 flex justify-between items-center">
                  <h3 className="font-bold uppercase tracking-widest text-sm">Recent Inquiries</h3>
                  <button className="text-red-600 text-xs font-bold hover:underline">View All</button>
                </div>
                <div className="divide-y divide-white/5">
                  {inquiries.map((inq) => (
                    <div key={inq.id} className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors">
                      <div>
                        <p className="font-bold text-sm">{inq.name}</p>
                        <p className="text-xs text-slate-500">{inq.service} • {inq.date}</p>
                      </div>
                      <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-full ${
                        inq.status === 'pending' ? 'bg-yellow-500/10 text-yellow-500' : 'bg-green-500/10 text-green-500'
                      }`}>
                        {inq.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-900 border border-white/10 rounded-3xl p-8 flex flex-col items-center justify-center text-center">
                <Bell className="w-12 h-12 text-slate-700 mb-4" />
                <h3 className="font-bold mb-2">Automation Status</h3>
                <p className="text-sm text-slate-500 mb-6">WhatsApp reminders are currently active. Next batch schedules in 4 hours.</p>
                <div className="flex space-x-4">
                   <button className="px-4 py-2 bg-red-600 rounded-lg text-sm font-bold">Manage Rules</button>
                   <button className="px-4 py-2 bg-slate-950 rounded-lg text-sm font-bold border border-white/10">Logs</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeView === 'pricing' && (
          <div className="space-y-8 animate-in fade-in duration-500">
             <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold heading-font">Manage Plans</h2>
                <button className="flex items-center space-x-2 bg-red-600 text-white px-4 py-2 rounded-xl text-sm font-bold">
                  <Plus className="w-4 h-4" />
                  <span>Add New Plan</span>
                </button>
             </div>
             <div className="bg-slate-900 border border-white/10 rounded-3xl overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-slate-950 text-slate-500 text-xs uppercase font-bold tracking-widest border-b border-white/5">
                    <tr>
                      <th className="px-6 py-4">Plan Name</th>
                      <th className="px-6 py-4">Billing</th>
                      <th className="px-6 py-4">Price (₹)</th>
                      <th className="px-6 py-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {plans.map((plan) => (
                      <tr key={plan.id} className="hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4 font-bold">{plan.name}</td>
                        <td className="px-6 py-4 text-slate-400 capitalize">{plan.billing}</td>
                        <td className="px-6 py-4 text-white font-bold">{plan.price}</td>
                        <td className="px-6 py-4">
                          <div className="flex space-x-2">
                             <button className="p-2 hover:bg-slate-800 rounded-lg text-blue-400 transition-colors"><Edit className="w-4 h-4" /></button>
                             <button className="p-2 hover:bg-slate-800 rounded-lg text-red-400 transition-colors"><Trash2 className="w-4 h-4" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
             </div>
          </div>
        )}

        {(activeView === 'members' || activeView === 'content') && (
           <div className="h-full flex items-center justify-center text-slate-500 animate-pulse italic">
              Module loading or not implemented for this preview...
           </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
