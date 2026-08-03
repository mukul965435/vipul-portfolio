import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, TrendingUp, ShieldCheck, Fuel, Truck, DollarSign, Clock } from 'lucide-react';

export default function OperationsCalculator() {
  const [fleetSize, setFleetSize] = useState(25);
  const [monthlyShipments, setMonthlyShipments] = useState(1200);
  const [efficiencyTarget, setEfficiencyTarget] = useState(18); // % fuel/route savings

  // Calculations
  const estimatedAnnualSavings = Math.round(fleetSize * 45000 * (efficiencyTarget / 100));
  const onTimeDeliveryRate = Math.min(99.4, 92 + (efficiencyTarget * 0.4)).toFixed(1);
  const hoursSavedPerDriver = Math.round(18 + (efficiencyTarget * 1.5));

  return (
    <section className="py-16 relative bg-slate-900 text-white overflow-hidden my-12 rounded-3xl max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 shadow-2xl">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Interactive Sliders */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-wider border border-blue-500/30">
            <Calculator className="w-3.5 h-3.5" />
            Operations Value Simulator
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
            Logistics & Route Optimization <span className="text-blue-400">Impact Calculator</span>
          </h3>

          <p className="text-slate-300 text-sm leading-relaxed">
            Simulate potential operational efficiency, fuel cost savings, and SLA compliance improvements under Vipul Kumar's logistics management.
          </p>

          {/* Slider 1: Fleet Size */}
          <div className="space-y-2 bg-slate-800/80 p-4 rounded-xl border border-slate-700">
            <div className="flex justify-between text-sm font-semibold">
              <span className="text-slate-300 flex items-center gap-2">
                <Truck className="w-4 h-4 text-blue-400" /> Regional Fleet Size:
              </span>
              <span className="text-blue-400 font-bold">{fleetSize} Commercial Vehicles</span>
            </div>
            <input
              type="range"
              min="5"
              max="150"
              value={fleetSize}
              onChange={(e) => setFleetSize(Number(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
          </div>

          {/* Slider 2: Monthly Shipments */}
          <div className="space-y-2 bg-slate-800/80 p-4 rounded-xl border border-slate-700">
            <div className="flex justify-between text-sm font-semibold">
              <span className="text-slate-300 flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-400" /> Monthly Logistics Volume:
              </span>
              <span className="text-emerald-400 font-bold">{monthlyShipments.toLocaleString()} Pickups / Shipments</span>
            </div>
            <input
              type="range"
              min="200"
              max="5000"
              step="100"
              value={monthlyShipments}
              onChange={(e) => setMonthlyShipments(Number(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
          </div>

          {/* Slider 3: Efficiency Gain */}
          <div className="space-y-2 bg-slate-800/80 p-4 rounded-xl border border-slate-700">
            <div className="flex justify-between text-sm font-semibold">
              <span className="text-slate-300 flex items-center gap-2">
                <Fuel className="w-4 h-4 text-amber-400" /> Target Route Efficiency Gain:
              </span>
              <span className="text-amber-400 font-bold">{efficiencyTarget}% Reduction</span>
            </div>
            <input
              type="range"
              min="5"
              max="35"
              value={efficiencyTarget}
              onChange={(e) => setEfficiencyTarget(Number(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-500"
            />
          </div>
        </div>

        {/* Right Output Metrics Display */}
        <div className="lg:col-span-6 glass-panel p-6 sm:p-8 rounded-2xl border border-slate-700 bg-slate-800/90 text-white space-y-6">
          <h4 className="text-lg font-bold text-slate-200 border-b border-slate-700 pb-3 flex items-center justify-between">
            <span>Projected Annual Performance Impact</span>
            <span className="text-xs px-2.5 py-1 rounded bg-blue-500/20 text-blue-300 font-medium">Estimated Metric</span>
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Metric 1 */}
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-700">
              <div className="text-xs text-slate-400 font-medium mb-1">Est. Annual Freight Savings</div>
              <div className="text-2xl sm:text-3xl font-black text-emerald-400">
                ₹{(estimatedAnnualSavings / 100000).toFixed(2)} Lakh
              </div>
              <div className="text-[11px] text-slate-400 mt-1">Via route planning & rate audit</div>
            </div>

            {/* Metric 2 */}
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-700">
              <div className="text-xs text-slate-400 font-medium mb-1">On-Time SLA Delivery Rate</div>
              <div className="text-2xl sm:text-3xl font-black text-blue-400">
                {onTimeDeliveryRate}%
              </div>
              <div className="text-[11px] text-slate-400 mt-1">Up from standard 88% benchmark</div>
            </div>

            {/* Metric 3 */}
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-700">
              <div className="text-xs text-slate-400 font-medium mb-1">Driver Transit Time Saved</div>
              <div className="text-2xl sm:text-3xl font-black text-amber-400">
                {hoursSavedPerDriver} hrs / mo
              </div>
              <div className="text-[11px] text-slate-400 mt-1">Per route vehicle</div>
            </div>

            {/* Metric 4 */}
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-700">
              <div className="text-xs text-slate-400 font-medium mb-1">Hazardous / E-Waste Audit</div>
              <div className="text-2xl sm:text-3xl font-black text-purple-400">
                100%
              </div>
              <div className="text-[11px] text-slate-400 mt-1">Manifest & CPCB Compliance</div>
            </div>

          </div>

          <div className="pt-2 text-center text-xs text-slate-400">
            *Based on historical performance benchmarks achieved in operations and logistics roles.
          </div>
        </div>

      </div>
    </section>
  );
}
