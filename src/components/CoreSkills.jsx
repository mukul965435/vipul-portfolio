import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Settings, Truck, Link as LinkIcon, Boxes, ShoppingCart, Users, Handshake, 
  ShieldCheck, MapPin, Award, AlertTriangle, CheckCircle2, FileText, TrendingUp, BarChart3, Search, Sparkles 
} from 'lucide-react';
import { coreSkills } from '../data/portfolioData';

export default function CoreSkills() {
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const iconMap = {
    Settings,
    Truck,
    Link: LinkIcon,
    Boxes,
    ShoppingCart,
    Users,
    Handshake,
    ShieldCheck,
    MapPin,
    Award,
    AlertTriangle,
    CheckCircle2,
    FileText,
    TrendingUp,
    BarChart3
  };

  const borderAccents = [
    'border-l-blue-600 dark:border-l-blue-400',
    'border-l-indigo-600 dark:border-l-indigo-400',
    'border-l-emerald-600 dark:border-l-emerald-400',
    'border-l-cyan-600 dark:border-l-cyan-400',
    'border-l-amber-500 dark:border-l-amber-400'
  ];

  const categories = ['All', 'Core Operations', 'Logistics & Transport', 'Management', 'Compliance & Waste', 'Strategy'];

  const filteredSkills = coreSkills.filter((skill) => {
    const matchesTab = activeTab === 'All' || skill.category === activeTab;
    const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          skill.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <section id="skills" className="py-20 md:py-28 relative bg-dot-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider shadow-sm">
            Operational Capabilities
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Core Competencies & <span className="text-gradient">Skills</span>
          </h2>
          <p className="text-slate-700 dark:text-slate-200 text-base font-medium">
            Comprehensive skill matrix refined over 13+ years across corporate logistics, hazardous material recycling, and business operations.
          </p>
        </div>

        {/* Filter & Search Bar Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all whitespace-nowrap ${
                  activeTab === cat
                    ? 'bg-slate-900 dark:bg-blue-600 text-white shadow-md'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 dark:text-slate-400" />
            <input
              type="text"
              placeholder="Search skills (e.g. Route, E-Waste)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm placeholder:text-slate-400 dark:placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* Animated Skill Cards Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          layout
        >
          <AnimatePresence>
            {filteredSkills.map((skill, idx) => {
              const Icon = iconMap[skill.icon] || Sparkles;
              const borderAccent = borderAccents[idx % borderAccents.length];

              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: idx * 0.04 }}
                  className={`glass-card p-6 rounded-2xl border-t border-r border-b border-l-4 ${borderAccent} border-slate-200/90 dark:border-slate-700/80 flex flex-col justify-between group hover:shadow-xl hover:shadow-blue-500/10 transition-all shadow-md`}
                >
                  <div>
                    {/* Header Row */}
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-300 flex items-center justify-center group-hover:scale-110 transition-transform shadow-xs">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                        {skill.category}
                      </span>
                    </div>

                    {/* Skill Title */}
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3 leading-snug">
                      {skill.name}
                    </h3>
                  </div>

                  {/* Level Meter */}
                  <div className="space-y-1.5 pt-2">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-slate-600 dark:text-slate-300">Proficiency</span>
                      <span className="text-blue-700 dark:text-blue-400 font-extrabold">{skill.level}%</span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden border border-slate-300/40 dark:border-slate-700">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-blue-600 to-sky-400 transition-all duration-700"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filteredSkills.length === 0 && (
          <div className="text-center py-12 text-slate-600 dark:text-slate-300 font-semibold">
            No skills match your filter criteria. Try searching for "Logistics" or "Operations".
          </div>
        )}

      </div>
    </section>
  );
}
