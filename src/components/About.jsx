import React from 'react';
import { motion } from 'framer-motion';
import { Award, Building2, CheckCircle2, Target, Users, Truck, ShieldCheck, RefreshCw, BarChart, ChevronRight } from 'lucide-react';
import { aboutStats, coreAreas } from '../data/portfolioData';

export default function About() {
  const statIcons = [Award, Building2, Target, CheckCircle2];
  const borderAccents = [
    'border-l-blue-600 dark:border-l-blue-400',
    'border-l-indigo-600 dark:border-l-indigo-400',
    'border-l-emerald-600 dark:border-l-emerald-400',
    'border-l-cyan-600 dark:border-l-cyan-400'
  ];

  return (
    <section id="about" className="py-20 md:py-28 relative bg-slate-100/70 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider shadow-sm">
            Leadership & Vision
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            About <span className="text-gradient">Vipul Kumar</span>
          </h2>
          <p className="text-slate-700 dark:text-slate-200 text-base sm:text-lg font-medium">
            Strategic operations manager with over a decade of hands-on expertise building efficient supply chains, circular economy networks, and high-performing logistical workflows.
          </p>
        </div>

        {/* 4 Statistics Cards with Border Accent Strips */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {aboutStats.map((stat, idx) => {
            const Icon = statIcons[idx % statIcons.length];
            const borderAccent = borderAccents[idx % borderAccents.length];

            return (
              <motion.div
                key={stat.label}
                className={`glass-card p-6 rounded-2xl border-t border-r border-b border-l-4 ${borderAccent} border-slate-200/90 dark:border-slate-700/80 text-center relative overflow-hidden group shadow-md hover:shadow-xl transition-all`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
              >
                <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-300 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform shadow-xs">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-1">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm font-extrabold text-blue-700 dark:text-blue-400 uppercase tracking-wide">
                  {stat.label}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300 font-medium mt-1">
                  {stat.subtext}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Two-Column About Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Bio Card */}
          <motion.div
            className="lg:col-span-7 glass-card p-8 rounded-3xl space-y-5 border-t border-r border-b border-l-4 border-l-blue-600 border-slate-200/90 dark:border-slate-700/80 shadow-xl"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-3">
              <span className="w-2 h-8 rounded-full bg-blue-600 inline-block" />
              Professional Profile & Operational Philosophy
            </h3>

            <p className="text-slate-700 dark:text-slate-200 leading-relaxed text-base">
              With over <strong className="text-slate-900 dark:text-white font-bold">13 years of progressive leadership</strong> spanning environmental recycling, tech logistics, heavy road transportation, and banking operations, Vipul Kumar delivers structured systems, cost reduction, and regulatory compliance.
            </p>

            <p className="text-slate-700 dark:text-slate-200 leading-relaxed text-base">
              Currently serving as <strong className="text-slate-900 dark:text-white font-bold">Operation Manager at Epsilon Circular Infrastructure</strong>, he manages end-to-end circular economy logistics, statutory e-waste recycling manifests, warehouse inventory, and multi-state transporter networks.
            </p>

            <div className="p-4 sm:p-5 rounded-2xl bg-blue-50/90 dark:bg-slate-800/90 border-t border-r border-b border-l-4 border-l-blue-600 border-blue-200 dark:border-slate-700 flex items-start gap-4 shadow-xs">
              <div className="p-2 rounded-xl bg-blue-600 text-white shrink-0 mt-0.5 shadow-xs">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="text-sm text-slate-800 dark:text-slate-200">
                <strong className="block text-slate-900 dark:text-white font-bold">Core Leadership Guarantee:</strong>
                "Delivering zero-defect operations through data-driven route optimization, stringent statutory compliance, and transparent customer relationship management."
              </div>
            </div>
          </motion.div>

          {/* Right Expertise Pillars */}
          <motion.div
            className="lg:col-span-5 space-y-4"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              Key Operational Expertise:
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {coreAreas.map((area) => (
                <div
                  key={area}
                  className="flex items-center gap-2.5 p-3.5 rounded-xl bg-white dark:bg-slate-800 border-t border-r border-b border-l-4 border-l-blue-500 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-xs sm:text-sm font-bold hover:border-blue-600 dark:hover:border-blue-400 transition-colors shadow-xs"
                >
                  <ChevronRight className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                  <span>{area}</span>
                </div>
              ))}
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
