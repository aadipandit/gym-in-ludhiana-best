
import React, { useState } from 'react';
import { Menu, X, Dumbbell, ShieldCheck } from 'lucide-react';
import { Page } from '../types';
import { GYM_NAME } from '../constants';

interface NavbarProps {
  activePage: Page;
  setActivePage: (page: Page) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activePage, setActivePage }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Home', id: Page.Home },
    { name: 'Programs', id: Page.Programs },
    { name: 'Membership', id: Page.Membership },
    { name: 'About', id: Page.About },
    { name: 'AI Hub', id: Page.AIHub },
    { name: 'Contact', id: Page.Contact },
  ];

  const handleNavClick = (id: Page) => {
    setActivePage(id);
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div 
            className="flex items-center space-x-2 cursor-pointer group" 
            onClick={() => handleNavClick(Page.Home)}
          >
            <Dumbbell className="w-8 h-8 text-red-600 group-hover:rotate-45 transition-transform" />
            <span className="text-2xl font-bold tracking-tighter heading-font">
              PRIME <span className="text-red-600">ELITE</span>
            </span>
          </div>

          <div className="hidden md:block">
            <div className="flex items-baseline space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-2 text-sm font-medium uppercase tracking-wider transition-colors ${
                    activePage === item.id ? 'text-red-600 border-b-2 border-red-600' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.name}
                </button>
              ))}
              <button
                onClick={() => handleNavClick(Page.Admin)}
                className="p-2 text-slate-400 hover:text-red-400"
                title="Admin Panel"
              >
                <ShieldCheck className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-300 hover:text-white"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-b border-white/10 animate-in slide-in-from-top duration-300">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left px-3 py-4 text-base font-medium uppercase ${
                  activePage === item.id ? 'bg-red-600 text-white' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                {item.name}
              </button>
            ))}
            <button
                onClick={() => handleNavClick(Page.Admin)}
                className="block w-full text-left px-3 py-4 text-base font-medium uppercase text-slate-400"
              >
                Admin Panel
              </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
