
import React from 'react';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter, Dumbbell } from 'lucide-react';
import { GYM_NAME, CONTACT_PHONE, LOCATION } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Dumbbell className="w-6 h-6 text-red-600" />
            <span className="text-xl font-bold tracking-tighter heading-font">
              PRIME <span className="text-red-600">ELITE</span>
            </span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">
            The ultimate fitness destination in Ludhiana. We provide premium facilities, world-class trainers, and a motivational environment to reach your goals.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="p-2 bg-slate-900 rounded-full hover:bg-red-600 transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="p-2 bg-slate-900 rounded-full hover:bg-red-600 transition-colors"><Facebook className="w-5 h-5" /></a>
            <a href="#" className="p-2 bg-slate-900 rounded-full hover:bg-red-600 transition-colors"><Twitter className="w-5 h-5" /></a>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold mb-6 heading-font">Programs</h3>
          <ul className="space-y-3 text-slate-400 text-sm">
            <li className="hover:text-red-500 cursor-pointer">Bodybuilding</li>
            <li className="hover:text-red-500 cursor-pointer">CrossFit Training</li>
            <li className="hover:text-red-500 cursor-pointer">Cardio & Weight Loss</li>
            <li className="hover:text-red-500 cursor-pointer">Yoga & Meditation</li>
            <li className="hover:text-red-500 cursor-pointer">Personal Training</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-bold mb-6 heading-font">Quick Links</h3>
          <ul className="space-y-3 text-slate-400 text-sm">
            <li className="hover:text-red-500 cursor-pointer">Membership Plans</li>
            <li className="hover:text-red-500 cursor-pointer">Success Stories</li>
            <li className="hover:text-red-500 cursor-pointer">BMI Calculator</li>
            <li className="hover:text-red-500 cursor-pointer">Contact Us</li>
            <li className="hover:text-red-500 cursor-pointer">Privacy Policy</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-bold mb-6 heading-font">Location</h3>
          <ul className="space-y-4 text-slate-400 text-sm">
            <li className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-red-600 shrink-0" />
              <span>{LOCATION}, Punjab</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone className="w-5 h-5 text-red-600 shrink-0" />
              <span>+91 {CONTACT_PHONE}</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail className="w-5 h-5 text-red-600 shrink-0" />
              <span>info@primeelitegym.com</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-white/5 text-center text-slate-500 text-xs">
        <p>&copy; {new Date().getFullYear()} {GYM_NAME}. All rights reserved. Designed for Excellence.</p>
      </div>
    </footer>
  );
};

export default Footer;
