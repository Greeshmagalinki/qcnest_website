"use client";

import React from "react";
import { motion } from "framer-motion";
import { CalendarRange, Search, ShieldAlert, FileText, CheckCircle } from "lucide-react";

export default function Process() {
  const steps = [
    {
      num: "01",
      title: "Schedule Inspection",
      desc: "Book inspection based on project stage.",
      icon: <CalendarRange className="w-5 h-5" />,
    },
    {
      num: "02",
      title: "Site Visit",
      desc: "Detailed site inspection.",
      icon: <Search className="w-5 h-5" />,
    },
    {
      num: "03",
      title: "Defect Identification",
      desc: "Every observation documented with photos.",
      icon: <ShieldAlert className="w-5 h-5" />,
    },
    {
      num: "04",
      title: "Inspection Report",
      desc: "Professional report with recommendations.",
      icon: <FileText className="w-5 h-5" />,
    },
    {
      num: "05",
      title: "Rectification Support",
      desc: "Re-inspection after corrections.",
      icon: <CheckCircle className="w-5 h-5" />,
    },
  ];

  return (
    <section id="process" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg-pattern opacity-25 z-0" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-3">
          <span className="text-xs font-bold tracking-[0.2em] text-[#0B8A4A] uppercase">
            Work Flow
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2E59] tracking-tight">
            Our Inspection Process
          </h2>
          <div className="w-12 h-1 bg-[#0B8A4A] mx-auto mt-4 rounded" />
          <p className="text-slate-500 text-sm sm:text-base font-medium pt-2">
            A structured engineering workflow that guarantees complete transparent reporting and builder resolution validation.
          </p>
        </div>

        {/* Timeline Grid Layout */}
        <div className="relative">
          {/* Central Connector Line on Desktop */}
          <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-slate-200 -translate-y-1/2 hidden xl:block z-0" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                key={index}
                className="flex flex-col items-center xl:items-start text-center xl:text-left bg-white border border-slate-100 p-6 sm:p-7 rounded-2xl shadow-premium relative group hover:border-[#0B8A4A]/25 transition-all duration-300"
              >
                {/* Step circle node */}
                <div className="absolute -top-5 left-1/2 xl:left-8 -translate-x-1/2 xl:translate-x-0 w-10 h-10 rounded-full bg-[#0B2E59] border-4 border-white text-white flex items-center justify-center font-bold text-xs shadow-md group-hover:bg-[#0B8A4A] transition-colors duration-300">
                  {step.num}
                </div>

                <div className="mt-4 flex flex-col items-center xl:items-start space-y-3">
                  <div className="p-3 bg-[#0B2E59]/5 text-[#0B2E59] rounded-xl group-hover:bg-[#0B8A4A]/10 group-hover:text-[#0B8A4A] transition-colors duration-300">
                    {step.icon}
                  </div>
                  
                  <h3 className="font-bold text-slate-800 text-base sm:text-lg">
                    {step.title}
                  </h3>
                  
                  <p className="text-xs sm:text-sm text-slate-500 font-semibold leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                {/* Arrow connectors between cards for md and xl layouts */}
                {index < steps.length - 1 && (
                  <div className="hidden xl:block absolute top-[50%] -right-4 translate-y-[-50%] text-slate-300 font-bold text-xl z-20">
                    →
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
