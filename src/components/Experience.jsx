import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle, ChevronDown, ChevronUp, Sparkles, Building2 } from 'lucide-react';
import { experiences } from '../data/portfolioData';

export default function Experience() {
  const [expandedId, setExpandedId] = useState(1); // Default first one expanded

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="experience" className="py-20 md:py-28 relative bg-slate-100/70 dark:bg-slate-900/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-100 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-300 text-xs font-bold uppercase tracking-wider">
            Career Journey
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Professional <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-slate-700 dark:text-slate-200 text-base sm:text-lg font-medium">
            13+ years of progressive leadership across top operations, circular infrastructure, logistics, and financial institutions.
          </p>
        </div>

        {/* Vertical Executive Timeline */}
        <div className="relative">
          {/* Vertical Central Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 via-indigo-500 to-slate-400 dark:to-slate-700 -translate-x-1/2 hidden md:block" />
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-blue-600/40 md:hidden" />

          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;
              const isExpanded = expandedId === exp.id;

              return (
                <motion.div
                  key={exp.id}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  {/* Timeline Center Node */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 top-6 z-10">
                    <div className={`w-10 h-10 rounded-full border-4 ${
                      exp.status === 'Current Role'
                        ? 'border-blue-600 bg-slate-900 dark:bg-white text-blue-400 dark:text-blue-600'
                        : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200'
                    } flex items-center justify-center shadow-lg`}>
                      <Briefcase className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Empty Spacer Column for Desktop Alternate Layout */}
                  <div className="hidden md:block w-1/2" />

                  {/* Card Content Column */}
                  <div className={`w-full md:w-1/2 pl-14 md:pl-0 ${
                    isEven ? 'md:pr-10' : 'md:pl-10'
                  }`}>
                    <div className={`glass-card p-6 sm:p-7 rounded-2xl border transition-all shadow-md ${
                      exp.status === 'Current Role'
                        ? 'border-blue-500/90 dark:border-blue-400/90 shadow-xl ring-2 ring-blue-500/20'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}>
                      
                      {/* Top Meta Line */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-100 dark:bg-blue-950/80 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                          <Calendar className="w-3.5 h-3.5" />
                          {exp.period}
                        </span>

                        {exp.status === 'Current Role' && (
                          <span className="px-3 py-0.5 rounded-full text-[11px] font-black bg-emerald-100 dark:bg-emerald-950/90 text-emerald-800 dark:text-emerald-300 uppercase tracking-wider border border-emerald-300 dark:border-emerald-800">
                            Current Role
                          </span>
                        )}
                      </div>

                      {/* Title & Company */}
                      <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">
                        {exp.role}
                      </h3>
                      <div className="text-sm font-extrabold text-blue-700 dark:text-blue-400 flex items-center gap-1.5 mt-0.5">
                        <Building2 className="w-4 h-4" />
                        <span>{exp.company}</span>
                      </div>

                      {/* Brief Overview */}
                      <p className="text-slate-700 dark:text-slate-200 text-sm mt-3 leading-relaxed font-medium">
                        {exp.description}
                      </p>

                      {/* Key Highlight Tags */}
                      <div className="flex flex-wrap gap-1.5 mt-3.5">
                        {exp.highlights.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>

                      {/* Expandable Responsibilities Accordion */}
                      <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                        <button
                          onClick={() => toggleExpand(exp.id)}
                          className="flex items-center justify-between w-full text-xs font-extrabold text-blue-700 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 transition-colors"
                        >
                          <span>{isExpanded ? 'Hide Key Responsibilities' : 'View Key Responsibilities & Deliverables'}</span>
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>

                        {isExpanded && (
                          <motion.ul
                            className="mt-3.5 space-y-2 text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-medium"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            transition={{ duration: 0.3 }}
                          >
                            {exp.responsibilities.map((resp, i) => (
                              <li key={i} className="flex items-start gap-2.5">
                                <CheckCircle className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                                <span>{resp}</span>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </div>

                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
