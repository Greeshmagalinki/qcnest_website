import React from "react";

interface LogoProps {
  className?: string;
  variant?: "light" | "dark";
}

export default function Logo({ className = "", variant = "light" }: LogoProps) {
  const qcColor = variant === "light" ? "text-[#0B2E59]" : "text-white";
  const nestColor = "text-[#0B8A4A]";
  const subtitleColor = variant === "light" ? "text-slate-500" : "text-slate-300";
  const lineColor = variant === "light" ? "border-slate-200" : "border-white/20";

  return (
    <div className={`flex flex-col items-center select-none ${className}`}>
      {/* Main Logo Text */}
      <div className="flex items-baseline tracking-tight leading-none font-sans">
        <span className={`text-2xl sm:text-3xl font-extrabold ${qcColor}`}>QC</span>
        <span className={`text-2xl sm:text-3xl font-semibold ${nestColor}`}>NEST</span>
      </div>
      
      {/* Subtitle with centered lines */}
      <div className="flex items-center w-full gap-2 mt-1">
        <div className={`flex-1 border-t ${lineColor}`} />
        <span className={`text-[8px] sm:text-[9px] font-semibold tracking-[0.16em] uppercase ${subtitleColor} whitespace-nowrap`}>
          Construction Management Service
        </span>
        <div className={`flex-1 border-t ${lineColor}`} />
      </div>
    </div>
  );
}
