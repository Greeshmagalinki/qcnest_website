"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Building2,
  Home,
  Key,
  HardHat,
  Briefcase,
  Wrench,
  Ruler,
  Paintbrush,
  TrendingUp,
  Building,
} from "lucide-react";

export default function Industries() {
  const industries = [
    { title: "Apartment Owners", icon: <Building2 className="w-5 h-5" /> },
    { title: "Villa Owners", icon: <Home className="w-5 h-5" /> },
    { title: "Home Buyers", icon: <Key className="w-5 h-5" /> },
    { title: "Builders", icon: <HardHat className="w-5 h-5" /> },
    { title: "Developers", icon: <Briefcase className="w-5 h-5" /> },
    { title: "Contractors", icon: <Wrench className="w-5 h-5" /> },
    { title: "Architects", icon: <Ruler className="w-5 h-5" /> },
    { title: "Interior Designers", icon: <Paintbrush className="w-5 h-5" /> },
    { title: "Real Estate Investors", icon: <TrendingUp className="w-5 h-5" /> },
    { title: "Property Management Companies", icon: <Building className="w-5 h-5" /> },
  ];

  return (
    <section id="industries" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold tracking-[0.2em] text-[#0B8A4A] uppercase">
            Sectors We Serve
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2E59] tracking-tight">
            Industries We Serve
          </h2>
          <div className="w-12 h-1 bg-[#0B8A4A] mx-auto mt-4 rounded" />
          <p className="text-slate-500 text-sm sm:text-base font-medium pt-2">
            Bringing independent engineering oversight and quality control standards across all scales of residential and commercial projects.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {industries.map((industry, index) => (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              whileHover={{ y: -5, borderColor: "rgba(11,138,74,0.3)" }}
              key={index}
              className="p-5 sm:p-6 bg-slate-50 border border-slate-100 rounded-2xl shadow-sm text-left flex flex-col justify-between items-start min-h-[120px] transition-all duration-300 group cursor-default select-none"
            >
              <div className="p-3 bg-[#0B2E59]/5 text-[#0B2E59] rounded-xl group-hover:bg-[#0B8A4A]/10 group-hover:text-[#0B8A4A] transition-colors duration-300">
                {industry.icon}
              </div>
              
              <h3 className="font-bold text-[#0B2E59] text-xs sm:text-sm tracking-tight mt-4 leading-snug">
                {industry.title}
              </h3>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
