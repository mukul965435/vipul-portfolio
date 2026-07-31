import React from 'react';
import { ArrowUp, Mail, Phone, MapPin, Linkedin, FileText, Heart } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer({ onOpenResume }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-white pt-16 pb-12 border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center font-black text-lg text-white">
                VK
              </div>
              <div>
                <span className="font-extrabold text-xl tracking-tight block">VIPUL KUMAR</span>
                <span className="text-xs text-blue-400 font-semibold uppercase tracking-wider block">Operations & Supply Chain Executive</span>
              </div>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed pr-4">
              With 13+ years of experience across operations management, logistics optimization, e-waste recycling, and financial processing, Vipul Kumar drives operational excellence across India.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={onOpenResume}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow transition-colors"
              >
                <FileText className="w-4 h-4" />
                <span>Executive CV</span>
              </button>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-slate-900 hover:bg-blue-600 text-slate-300 hover:text-white transition-colors border border-slate-800"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-200 border-b border-slate-800 pb-2">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs font-medium text-slate-400">
              <li><a href="#hero" className="hover:text-blue-400 transition-colors">Home / Overview</a></li>
              <li><a href="#about" className="hover:text-blue-400 transition-colors">About Vipul Kumar</a></li>
              <li><a href="#skills" className="hover:text-blue-400 transition-colors">Core Competencies</a></li>
              <li><a href="#experience" className="hover:text-blue-400 transition-colors">Professional Experience</a></li>
              <li><a href="#education" className="hover:text-blue-400 transition-colors">Academic Credentials</a></li>
              <li><a href="#achievements" className="hover:text-blue-400 transition-colors">Key Achievements</a></li>
              <li><a href="#contact" className="hover:text-blue-400 transition-colors">Contact Inquiries</a></li>
            </ul>
          </div>

          {/* Direct Reach */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-200 border-b border-slate-800 pb-2">
              Executive Reach
            </h4>
            <div className="space-y-3 text-xs text-slate-400">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <span>{personalInfo.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <span>{personalInfo.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
                <span>{personalInfo.location}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} VIPUL KUMAR. All rights reserved. Operations & Logistics Management.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
