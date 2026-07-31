import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Printer, CheckCircle, Mail, Phone, MapPin, Building2, GraduationCap, Briefcase, ShieldCheck } from 'lucide-react';
import { personalInfo, experiences, educationList, coreSkills, achievements } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadText = () => {
    const textContent = `
VIPUL KUMAR
${personalInfo.title}
Email: ${personalInfo.email} | Phone: ${personalInfo.phone} | Location: ${personalInfo.location}

PROFESSIONAL SUMMARY
${personalInfo.shortIntro}

CORE SKILLS
${coreSkills.map(s => `• ${s.name} (${s.category})`).join('\n')}

WORK EXPERIENCE
${experiences.map(e => `
${e.role} - ${e.company} (${e.period})
${e.responsibilities.map(r => `  - ${r}`).join('\n')}
`).join('\n')}

EDUCATION
${educationList.map(ed => `• ${ed.degree} - ${ed.institution}`).join('\n')}

ACHIEVEMENTS
${achievements.map(a => `• ${a.title}: ${a.description}`).join('\n')}
    `;

    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'Vipul_Kumar_Executive_Resume.txt');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-950/85 backdrop-blur-md">
        
        <motion.div
          className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden my-8 max-h-[90vh] flex flex-col"
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
        >
          
          {/* Header Bar */}
          <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between shrink-0 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-sm">
                VK
              </div>
              <div>
                <h3 className="font-extrabold text-base">VIPUL KUMAR — Executive Resume CV</h3>
                <p className="text-xs text-slate-300 font-medium">Operations & Logistics Professional</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleDownloadText}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow"
                title="Download Resume File"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Download</span>
              </button>

              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold border border-slate-700"
                title="Print Resume"
              >
                <Printer className="w-4 h-4" />
                <span className="hidden sm:inline">Print</span>
              </button>

              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Scrollable Printable Document Body */}
          <div className="p-6 sm:p-10 overflow-y-auto space-y-8 text-slate-800 dark:text-slate-100">
            
            {/* Header Document Section */}
            <div className="border-b border-slate-200 dark:border-slate-700 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                  VIPUL KUMAR
                </h1>
                <h2 className="text-base font-extrabold text-blue-600 dark:text-blue-400 mt-1">
                  {personalInfo.title}
                </h2>
              </div>

              <div className="text-xs space-y-1 text-slate-700 dark:text-slate-300 font-bold">
                <div className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" /> {personalInfo.email}
                </div>
                <div className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" /> {personalInfo.phone}
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" /> {personalInfo.location}
                </div>
              </div>
            </div>

            {/* Summary */}
            <div>
              <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider border-b border-blue-500/40 pb-1 mb-2">
                Executive Profile Summary
              </h3>
              <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                {personalInfo.shortIntro}
              </p>
            </div>

            {/* Experience */}
            <div>
              <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider border-b border-blue-500/40 pb-1 mb-4 flex items-center justify-between">
                <span>Professional Experience</span>
                <span className="text-xs text-blue-600 dark:text-blue-400 font-bold">13+ Years</span>
              </h3>

              <div className="space-y-6">
                {experiences.map((exp) => (
                  <div key={exp.id} className="space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between font-extrabold text-sm">
                      <span className="text-slate-900 dark:text-white">{exp.role} — <span className="text-blue-600 dark:text-blue-400">{exp.company}</span></span>
                      <span className="text-xs text-slate-600 dark:text-slate-300 font-bold">{exp.period}</span>
                    </div>
                    <ul className="list-disc list-inside text-xs text-slate-800 dark:text-slate-200 space-y-1.5 pl-1 font-medium">
                      {exp.responsibilities.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider border-b border-blue-500/40 pb-1 mb-3">
                Education & Credentials
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {educationList.map((edu) => (
                  <div key={edu.degree} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs">
                    <div className="font-extrabold text-slate-900 dark:text-white text-sm">{edu.degree}</div>
                    <div className="text-blue-700 dark:text-blue-400 font-bold">{edu.institution}</div>
                    <div className="text-slate-600 dark:text-slate-300 font-medium text-[11px] mt-0.5">{edu.field}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div>
              <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider border-b border-blue-500/40 pb-1 mb-3">
                Core Competencies
              </h3>
              <div className="flex flex-wrap gap-2">
                {coreSkills.map((s) => (
                  <span key={s.name} className="px-3 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-xs font-bold border border-slate-200 dark:border-slate-700">
                    {s.name}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Footer Bar */}
          <div className="p-4 bg-slate-100 dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 text-center shrink-0">
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-700 text-white font-bold text-xs hover:bg-slate-800"
            >
              Close Resume Viewer
            </button>
          </div>

        </motion.div>

      </div>
    </AnimatePresence>
  );
}
