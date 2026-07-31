import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Laptop, BookOpen, Award, CheckCircle2 } from 'lucide-react';
import { educationList } from '../data/portfolioData';

export default function Education() {
  const iconMap = {
    GraduationCap,
    Laptop,
    BookOpen,
    Award
  };

  return (
    <section id="education" className="py-16 md:py-24 relative bg-dot-pattern">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold uppercase tracking-wider shadow-2xs">
            Academic Credentials
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Education & <span className="text-gradient">Qualifications</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base font-normal">
            Formal business administration degree and specialized software qualifications supporting corporate leadership.
          </p>
        </div>

        {/* 4 Soft Qualification Boxes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {educationList.map((edu, index) => {
            const Icon = iconMap[edu.icon] || GraduationCap;

            return (
              <motion.div
                key={edu.degree}
                className="glass-card p-6 sm:p-7 rounded-2xl flex flex-col justify-between group hover:border-slate-300 dark:hover:border-slate-600 transition-all duration-200"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
              >
                <div>
                  {/* Top Header Row */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-slate-800 text-blue-600 dark:text-blue-400 flex items-center justify-center shadow-2xs">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                      {edu.badge}
                    </span>
                  </div>

                  {/* Degree Title */}
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-snug">
                    {edu.degree}
                  </h3>

                  {/* Institution */}
                  <div className="text-sm font-semibold text-blue-600 dark:text-blue-400 mt-1">
                    {edu.institution}
                  </div>

                  {/* Field of Study */}
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">
                    {edu.field}
                  </div>
                </div>

                {/* Focus Areas Covered */}
                <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-slate-800">
                  <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                    Key Competencies Covered:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {edu.highlights.map((h) => (
                      <span
                        key={h}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 text-xs font-medium border border-slate-200/80 dark:border-slate-700/80"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
