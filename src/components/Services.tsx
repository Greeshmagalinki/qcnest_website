"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Services() {
  const servicesList = [
    {
      title: "Flat Handover Inspection",
      image: "/services-handover.png",
      description:
        "A comprehensive inspection before taking possession of your apartment or villa. We identify workmanship and structural defects, preparing a detailed snag list for builder rectification.",
      points: [
        "Workmanship Snagging",
        "Dampness & Leakage Detection",
        "Architectural Finish Analysis",
        "Electrical & Plumbing Testing",
        "Handover Snag Report",
      ],
    },
    {
      title: "Ongoing Site Quality Inspection",
      image: "/services-ongoing.png",
      description:
        "Regular inspections during construction to verify workmanship, monitor progress, and detect issues before they become covered up and costly to rectify.",
      points: [
        "Concrete & Structural Checks",
        "Brickwork & Plaster Audits",
        "Material Verification",
        "Phase-wise Quality Clearances",
        "Contractor Compliance Audits",
      ],
    },
    {
      title: "Full-Time Project Quality Management (PMC Partnership)",
      image: "/services-pmc.png",
      description:
        "Dedicated Quality Management throughout the project lifecycle. QCNEST partners with developers, builders, and contractors as an independent consultant providing continuous quality oversight.",
      points: [
        "Full-time on-site QA/QC Engineers",
        "Pre-emptive Defect Prevention",
        "Specification Adherence Monitoring",
        "Daily & Weekly Quality Reports",
        "Rework Minimization",
      ],
    },
    {
      title: "One-Time Technical Quality Assessment",
      image: "/services-assessment.png",
      description:
        "A comprehensive quality review at any stage of construction. Provides an expert inspection of defects, workmanship, incomplete works, and compliance gaps.",
      points: [
        "Structural Assessment",
        "Workmanship Compliance Check",
        "Deficiency Snag Mapping",
        "Technical Expert Recommendation",
        "Independent Audit Report",
      ],
    },
    {
      title: "Periodic Construction Quality Audits",
      image: "/services-audit.png",
      description:
        "Scheduled independent audits to maintain construction excellence. Quality is monitored continuously rather than only at project completion. Audits can be weekly, fortnightly, or monthly.",
      points: [
        "Scheduled Quality Benchmarks",
        "Weekly/Monthly Site Audits",
        "Corrective Action Requests",
        "Developer/Contractor Alignment",
        "Independent Compliance Rating",
      ],
    },
    {
      title: "Waterproofing & Dampness Inspection",
      image: "/services-waterproofing.jpg",
      description:
        "Specialized inspection of waterproofing systems for wet areas, bathrooms, terraces, balconies, basements, and walls to identify dampness, leakage, and moisture stains.",
      points: [
        "Wet Area Flood Testing",
        "Thermal Leakage Scan",
        "Moisture Level Mapping",
        "Terrace & Balcony Audits",
        "Water Ingress Proofing Verification",
      ],
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setVisibleCards(3);
      } else if (window.innerWidth >= 768) {
        setVisibleCards(2);
      } else {
        setVisibleCards(1);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = Math.max(0, servicesList.length - visibleCards);

  useEffect(() => {
    setCurrentIndex((prev) => Math.min(prev, maxIndex));
  }, [visibleCards, maxIndex]);

  const nextSlide = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  return (
    <section id="services" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background visual graphics */}
      <div className="absolute inset-0 grid-bg-pattern opacity-25 z-0" />
      <div className="absolute -top-40 -right-40 w-80 h-80 radial-glow z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold tracking-[0.2em] text-[#0B8A4A] uppercase">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2E59] tracking-tight">
            Seven Specialized Pillars. One Unified Promise.
          </h2>
          <div className="w-12 h-1 bg-[#0B8A4A] mx-auto mt-4 rounded" />
          <p className="text-slate-500 text-sm sm:text-base font-medium pt-2">
            Professional inspection services tailored for homeowners, builders, and developers to ensure compliance, safety, and high craftsmanship standards.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative px-2 sm:px-4">
          
          {/* Navigation buttons */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-2 sm:-left-6 z-20">
            <button
              onClick={prevSlide}
              disabled={currentIndex === 0}
              className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 cursor-pointer ${
                currentIndex === 0
                  ? "bg-slate-200 text-slate-400 cursor-not-allowed opacity-50"
                  : "bg-[#E06A3B] text-white hover:bg-[#c0562e] hover:scale-105"
              }`}
              aria-label="Previous Slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>

          <div className="absolute top-1/2 -translate-y-1/2 -right-2 sm:-right-6 z-20">
            <button
              onClick={nextSlide}
              disabled={currentIndex === maxIndex}
              className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shadow-lg border transition-all duration-300 cursor-pointer ${
                currentIndex === maxIndex
                  ? "bg-slate-100 text-slate-300 border-slate-200 cursor-not-allowed opacity-50"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50 hover:scale-105"
              }`}
              aria-label="Next Slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Slides Viewport */}
          <div className="overflow-hidden py-4">
            <div
              className="flex gap-6 transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(calc(-${currentIndex} * (100% + 24px) / ${visibleCards}))`,
              }}
            >
              {servicesList.map((service, index) => (
                <div
                  key={index}
                  className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] shrink-0 flex flex-col"
                >
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-premium hover:shadow-premium-hover flex flex-col justify-between h-full min-h-[580px]"
                  >
                    <div className="space-y-5 text-left">
                      {/* Title */}
                      <h3 className="text-lg sm:text-xl font-bold text-[#0B2E59] tracking-tight leading-snug">
                        {service.title}
                      </h3>
                      
                      {/* Image Banner */}
                      <div className="w-full h-44 rounded-2xl overflow-hidden relative shadow-inner bg-slate-100">
                        <img
                          src={service.image}
                          alt={service.title}
                          className="w-full h-full object-cover select-none"
                          loading="lazy"
                        />
                      </div>
                      
                      {/* Description */}
                      <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    {/* Features points list */}
                    <ul className="space-y-3 mt-6 pt-6 border-t border-slate-100 text-left">
                      {service.points.map((point, pIndex) => (
                        <li
                          key={pIndex}
                          className="flex items-center gap-3 text-slate-700 text-xs sm:text-sm font-semibold"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#E06A3B] shrink-0" />
                          <span className="flex-1">{point}</span>
                          {pIndex === service.points.length - 1 && (
                            <span className="text-[#E06A3B] font-bold text-base select-none">
                              →
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

          {/* Dot Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  currentIndex === i ? "bg-[#E06A3B] w-6" : "bg-slate-200 hover:bg-slate-300"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
