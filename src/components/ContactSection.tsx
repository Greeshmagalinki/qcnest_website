"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, CheckCircle, Loader2 } from "lucide-react";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [serviceRequired, setServiceRequired] = useState("Flat Handover Inspection");
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [apiError, setApiError] = useState("");

  const validate = (): boolean => {
    const tempErrors: Record<string, string> = {};
    let isValid = true;

    if (!name.trim()) {
      tempErrors.name = "Name is required";
      isValid = false;
    }
    
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phone) {
      tempErrors.phone = "Phone number is required";
      isValid = false;
    } else if (!phoneRegex.test(phone)) {
      tempErrors.phone = "Please enter a valid 10-digit phone number";
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      tempErrors.email = "Email is required";
      isValid = false;
    } else if (!emailRegex.test(email)) {
      tempErrors.email = "Please enter a valid email address";
      isValid = false;
    }

    if (!message.trim()) {
      tempErrors.message = "Message details are required";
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
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, serviceRequired, message }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to submit message. Please try again.");
      }

      setIsSuccess(true);
      setIsSubmitting(false);
      
      // Reset form
      setName("");
      setPhone("");
      setEmail("");
      setServiceRequired("Flat Handover Inspection");
      setMessage("");

    } catch (err: any) {
      setApiError(err.message || "An unexpected error occurred.");
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg-pattern opacity-25 z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Details & Google Map */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <div className="space-y-3">
              <span className="text-xs font-bold tracking-[0.2em] text-[#0B8A4A] uppercase">
                Get In Touch
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2E59] tracking-tight">
                Let's Build with Confidence
              </h2>
              <div className="w-12 h-1 bg-[#0B8A4A] rounded mt-2" />
            </div>

            <p className="text-slate-600 text-sm sm:text-base font-medium leading-relaxed">
              Whether you're buying a new home, managing a project, or delivering a completed building,
              QCNEST is here to help ensure quality at every stage.
            </p>
            <p className="text-[#0B8A4A] text-sm sm:text-base font-bold italic leading-relaxed">
              *Get in touch today to schedule your inspection*
            </p>

            {/* Info details */}
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="p-3 bg-white border border-slate-100 rounded-xl text-[#0B8A4A] shadow-sm shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm sm:text-base">Office Address</h4>
                  <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-0.5">
                    Kondapur, Hyderabad – 500049,<br />Telangana, India
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="p-3 bg-white border border-slate-100 rounded-xl text-[#0B8A4A] shadow-sm shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm sm:text-base">Phone Call</h4>
                  <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-0.5">
                    +91 9493489538
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="p-3 bg-white border border-slate-100 rounded-xl text-[#0B8A4A] shadow-sm shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm sm:text-base">Email Support</h4>
                  <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-0.5">
                    contact@qcnest.com
                  </p>
                </div>
              </div>
            </div>


          </div>

          {/* Right Column: Contact/Booking Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 border border-slate-100 rounded-3xl shadow-premium">
            {isSuccess ? (
              <div className="py-12 flex flex-col items-center text-center">
                <div className="p-3.5 bg-emerald-50 text-[#0B8A4A] rounded-full mb-4">
                  <CheckCircle className="w-12 h-12 animate-bounce" />
                </div>
                <h3 className="text-2xl font-bold text-[#0B2E59] mb-3">
                  Inspection Scheduled Successfully!
                </h3>
                <p className="text-slate-500 font-medium text-sm max-w-md">
                  Thank you for booking with QCNEST. One of our Senior Quality Inspectors will review your requirements and reach out to you within 24 hours.
                </p>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="mt-8 px-6 py-2.5 bg-[#0B2E59] hover:bg-[#0B8A4A] text-white text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer"
                >
                  Schedule Another Inspection
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-xl font-bold text-[#0B2E59] mb-4">
                  Book Quality Inspection
                </h3>
                
                {apiError && (
                  <div className="p-3 text-xs text-red-600 bg-red-50 rounded-lg border border-red-100">
                    {apiError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="text-left">
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your Name"
                      className={`w-full px-4 py-2.5 text-sm bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                        errors.name
                          ? "border-red-300 focus:ring-red-200"
                          : "border-slate-200 focus:ring-primary/20 focus:border-primary"
                      }`}
                    />
                    {errors.name && (
                      <p className="text-[11px] text-red-500 mt-1 font-medium">{errors.name}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div className="text-left">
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
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email */}
                  <div className="text-left">
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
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

                  {/* Service Required */}
                  <div className="text-left">
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Service Required *
                    </label>
                    <select
                      value={serviceRequired}
                      onChange={(e) => setServiceRequired(e.target.value)}
                      className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-slate-700"
                    >
                      <option value="Flat Handover Inspection">Flat Handover Inspection</option>
                      <option value="Ongoing Site Quality Inspection">Ongoing Site Quality Inspection</option>
                      <option value="PMC Partnership">PMC Partnership</option>
                      <option value="One-Time Technical Assessment">One-Time Technical Assessment</option>
                      <option value="Periodic Quality Audits">Periodic Quality Audits</option>
                      <option value="Waterproofing Inspection">Waterproofing Inspection</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="text-left">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Message / Project Details *
                  </label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={4}
                    placeholder="Provide information about your property size, stages, and developer..."
                    className={`w-full px-4 py-2.5 text-sm bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                      errors.message
                        ? "border-red-300 focus:ring-red-200"
                        : "border-slate-200 focus:ring-primary/20 focus:border-primary"
                    }`}
                  />
                  {errors.message && (
                    <p className="text-[11px] text-red-500 mt-1 font-medium">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-[#0B2E59] hover:bg-[#0B8A4A] text-white font-bold text-sm rounded-xl transition-all duration-300 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed group shadow-md shadow-primary/10 hover:shadow-secondary/15"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Scheduling Inspection...
                    </>
                  ) : (
                    <>
                      Schedule Inspection
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
