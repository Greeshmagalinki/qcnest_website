"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, FileText, Download, CheckCircle, Loader2 } from "lucide-react";
import confetti from "canvas-confetti";

interface SampleReportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  city?: string;
}

export default function SampleReportModal({ isOpen, onClose }: SampleReportModalProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [apiError, setApiError] = useState("");

  const validate = (): boolean => {
    const tempErrors: FormErrors = {};
    let isValid = true;

    if (!fullName.trim()) {
      tempErrors.fullName = "Full name is required";
      isValid = false;
    } else if (fullName.trim().length < 3) {
      tempErrors.fullName = "Name must be at least 3 characters";
      isValid = false;
    }

    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phone) {
      tempErrors.phone = "Phone number is required";
      isValid = false;
    } else if (!phoneRegex.test(phone)) {
      tempErrors.phone = "Please enter a valid 10-digit Indian phone number";
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      tempErrors.email = "Email address is required";
      isValid = false;
    } else if (!emailRegex.test(email)) {
      tempErrors.email = "Please enter a valid email address";
      isValid = false;
    }

    if (!city.trim()) {
      tempErrors.city = "City is required";
      isValid = false;
    } else if (city.trim().length < 2) {
      tempErrors.city = "City must be at least 2 characters";
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError("");

    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/sample-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, phone, email, city }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to submit request. Please try again.");
      }

      // Success
      setIsSuccess(true);
      setIsSubmitting(false);

      // Trigger Confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#0B2E59", "#0B8A4A", "#F5F7FA"],
      });

      // Automatically open the PDF in a new tab
      window.open("/qcnest-sample-report.pdf", "_blank");

    } catch (err: any) {
      setApiError(err.message || "An unexpected error occurred.");
      setIsSubmitting(false);
    }
  };

  const triggerDownload = () => {
    const link = document.createElement("a");
    link.href = "/qcnest-sample-report.pdf";
    link.download = "qcnest-sample-report.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleClose = () => {
    // Reset state on close
    setFullName("");
    setPhone("");
    setEmail("");
    setCity("");
    setErrors({});
    setIsSuccess(false);
    setApiError("");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
          {/* Glassmorphic Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-10"
          >
            {/* Design accents */}
            <div className="h-1.5 w-full bg-gradient-to-r from-[#0B2E59] via-[#0B8A4A] to-[#0B2E59]" />

            <button
              onClick={handleClose}
              type="button"
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-lg hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-6 sm:p-8">
              {!isSuccess ? (
                <>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2.5 bg-[#0B2E59]/5 text-[#0B2E59] rounded-xl">
                      <FileText className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#0B2E59] leading-tight">
                        Get Your Free Sample Inspection Report
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Provide your details below to access the sample PDF.
                      </p>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4 mt-6">
                    {apiError && (
                      <div className="p-3 text-xs text-red-600 bg-red-50 rounded-lg border border-red-100">
                        {apiError}
                      </div>
                    )}

                    {/* Full Name */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="John Doe"
                        className={`w-full px-4 py-2.5 text-sm bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                          errors.fullName
                            ? "border-red-300 focus:ring-red-200"
                            : "border-slate-200 focus:ring-primary/20 focus:border-primary"
                        }`}
                      />
                      {errors.fullName && (
                        <p className="text-[11px] text-red-500 mt-1 font-medium">{errors.fullName}</p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                        placeholder="e.g. 9876543210"
                        className={`w-full px-4 py-2.5 text-sm bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                          errors.phone
                            ? "border-red-300 focus:ring-red-200"
                            : "border-slate-200 focus:ring-primary/20 focus:border-primary"
                        }`}
                      />
                      {errors.phone && (
                        <p className="text-[11px] text-red-500 mt-1 font-medium">{errors.phone}</p>
                      )}
                    </div>

                    {/* Email Address */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@example.com"
                        className={`w-full px-4 py-2.5 text-sm bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                          errors.email
                            ? "border-red-300 focus:ring-red-200"
                            : "border-slate-200 focus:ring-primary/20 focus:border-primary"
                        }`}
                      />
                      {errors.email && (
                        <p className="text-[11px] text-red-500 mt-1 font-medium">{errors.email}</p>
                      )}
                    </div>

                    {/* City */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        City *
                      </label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="e.g. Hyderabad"
                        className={`w-full px-4 py-2.5 text-sm bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                          errors.city
                            ? "border-red-300 focus:ring-red-200"
                            : "border-slate-200 focus:ring-primary/20 focus:border-primary"
                        }`}
                      />
                      {errors.city && (
                        <p className="text-[11px] text-red-500 mt-1 font-medium">{errors.city}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 mt-6 py-3 bg-[#0B2E59] text-white font-semibold text-sm rounded-xl hover:bg-[#061C37] focus:outline-none transition-colors duration-300 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed group shadow-md shadow-primary/10"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Processing Request...
                        </>
                      ) : (
                        <>
                          Access Sample Report
                          <FileText className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                        </>
                      )}
                    </button>
                  </form>
                </>
              ) : (
                <div className="flex flex-col items-center text-center py-4">
                  <div className="p-3 bg-[#0B8A4A]/10 text-[#0B8A4A] rounded-full mb-4">
                    <CheckCircle className="w-12 h-12" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-[#0B2E59] mb-2">
                    Thank you! Your sample report is ready.
                  </h3>
                  
                  <p className="text-xs text-slate-500 max-w-sm mb-6">
                    We have opened the PDF report in a new tab. If it did not open automatically, you can view or download it directly below.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3 w-full">
                    <button
                      onClick={() => window.open("/qcnest-sample-report.pdf", "_blank")}
                      className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-[#0B2E59] font-semibold text-sm rounded-xl transition-colors duration-300 cursor-pointer text-center"
                    >
                      View in Tab
                    </button>
                    
                    <button
                      onClick={triggerDownload}
                      className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#0B8A4A] hover:bg-[#075E32] text-white font-semibold text-sm rounded-xl transition-colors duration-300 cursor-pointer shadow-md shadow-secondary/10"
                    >
                      <Download className="w-4 h-4" />
                      Download PDF
                    </button>
                  </div>

                  <button
                    onClick={handleClose}
                    className="mt-6 text-xs text-slate-400 hover:text-slate-600 transition-colors underline cursor-pointer"
                  >
                    Close Window
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
