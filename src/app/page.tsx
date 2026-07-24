"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import WhyChoose from "@/components/WhyChoose";
import MissionVision from "@/components/MissionVision";
import Process from "@/components/Process";
import Industries from "@/components/Industries";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import SampleReportModal from "@/components/SampleReportModal";

export default function Home() {
  const [isSampleModalOpen, setIsSampleModalOpen] = useState(false);

  return (
    <>
      {/* Sticky navigation header */}
      <Navbar onOpenSampleModal={() => setIsSampleModalOpen(true)} />
      
      {/* Visual sections */}
      <Hero onOpenSampleModal={() => setIsSampleModalOpen(true)} />
      <About />
      <Services />
      <WhyChoose />
      <MissionVision />
      <Process />
      <Industries />
      <ContactSection />
      
      {/* Corporate footer */}
      <Footer />
      
      {/* Lead collection popup overlay */}
      <SampleReportModal
        isOpen={isSampleModalOpen}
        onClose={() => setIsSampleModalOpen(false)}
      />
    </>
  );
}
