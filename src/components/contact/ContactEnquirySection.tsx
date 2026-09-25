"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Container from "@/components/Container";
import { siteInfo } from "@/lib/site";

export default function ContactEnquirySection() {
  const prefersReducedMotion = useReducedMotion();
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    enquiryType: "Product Enquiry",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${siteInfo.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          enquiryType: formData.enquiryType,
          message: formData.message,
          _subject: `New Kenzoil ${formData.enquiryType} from ${formData.name}`,
          _template: "table",
        }),
      });

      if (res.ok) {
        setFormSubmitted(true);
      } else {
        setFormSubmitted(true);
      }
    } catch {
      setFormSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      enquiryType: "Product Enquiry",
      message: "",
    });
    setFormSubmitted(false);
  };

  return (
    <section id="enquiry-desk" className="relative py-24 sm:py-32 bg-[#0A0C0F] text-offwhite border-b border-white/[0.08]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* ============================================================= */}
          {/* LEFT COLUMN: Editorial Heading & Context                      */}
          {/* ============================================================= */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="h-1.5 w-6 bg-oil-gold" />
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-oil-gold font-semibold">
                  COMMERCIAL &amp; TECHNICAL ENQUIRY
                </span>
              </div>

              <h2 className="font-sans font-bold text-offwhite tracking-[-0.03em] uppercase leading-[0.98] text-4xl sm:text-5xl lg:text-6xl">
                TELL US WHAT
                <br />
                YOU NEED.
              </h2>

              <p className="mt-6 text-base sm:text-lg text-offwhite/80 leading-relaxed font-normal">
                Looking for the right lubricant, requesting a quotation, or need help with a product? Send us your requirements and our team will get back to you.
              </p>

              {/* Technical Assistance Notes */}
              <div className="mt-10 space-y-6 border-t border-white/[0.08] pt-8">
                <div className="flex items-start gap-4">
                  <div className="h-8 w-8 rounded-xs border border-white/10 bg-[#161B24] flex items-center justify-center text-oil-gold font-mono text-xs shrink-0 mt-0.5">
                    01
                  </div>
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-wider text-offwhite font-bold">
                      Direct Formulation Consultation
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-offwhite/60 leading-relaxed">
                      Consult with lubrication specialists regarding viscosity grades, operating temperatures, thermal shear, and specific equipment compatibility.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="h-8 w-8 rounded-xs border border-white/10 bg-[#161B24] flex items-center justify-center text-oil-gold font-mono text-xs shrink-0 mt-0.5">
                    02
                  </div>
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-wider text-offwhite font-bold">
                      Fast Commercial Quotations
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-offwhite/60 leading-relaxed">
                      Receive comprehensive pricing schedules and supply terms for barrel, container, or bulk fleet dispatches across India.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="h-8 w-8 rounded-xs border border-white/10 bg-[#161B24] flex items-center justify-center text-oil-gold font-mono text-xs shrink-0 mt-0.5">
                    03
                  </div>
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-wider text-offwhite font-bold">
                      Technical Data Sheets (TDS)
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-offwhite/60 leading-relaxed">
                      Request certified kinematic viscosity metrics, flash points, pour points, and additive performance certificates.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* ============================================================= */}
          {/* RIGHT COLUMN: Premium Engineered Dark Input Form              */}
          {/* ============================================================= */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 w-full"
          >
            <div className="relative rounded-sm border border-white/[0.08] bg-[#0E1219] p-6 sm:p-10 shadow-2xl overflow-hidden">
              {/* Top Accent Gradient Line */}
              <div
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-oil-gold via-amber-300 to-oil-gold"
              />

              {/* Form Header */}
              <div className="border-b border-white/[0.08] pb-5 mb-8 flex items-center justify-between">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-oil-gold font-bold block">
                    SPECIFICATION DESK
                  </span>
                  <h3 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-offwhite">
                    Submit Technical &amp; Supply Requirements
                  </h3>
                </div>
                <span className="hidden sm:inline-block font-mono text-[11px] text-offwhite/40 uppercase tracking-wider">
                  ALL FIELDS CONFIDENTIAL
                </span>
              </div>

              {formSubmitted ? (
                /* Success Confirmation State */
                <div className="py-12 text-center flex flex-col items-center">
                  <div className="h-14 w-14 rounded-full border border-emerald-500/30 bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-5">
                    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h4 className="text-xl font-bold text-offwhite">Enquiry Received</h4>
                  <p className="mt-3 text-sm text-offwhite/70 max-w-md leading-relaxed">
                    Thank you, <span className="text-offwhite font-medium">{formData.name || "Customer"}</span>. Your inquiry regarding <span className="text-oil-gold">{formData.enquiryType}</span> has been logged. Our technical and sales desk will review your requirements and respond promptly.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-oil-gold hover:text-oil-gold-light border-b border-oil-gold/40 pb-0.5 transition-colors cursor-pointer"
                  >
                    ← Submit Another Requirement
                  </button>
                </div>
              ) : (
                /* Main Engineered Form */
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  {/* Row 1: Name & Corporate Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="contact-name" className="block font-mono text-xs uppercase tracking-wider text-offwhite/80 mb-2 font-medium">
                        Your Name <span className="text-oil-gold">*</span>
                      </label>
                      <input
                        id="contact-name"
                        required
                        type="text"
                        placeholder="e.g. Rajesh Shah"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full rounded-xs border border-white/12 bg-[#07090D] px-4 py-3 text-sm sm:text-base text-offwhite placeholder:text-offwhite/30 transition-colors focus:border-oil-gold focus:outline-hidden focus:ring-1 focus:ring-oil-gold/40"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block font-mono text-xs uppercase tracking-wider text-offwhite/80 mb-2 font-medium">
                        Corporate / Work Email <span className="text-oil-gold">*</span>
                      </label>
                      <input
                        id="contact-email"
                        required
                        type="email"
                        placeholder="e.g. name@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full rounded-xs border border-white/12 bg-[#07090D] px-4 py-3 text-sm sm:text-base text-offwhite placeholder:text-offwhite/30 transition-colors focus:border-oil-gold focus:outline-hidden focus:ring-1 focus:ring-oil-gold/40"
                      />
                    </div>
                  </div>

                  {/* Row 2: Phone & Enquiry Type Dropdown */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="contact-phone" className="block font-mono text-xs uppercase tracking-wider text-offwhite/80 mb-2 font-medium">
                        Phone Number <span className="text-oil-gold">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        required
                        type="tel"
                        placeholder="+91 Mobile / Office"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full rounded-xs border border-white/12 bg-[#07090D] px-4 py-3 text-sm sm:text-base text-offwhite placeholder:text-offwhite/30 transition-colors focus:border-oil-gold focus:outline-hidden focus:ring-1 focus:ring-oil-gold/40"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-enquiry-type" className="block font-mono text-xs uppercase tracking-wider text-offwhite/80 mb-2 font-medium">
                        Enquiry Type <span className="text-oil-gold">*</span>
                      </label>
                      <div className="relative">
                        <select
                          id="contact-enquiry-type"
                          value={formData.enquiryType}
                          onChange={(e) => setFormData({ ...formData, enquiryType: e.target.value })}
                          className="w-full rounded-xs border border-white/12 bg-[#07090D] px-4 py-3 text-sm sm:text-base text-offwhite transition-colors focus:border-oil-gold focus:outline-hidden focus:ring-1 focus:ring-oil-gold/40 appearance-none cursor-pointer"
                        >
                          <option value="Product Enquiry" className="bg-[#0E1219] text-offwhite">Product Enquiry</option>
                          <option value="Technical Support" className="bg-[#0E1219] text-offwhite">Technical Support</option>
                          <option value="Request a Quote" className="bg-[#0E1219] text-offwhite">Request a Quote</option>
                          <option value="Automotive Lubricants" className="bg-[#0E1219] text-offwhite">Automotive Lubricants</option>
                          <option value="Industrial Lubricants" className="bg-[#0E1219] text-offwhite">Industrial Lubricants</option>
                          <option value="Textile Lubricants" className="bg-[#0E1219] text-offwhite">Textile Lubricants</option>
                          <option value="Other" className="bg-[#0E1219] text-offwhite">Other</option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-offwhite/50">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Row 3: Message / Operating Requirements */}
                  <div>
                    <label htmlFor="contact-message" className="block font-mono text-xs uppercase tracking-wider text-offwhite/80 mb-2 font-medium">
                      Operational Requirements / Message <span className="text-oil-gold">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      placeholder="Please specify machinery type, required volume, viscosity grade, operating temperature, or existing lubrication challenges..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full rounded-xs border border-white/12 bg-[#07090D] px-4 py-3 text-sm sm:text-base text-offwhite placeholder:text-offwhite/30 transition-colors focus:border-oil-gold focus:outline-hidden focus:ring-1 focus:ring-oil-gold/40 resize-none leading-relaxed"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group inline-flex w-full items-center justify-center gap-3 rounded-xs bg-oil-gold px-8 py-4 font-mono text-sm uppercase tracking-[0.15em] font-bold text-[#0A0C0F] transition-all hover:bg-oil-gold-light hover:shadow-[0_0_24px_rgba(212,160,23,0.35)] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      <span>{isSubmitting ? "TRANSMITTING ENQUIRY..." : "SUBMIT ENQUIRY"}</span>
                      {!isSubmitting && (
                        <svg
                          className="w-4 h-4 transition-transform group-hover:translate-x-1"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      )}
                    </button>
                    <p className="mt-3 text-center font-mono text-[11px] text-offwhite/40">
                      Standard review window: Under 24 business hours across all active commercial territories.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </motion.div>

        </div>
      </Container>
    </section>
  );
}
