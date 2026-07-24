"use client";

import React from "react";
import { motion } from "framer-motion";
import { Compass, Eye } from "lucide-react";

export default function MissionVision() {
  return (
    <section className="py-16 bg-[#0B2E59] text-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 grid-bg-pattern opacity-10" />
      <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 50% 50%, rgba(11, 138, 74, 0.15) 0%, transparent 75%)" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            whileHover={{ scale: 1.01, y: -4 }}
            className="p-8 sm:p-10 bg-white/5 border border-white/10 rounded-3xl shadow-premium backdrop-blur-sm flex flex-col items-start text-left space-y-4"
          >
            <div className="p-3 bg-[#0B8A4A] text-white rounded-2xl shadow-md shadow-[#0B8A4A]/25">
              <Compass className="w-6 h-6" />
            </div>
            
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight">
              Our Mission
            </h3>
            
            <p className="text-slate-300 text-xs sm:text-sm font-medium leading-relaxed">
              To improve construction quality by providing reliable, transparent, and professional inspection services
              that help clients make informed decisions and ensure long-lasting, safe buildings.
            </p>
          </motion.div>

          {/* Vision Card */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            whileHover={{ scale: 1.01, y: -4 }}
            className="p-8 sm:p-10 bg-white/5 border border-white/10 rounded-3xl shadow-premium backdrop-blur-sm flex flex-col items-start text-left space-y-4"
          >
            <div className="p-3 bg-[#0B8A4A] text-white rounded-2xl shadow-md shadow-[#0B8A4A]/25">
              <Eye className="w-6 h-6" />
            </div>

            <h3 className="text-xl sm:text-2xl font-bold tracking-tight">
              Our Vision
            </h3>

            <p className="text-slate-300 text-xs sm:text-sm font-medium leading-relaxed">
              To become one of India's most trusted independent building quality inspection companies,
              known for engineering excellence, professional integrity, and high customer satisfaction.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
