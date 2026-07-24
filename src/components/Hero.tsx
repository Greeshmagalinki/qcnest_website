"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Shield, FileText } from "lucide-react";

interface HeroProps {
  onOpenSampleModal: () => void;
}

export default function Hero({ onOpenSampleModal }: HeroProps) {
  const handleScrollToAbout = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.querySelector("#about");
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 flex items-center justify-start overflow-hidden bg-slate-50">
      {/* Background Engineering Grids & Glows */}
      <div className="absolute inset-0 grid-bg-pattern opacity-40 z-0" />
      <div className="absolute inset-0 radial-glow z-0" />
      <div className="absolute -bottom-20 left-10 w-[500px] h-[500px] bg-gradient-to-tr from-slate-100 to-transparent rounded-full filter blur-3xl z-0" />

      {/* Decorative construction line grids */}
      <div className="absolute top-0 left-[20%] w-[1px] h-full bg-slate-200/50 hidden md:block" />
      <div className="absolute top-0 left-[50%] w-[1px] h-full bg-slate-200/50 hidden md:block" />
      <div className="absolute top-0 left-[80%] w-[1px] h-full bg-slate-200/50 hidden md:block" />
      
      {/* Right Side Building Image - Blended into background */}
      <div className="absolute right-0 bottom-0 top-0 w-full lg:w-1/2 opacity-35 lg:opacity-85 z-0 pointer-events-none">
        {/* Gradients to fade building into background */}
        <div className="absolute inset-y-0 left-0 w-full lg:w-32 bg-gradient-to-r from-slate-50 to-transparent z-10" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-50 to-transparent z-10" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-slate-50 to-transparent z-10" />
        {/* In mobile, we fade the image more so text is readable overlayed */}
        <div className="absolute inset-0 bg-slate-50/70 lg:hidden z-10" />
        
        <img
          src="/modern-building.png"
          alt="QCNEST Building Inspection"
          className="w-full h-full object-cover object-right"
        />
      </div>

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 text-left">
        <div className="max-w-2xl space-y-6">
          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#0B2E59]/5 border border-[#0B2E59]/10 rounded-full text-[#0B2E59] text-xs font-bold tracking-wide uppercase"
          >
            <Shield className="w-3.5 h-3.5 text-[#0B2E59]" />
            Independent & Accredited Quality Audits
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#0B2E59] leading-[1.15] tracking-tight"
          >
            Quality You Can Trust.<br />
            <span className="text-[#0B8A4A]">Every Inspection.</span><br />
            Every Time.
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-600 text-sm sm:text-base xl:text-lg max-w-xl font-medium leading-relaxed"
          >
            QCNEST provides independent building quality inspections for residential and commercial projects.
            We help homeowners, builders, developers, and investors identify construction defects,
            ensure quality standards, and deliver confidence before handover.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex items-center gap-6 pt-4"
          >
            <button
              onClick={onOpenSampleModal}
              className="flex items-center justify-center gap-2 px-8 py-3.5 bg-[#0B2E59] hover:bg-[#0B8A4A] text-white font-bold text-sm rounded-xl transition-all duration-300 shadow-lg shadow-primary/10 hover:shadow-secondary/15 cursor-pointer group"
            >
              <FileText className="w-4 h-4" />
              Sample Report
            </button>
            
            <button
              onClick={handleScrollToAbout}
              className="group flex items-center gap-2 text-slate-700 hover:text-[#0B2E59] font-bold text-sm transition-colors duration-300 cursor-pointer"
            >
              Learn More
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
