"use client";

import React from "react";
import { Phone, Mail, MapPin } from "lucide-react";
import Logo from "./ui/Logo";

export default function Footer() {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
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

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Why QCNEST", href: "#why-choose" },
    { name: "Inspection Process", href: "#process" },
    { name: "Industries", href: "#industries" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <footer className="bg-[#0B2E59] text-white pt-16 pb-8 border-t border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg-pattern opacity-5 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 md:grid-cols-12 gap-10">
        
        {/* Logo and Description */}
        <div className="md:col-span-5 space-y-5 text-left">
          <Logo variant="dark" className="scale-95 origin-left" />
          <p className="text-slate-300 text-xs sm:text-sm font-medium leading-relaxed max-w-sm">
            Independent building inspections and construction quality assurance services to safeguard your property investments.
          </p>
          <div className="flex gap-4 pt-2">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 bg-white/5 hover:bg-[#0B8A4A] text-white rounded-xl transition-all duration-300 cursor-pointer hover:scale-105"
              aria-label="LinkedIn Profile"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 bg-white/5 hover:bg-[#0B8A4A] text-white rounded-xl transition-all duration-300 cursor-pointer hover:scale-105"
              aria-label="Instagram Profile"
            >
              <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="md:col-span-3 text-left space-y-4">
          <h4 className="text-sm font-bold tracking-wider uppercase text-emerald-400">
            Quick Links
          </h4>
          <ul className="space-y-2">
            {quickLinks.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="text-[#F5F7FA]/75 hover:text-white text-xs sm:text-sm font-semibold transition-colors duration-200"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="md:col-span-4 text-left space-y-4">
          <h4 className="text-sm font-bold tracking-wider uppercase text-emerald-400">
            Contact
          </h4>
          
          <ul className="space-y-3">
            <li className="flex gap-3 items-start text-xs sm:text-sm text-[#F5F7FA]/75">
              <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>Kondapur, Hyderabad – 500049, Telangana, India</span>
            </li>
            <li className="flex gap-3 items-center text-xs sm:text-sm text-[#F5F7FA]/75">
              <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>+91 9493489538</span>
            </li>
            <li className="flex gap-3 items-center text-xs sm:text-sm text-[#F5F7FA]/75">
              <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>contact@qcnest.com</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Copyright Divider */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
        <p className="text-[11px] sm:text-xs text-[#F5F7FA]/50 font-medium">
          © 2026 QCNEST. All Rights Reserved.
        </p>
        <p className="text-[11px] sm:text-xs text-[#F5F7FA]/40 font-medium">
          Designed with Engineering Integrity
        </p>
      </div>
    </footer>
  );
}
