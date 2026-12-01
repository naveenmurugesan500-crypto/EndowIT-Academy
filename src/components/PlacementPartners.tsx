"use client";

import React from "react";
import { Building2, Award } from "lucide-react";

export default function PlacementPartners() {
  const partners = [
    { name: "Zoho Corporation", role: "Product Engineers" },
    { name: "Tata Consultancy Services (TCS)", role: "System Engineers" },
    { name: "Infosys", role: "Software Developers" },
    { name: "Cognizant", role: "Data Analysts & QA" },
    { name: "Wipro Technologies", role: "Full Stack Developers" },
    { name: "Amazon Web Services (AWS)", role: "Cloud Associates" },
    { name: "Accenture", role: "Analytics Specialists" },
    { name: "Freshworks", role: "Marketing & Frontend" },
    { name: "Capgemini", role: "DevOps & Cloud" },
    { name: "HCL Technologies", role: "Software Engineers" },
  ];

  return (
    <section className="py-12 bg-[#E5E8CE] border-b border-sage-300 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 text-center">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sage-700 mb-1">
          <Award className="w-4 h-4" />
          <span>Our Alumni Work At World-Class Companies</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
          180+ Active Hiring Partners Across India & Overseas
        </h3>
      </div>

      {/* Marquee Wrapper */}
      <div className="relative w-full overflow-hidden flex whitespace-nowrap">
        {/* Left and Right Blur Fade Gradients */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#E5E8CE] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#E5E8CE] to-transparent z-10 pointer-events-none" />

        <div className="flex animate-marquee gap-6 py-2">
          {[...partners, ...partners].map((p, index) => (
            <div
              key={index}
              className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-[#FAFBF5] shadow-sm border border-sage-300 shrink-0 hover:border-[#789575] transition-colors"
            >
              <div className="w-8 h-8 rounded-lg bg-[#E5E8CE] flex items-center justify-center text-sage-700">
                <Building2 className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">
                  {p.name}
                </p>
                <span className="text-[11px] text-slate-600">
                  Hiring: {p.role}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
