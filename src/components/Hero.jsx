import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Mail, ArrowRight, ShieldCheck, MapPin, Truck, CheckCircle2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import confetti from 'canvas-confetti';

export default function Hero({ onOpenResume }) {
  const triggerConfetti = () => {
    confetti({
      particleCount: 40,
      spread: 50,
      origin: { y: 0.8 },
      colors: ['#1E293B', '#2563EB', '#3B82F6']
    });
    onOpenResume();
  };

  return (
    <section id="hero" className="relative pt-32 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-dot-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <motion.div
            className="lg:col-span-7 space-y-6 text-left"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Status Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200/90 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold tracking-wide shadow-2xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Available for Senior Operations & Supply Chain Leadership Roles</span>
            </div>

            {/* Name & Title */}
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.1]">
                VIPUL <span className="text-gradient">KUMAR</span>
              </h1>
              <h2 className="text-xl sm:text-2xl font-bold text-blue-600 dark:text-blue-400 mt-2 font-sans tracking-tight">
                Operations Manager | Logistics & Supply Chain Professional
              </h2>
            </div>

            {/* Headline Highlight Box */}
            <div className="p-4 sm:p-5 rounded-xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 shadow-sm">
              <p className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100 leading-snug">
                13+ Years of Experience in Operations, Logistics, E-Waste Management & Business Operations
              </p>
            </div>

            {/* Short Introduction */}
            <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed font-normal">
              Experienced operations professional with expertise in logistics management, inventory control, procurement, compliance, customer relationship management, route planning, and business operations. Passionate about optimizing processes, leading high-performance teams, and delivering operational excellence.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={triggerConfetti}
                className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white font-semibold text-base shadow-md transition-all transform hover:-translate-y-0.5"
              >
                <FileText className="w-4 h-4" />
                <span>Download Resume</span>
              </button>

              <a
                href="#contact"
                className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-white dark:bg-slate-800 text-slate-800 dark:text-white font-semibold text-base hover:bg-slate-50 dark:hover:bg-slate-700 transition-all border border-slate-200 dark:border-slate-700 shadow-2xs"
              >
                <Mail className="w-4 h-4 text-slate-600 dark:text-slate-300" />
                <span>Contact Me</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </a>
            </div>

            {/* Quick Metrics Bar */}
            <div className="pt-6 border-t border-slate-200 dark:border-slate-800 grid grid-cols-3 gap-4">
              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/90 dark:border-slate-700 shadow-2xs">
                <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">13+</div>
                <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-semibold">Years Exp.</div>
              </div>
              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/90 dark:border-slate-700 shadow-2xs">
                <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">6</div>
                <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-semibold">Companies</div>
              </div>
              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/90 dark:border-slate-700 shadow-2xs">
                <div className="text-2xl sm:text-3xl font-black text-blue-600 dark:text-blue-400">100%</div>
                <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-semibold">Commitment</div>
              </div>
            </div>
          </motion.div>

          {/* Right Image Column (Clean, normal executive portrait framing) */}
          <motion.div
            className="lg:col-span-5 flex justify-center"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <div className="relative w-full max-w-sm sm:max-w-md">
              {/* Clean Executive Frame */}
              <div className="relative rounded-2xl bg-white dark:bg-slate-800 p-2.5 border border-slate-200 dark:border-slate-700 shadow-lg">
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-900">
                  <img
                    src="/vipul_kumar.png"
                    alt="Vipul Kumar - Operations Manager"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent text-white">
                    <div className="text-lg font-bold tracking-tight">VIPUL KUMAR</div>
                    <div className="text-xs text-slate-300 font-medium">Operations Manager & Supply Chain Professional</div>
                  </div>
                </div>

                {/* Subtle, Clean Feature Pills */}
                <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                  <div className="flex items-center gap-1.5 p-2 rounded-lg bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium">
                    <ShieldCheck className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                    <span className="truncate">CPCB Compliant</span>
                  </div>
                  <div className="flex items-center gap-1.5 p-2 rounded-lg bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium">
                    <Truck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span className="truncate">Route Optimization</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
