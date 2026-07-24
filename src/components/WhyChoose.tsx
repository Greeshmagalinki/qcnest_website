"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, TrendingUp, AlertTriangle } from "lucide-react";

export default function WhyChoose() {
  const reasons = [
    "Independent and unbiased inspections",
    "Experienced quality engineers",
    "Detailed inspection reports",
    "Photo-supported observations",
    "Industry-standard inspection procedures",
    "Fast turnaround time (48–72 Hours)",
    "Transparent reporting",
    "Residential & Commercial Expertise",
  ];

  return (
    <section id="why-choose" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-stretch">
          
          {/* Left Column: List of reasons */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6 text-left">
            <div className="space-y-3">
              <span className="text-xs font-bold tracking-[0.2em] text-[#0B8A4A] uppercase">
                The QCNEST Edge
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2E59] tracking-tight">
                Why Choose QCNEST
              </h2>
              <div className="w-12 h-1 bg-[#0B8A4A] rounded mt-2" />
            </div>

            <p className="text-slate-600 text-sm sm:text-base font-medium leading-relaxed max-w-xl">
              We act as your technical eyes, ensuring workmanship specifications are followed, materials are of standard quality, and contractors remain accountable.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {reasons.map((reason, index) => (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  key={index}
                  className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#0B8A4A] shrink-0 mt-0.5" />
                  <span className="font-semibold text-slate-700 text-xs sm:text-sm leading-snug">
                    {reason}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Statistics Highlight cards */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            {/* Stat Card 1: Snag percentage */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex-1 p-6 sm:p-8 bg-[#0B2E59] text-white rounded-3xl shadow-premium border border-white/10 flex flex-col justify-between group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-bl-full pointer-events-none" />
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-white/10 text-white rounded-xl">
                  <AlertTriangle className="w-5 h-5 text-amber-400" />
                </div>
                <span className="text-[10px] sm:text-xs font-bold tracking-wider uppercase text-white/70">
                  Critical Defect Stat
                </span>
              </div>
              
              <div className="space-y-2 mt-2">
                <span className="text-4xl sm:text-5xl font-black tracking-tight block text-[#15AA5F]">
                  100%
                </span>
                <p className="text-xs sm:text-sm font-semibold text-slate-200 leading-normal">
                  of handovers inspected have <span className="text-amber-400 font-bold underline">50+ snags</span> completely unnoticed by property owners prior to audit.
                </p>
              </div>
            </motion.div>

            {/* Stat Card 2: Client savings */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="flex-1 p-6 sm:p-8 bg-slate-50 border border-slate-200 rounded-3xl shadow-premium flex flex-col justify-between group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-slate-200/20 rounded-bl-full pointer-events-none" />
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-[#0B8A4A]/10 text-[#0B8A4A] rounded-xl">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <span className="text-[10px] sm:text-xs font-bold tracking-wider uppercase text-slate-500">
                  Financial Safeguard
                </span>
              </div>

              <div className="space-y-2 mt-2">
                <span className="text-4xl sm:text-5xl font-black tracking-tight block text-[#0B2E59]">
                  ₹2.5 Lakhs+
                </span>
                <p className="text-xs sm:text-sm font-semibold text-slate-600 leading-normal">
                  Average client rectification savings on plumbing, structural waterproofing, and architectural finishing defects.
                </p>
              </div>
            </motion.div>

          </div>
          
        </div>
      </div>
    </section>
  );
}
