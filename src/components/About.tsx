"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import AnimatedCounter from "./ui/AnimatedCounter";

export default function About() {
  const inspectionItems = [
    "Workmanship & Finishes",
    "Structural Elements",
    "Waterproofing & Dampness",
    "Flooring & Wall Tiling",
    "Plastering & Painting",
    "Doors, Windows & Fittings",
    "Electrical Safety & Layout",
    "Plumbing & Drainage Systems",
  ];

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Grid: Inspection Scope visual representation */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative p-6 sm:p-8 bg-slate-50 border border-slate-200 rounded-3xl shadow-premium">
              {/* Engineering Blueprint Graphic Accents */}
              <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-[#0B8A4A]/25 rounded-tr-3xl" />
              <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-[#0B2E59]/25 rounded-bl-3xl" />

              <h4 className="text-sm font-bold text-[#0B2E59] tracking-wider uppercase mb-6 flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-[#0B2E59] rounded-sm" />
                Scope of Inspection
              </h4>
              
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                {inspectionItems.map((item, index) => (
                  <motion.li
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    key={index}
                    className="flex items-center gap-3 text-slate-700 text-xs sm:text-sm font-semibold"
                  >
                    <div className="p-1 bg-[#0B8A4A]/10 text-[#0B8A4A] rounded-lg">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Grid: Text Content & Stats */}
          <div className="lg:col-span-7 space-y-6 text-left order-1 lg:order-2">
            <div className="space-y-3">
              <span className="text-xs font-bold tracking-[0.2em] text-[#0B8A4A] uppercase">
                Who We Are
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2E59] leading-tight">
                Building Better Through Quality
              </h2>
            </div>

            <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
              <p>
                At QCNEST, we believe every property deserves a thorough quality inspection before it reaches
                its owner. Our independent perspective safeguards your real estate investment from hidden construction liabilities.
              </p>
              <p>
                Our experienced inspection team evaluates workmanship, finishes, structural elements,
                waterproofing, flooring, plastering, painting, doors, windows, electrical, plumbing, and
                other critical construction components.
              </p>
              <p>
                Whether you're purchasing your dream home, managing a construction project, or preparing
                for handover, QCNEST ensures your property meets the expected quality standards.
              </p>
            </div>

            {/* Stats Dashboard Grid */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-100">
              <div className="space-y-1">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B2E59]">
                  <AnimatedCounter value={100} suffix="%" />
                </div>
                <div className="text-[10px] sm:text-xs font-semibold text-slate-500 uppercase leading-snug tracking-wide">
                  Unbiased & Independent
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B2E59]">
                  <AnimatedCounter value={500} suffix="+" />
                </div>
                <div className="text-[10px] sm:text-xs font-semibold text-slate-500 uppercase leading-snug tracking-wide">
                  Inspections Completed
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B2E59]">
                  <AnimatedCounter value={5} suffix="+" />
                </div>
                <div className="text-[10px] sm:text-xs font-semibold text-slate-500 uppercase leading-snug tracking-wide">
                  Years of Experience
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
