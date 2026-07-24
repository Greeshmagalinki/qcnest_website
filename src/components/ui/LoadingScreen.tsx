"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "./Logo";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Short artificial delay to show loader and load assets
    const timer = setTimeout(() => {
      setLoading(false);
      // Re-enable scrolling on body
      document.body.style.overflow = "unset";
    }, 1800);
    
    // Disable scrolling when loading screen is visible
    document.body.style.overflow = "hidden";
    
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "unset";
    };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-100 flex flex-col items-center justify-center bg-[#0B2E59]"
        >
          {/* Subtle grid background for engineering feel */}
          <div className="absolute inset-0 bg-size-40 grid-bg-pattern opacity-10" />
          <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at center, rgba(11, 138, 74, 0.15) 0%, transparent 80%)" }} />
          
          <div className="relative flex flex-col items-center px-6">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                duration: 0.8,
                ease: "easeOut",
              }}
              className="mb-8 scale-110 sm:scale-125"
            >
              <Logo variant="dark" />
            </motion.div>
            
            {/* Loading tracker */}
            <div className="relative w-40 sm:w-48 h-[3px] bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{
                  duration: 1.5,
                  ease: "easeInOut",
                }}
                className="absolute inset-y-0 left-0 w-full bg-[#0B8A4A] rounded-full"
              />
            </div>
            
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 0.6 }}
              className="mt-3 text-[9px] font-semibold tracking-[0.25em] text-white uppercase text-center"
            >
              INDEPENDENT QUALITY ASSURANCE
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
