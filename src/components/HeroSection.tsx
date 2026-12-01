"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  BrandIcons,
  TECH_STREAM_ROW_1,
  TECH_STREAM_ROW_2,
} from "./TechLogosAnimation";
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  PhoneCall,
  Award,
  Users,
  Clock,
  ShieldCheck,
  Calendar,
  GraduationCap,
  Flame,
  Zap,
  TrendingUp,
} from "lucide-react";

interface HeroSectionProps {
  onOpenDemoModal?: () => void;
}

export default function HeroSection({ onOpenDemoModal }: HeroSectionProps) {
  return (
    <section className="relative min-h-[85vh] flex flex-col justify-center pt-24 sm:pt-28 pb-8 sm:pb-10 overflow-hidden bg-gradient-to-b from-[#E5E8CE] via-[#ECEFD8] to-[#E5E8CE] text-slate-900 border-b border-sage-300">
      {/* Background Soft Ambient Sage Lighting & Grid */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <div className="absolute top-10 left-1/3 w-[550px] h-[550px] bg-gradient-to-br from-[#789575]/20 via-[#96AC92]/20 to-[#F6F7EE]/40 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-[480px] h-[480px] bg-gradient-to-tr from-[#789575]/25 via-[#D5DAC0]/40 to-[#F6F7EE]/30 rounded-full blur-3xl" />
        <div className="absolute top-24 right-1/4 w-[320px] h-[320px] bg-hero-dots opacity-70" />
      </div>

      <div className="relative max-w-[96%] xl:max-w-[94%] 2xl:max-w-[1680px] mx-auto px-2 sm:px-4 lg:px-6 z-10 w-full">
        {/* Modern 2-Column Asymmetrical Grid: 7 Cols Left (Content & Pricing), 5 Cols Right (Integrated Visual Stage) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* ================= COLUMN 1: Headline, Pricing Spotlight & Actions (7 Cols) ================= */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left z-20">
            
            {/* Top Interactive Banner: Grand Opening Callout */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              <Link
                href="/opening-offer"
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#465F44] via-[#5B7758] to-[#789575] text-white text-xs sm:text-sm font-extrabold shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all group border border-[#789575]/50"
              >
                <Flame className="w-3.5 h-3.5 text-[#E5E8CE] animate-bounce" />
                <span>Grand Opening Offer: First 20 Students Flat ₹5,000 Only!</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>

              <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F6F7EE] border border-sage-400/60 text-sage-800 text-xs font-bold shadow-xs">
                <span className="w-2 h-2 rounded-full bg-[#789575] animate-pulse" />
                <span>Strictly 10–15 Seats / Batch</span>
              </div>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <span className="text-xs sm:text-sm font-bold text-sage-700 tracking-wider uppercase block">
                Best Software Training Institute in Chennai · 100% Practical Lab
              </span>
              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight text-slate-900 leading-[1.12]">
                Practical IT Courses With{" "}
                <span className="bg-gradient-to-r from-[#344832] via-[#5B7758] to-[#789575] bg-clip-text text-transparent">
                  Guaranteed Internship.
                </span>
                <span className="block text-[#5B7758] text-3xl sm:text-4xl xl:text-5xl font-extrabold mt-1">
                  Digital Marketing, Full Stack & Data Analytics.
                </span>
              </h1>
            </div>

            {/* Description */}
            <p className="text-sm sm:text-base text-slate-700 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Skip boring theory and slide decks. Spend <strong>3 months</strong> in our top software training institute running live ad campaigns with real budgets, building full stack web apps deployed to production, and analyzing live client data. Includes micro-batches of 10–15 students, a <strong className="text-sage-700 font-semibold">guaranteed practical internship</strong>, and one-on-one interview preparation with placement assistance.
            </p>

            {/* Integrated Dual Pricing Spotlight Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-xl mx-auto lg:mx-0 pt-1">
              {/* Grand Opening Special Pill */}
              <Link
                href="/opening-offer"
                className="p-4 rounded-2xl bg-gradient-to-br from-[#F6F7EE] via-[#ECEFD8] to-[#DCE2C3] border-2 border-[#789575] shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all text-left block group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-wider text-white bg-[#5B7758] px-2 py-0.5 rounded-md">
                    Grand Opening Special
                  </span>
                  <span className="text-[10px] font-extrabold text-[#465F44] bg-[#E5E8CE] px-2 py-0.5 rounded border border-[#789575]/50">
                    Only 6 Seats Left
                  </span>
                </div>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="text-2xl sm:text-3xl font-black text-slate-900">
                    ₹ 5,000
                  </span>
                  <span className="text-xs font-bold text-sage-700">All-Inclusive</span>
                </div>
                <p className="text-[11px] text-slate-800 font-medium mt-1 leading-tight flex items-center justify-between">
                  <span>First 20 Students · Zero Extra Rupee Afterward</span>
                  <ArrowRight className="w-3.5 h-3.5 text-sage-700 group-hover:translate-x-1 transition-transform shrink-0" />
                </p>
              </Link>

              {/* Standard Launch Fee Pill */}
              <div className="p-4 rounded-2xl bg-[#F6F7EE] border border-sage-300 shadow-md text-left flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600 bg-[#E5E8CE] px-2 py-0.5 rounded-md">
                      For All Courses
                    </span>
                    <span className="text-[10px] font-bold text-sage-700">
                      Standard Launch Fee
                    </span>
                  </div>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                      ₹ 14,999
                    </span>
                    <span className="text-xs text-slate-400 line-through">
                      ₹ 25,000
                    </span>
                  </div>
                </div>
                <div className="pt-2 border-t border-sage-200 mt-2 text-[11px] text-slate-600 font-medium flex items-center justify-between">
                  <span>Split Payment:</span>
                  <strong className="text-slate-900 font-bold">₹ 4,999 / Month</strong>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              <button
                onClick={onOpenDemoModal}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-sm text-white bg-[#5B7758] hover:bg-[#465F44] shadow-lg shadow-sage-900/20 hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2.5 uppercase tracking-wider"
              >
                <Sparkles className="w-4 h-4" />
                <span>Enroll Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="tel:+916379427852"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold text-sm text-slate-900 bg-[#F6F7EE] hover:bg-[#FAFBF5] border-2 border-[#789575]/60 shadow-sm transition-all flex items-center justify-center gap-2 uppercase tracking-wider"
              >
                <PhoneCall className="w-4 h-4 text-sage-600" />
                <span>Contact Counselor</span>
              </a>

              <Link
                href="#courses"
                className="w-full sm:w-auto px-5 py-3.5 rounded-xl font-semibold text-xs sm:text-sm text-slate-700 hover:text-sage-700 transition-colors flex items-center justify-center gap-1.5"
              >
                <span>View All 6 Courses</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* 4 Feature Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 max-w-xl mx-auto lg:mx-0">
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#F6F7EE]/95 border border-sage-300 shadow-2xs text-xs font-semibold text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-[#789575] shrink-0" />
                <span>100% Practical & Real Client Spends</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#F6F7EE]/95 border border-sage-300 shadow-2xs text-xs font-semibold text-slate-800">
                <Award className="w-4 h-4 text-[#789575] shrink-0" />
                <span>Guaranteed Practical Internship</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#F6F7EE]/95 border border-sage-300 shadow-2xs text-xs font-semibold text-slate-800">
                <Users className="w-4 h-4 text-[#789575] shrink-0" />
                <span>Strictly 10–15 Students / Batch</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#F6F7EE]/95 border border-sage-300 shadow-2xs text-xs font-semibold text-slate-800">
                <Clock className="w-4 h-4 text-[#789575] shrink-0" />
                <span>Strictly 3-Month Fast-Track</span>
              </div>
            </div>
          </div>

          {/* ================= COLUMN 2: Integrated Modern Hero Visual Stage (5 Cols) ================= */}
          <div className="lg:col-span-5 relative flex items-center justify-center z-10 pt-6 lg:pt-0">
            {/* Outer Stage Frame with Glowing Backdrop Ring */}
            <div className="relative w-full max-w-[460px]">
              
              {/* Concentric Glow Portal */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#789575]/30 via-[#96AC92]/25 to-[#F6F7EE]/40 rounded-full blur-2xl transform scale-95" />

              {/* Floating Badge 1: Top-Left - Grand Opening Flat 5k */}
              <div className="absolute top-2 -left-2 sm:-left-6 z-20 animate-badge-float-1">
                <Link
                  href="/opening-offer"
                  className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-[#F6F7EE]/95 backdrop-blur-md border border-[#789575]/70 shadow-xl shadow-sage-900/10 text-left hover:scale-105 transition-all"
                >
                  <div className="p-1.5 rounded-xl bg-[#5B7758] text-white">
                    <Flame className="w-4 h-4 animate-bounce text-[#E5E8CE]" />
                  </div>
                  <div className="leading-tight">
                    <span className="block text-[10px] font-black uppercase text-sage-700 tracking-wider">
                      Grand Opening
                    </span>
                    <span className="block text-xs font-extrabold text-slate-900">
                      Flat ₹ 5,000 Only
                    </span>
                  </div>
                </Link>
              </div>

              {/* Floating Badge 2: Top-Right - Placement Support */}
              <div className="absolute top-8 -right-2 sm:-right-4 z-20 animate-badge-float-2">
                <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-[#F6F7EE]/95 backdrop-blur-md border border-sage-300 shadow-xl shadow-sage-900/10 text-left">
                  <div className="p-1.5 rounded-xl bg-[#E5E8CE] border border-sage-300 text-sage-700">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div className="leading-tight">
                    <span className="block text-xs font-extrabold text-slate-900">Placement</span>
                    <span className="block text-[11px] font-semibold text-sage-700">Support</span>
                  </div>
                </div>
              </div>

              {/* Floating Badge 3: Mid-Left - 3 Months Training */}
              <div className="absolute top-1/2 -left-3 sm:-left-8 -translate-y-1/2 z-20 animate-badge-float-3">
                <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-[#F6F7EE]/95 backdrop-blur-md border border-sage-300 shadow-xl shadow-sage-900/10 text-left">
                  <div className="p-1.5 rounded-xl bg-[#E5E8CE] border border-sage-300 text-sage-700">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div className="leading-tight">
                    <span className="block text-xs font-extrabold text-slate-900">3 Months</span>
                    <span className="block text-[11px] font-semibold text-sage-700">Training</span>
                  </div>
                </div>
              </div>

              {/* Floating Badge 4: Bottom-Right - 100+ Trained */}
              <div className="absolute bottom-12 -right-2 sm:-right-4 z-20 animate-badge-float-1">
                <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-[#F6F7EE]/95 backdrop-blur-md border border-sage-300 shadow-xl shadow-sage-900/10 text-left">
                  <div className="p-1.5 rounded-xl bg-[#E5E8CE] border border-sage-300 text-sage-700">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div className="leading-tight">
                    <span className="block text-xs font-extrabold text-slate-900">100+</span>
                    <span className="block text-[11px] font-semibold text-sage-700">Trained</span>
                  </div>
                </div>
              </div>

              {/* Floating Tech Chips (Meta, AWS, React, Python) */}
              <div className="absolute top-28 -right-6 hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#F6F7EE]/95 border border-sage-300 shadow-md animate-tech-drift-1 z-20">
                <BrandIcons.Meta />
                <span className="text-[10px] font-bold text-slate-900">Meta Ads</span>
              </div>
              <div className="absolute bottom-24 -left-4 hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#F6F7EE]/95 border border-sage-300 shadow-md animate-tech-drift-2 z-20">
                <BrandIcons.AWS />
                <span className="text-[10px] font-bold text-slate-900">AWS Cloud</span>
              </div>

              {/* Central Student Portrait Cutout with Laptop */}
              <div className="relative mx-auto flex items-end justify-center">
                <Image
                  src="/images/student.webp"
                  alt="EndowIT Academy student learning Full Stack Development and Data Analytics in Chennai lab"
                  width={500}
                  height={540}
                  priority
                  className="w-full max-w-[400px] sm:max-w-[440px] h-auto object-contain drop-shadow-2xl relative z-10"
                />

                {/* Sleek EndowIT Academy Branded Laptop Lid Badge (replaces third-party logo) */}
                <div
                  className="absolute top-[81.2%] left-[47.2%] -translate-x-1/2 -translate-y-1/2 z-20 w-[78px] h-[78px] rounded-full bg-gradient-to-br from-[#2B3D29] via-[#465F44] to-[#1E2B1D] border-2 border-[#789575] shadow-2xl flex flex-col items-center justify-center pointer-events-none select-none"
                  title="EndowIT Academy"
                >
                  <span className="text-[12px] font-black tracking-tight text-[#FAFBF4] uppercase leading-none">EIT</span>
                  <span className="text-[7.5px] font-bold text-[#E5E8CE] uppercase tracking-widest mt-1">ACADEMY</span>
                </div>
              </div>

              {/* Bottom Integrated CTA Banner under Student */}
              <div className="relative -mt-6 z-20 mx-2 p-3.5 rounded-2xl bg-[#F6F7EE]/95 backdrop-blur-md border border-sage-300 shadow-xl flex items-center justify-between gap-3">
                <div className="leading-tight text-left">
                  <span className="block text-[10px] font-bold text-slate-600 uppercase tracking-wider">
                    Next Batch Monday
                  </span>
                  <span className="block text-xs font-extrabold text-slate-900">
                    For All Courses: <strong className="text-sage-700">₹ 14,999</strong>
                  </span>
                </div>
                <button
                  onClick={onOpenDemoModal}
                  className="px-4 py-2 rounded-xl bg-sage-700 hover:bg-sage-800 text-white font-bold text-xs shadow-md transition-all uppercase tracking-wider shrink-0"
                >
                  Book Demo
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ================= DUAL-DIRECTION CONTINUOUS TECH STREAM ================= */}
        <div className="mt-8 pt-4 border-t border-sage-300/80 overflow-hidden space-y-2.5">
          <div className="flex items-center justify-between px-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#789575] animate-pulse" />
              Live Technologies & Tools You Master In 3 Months (Hover to Pause)
            </span>
            <span className="text-[11px] font-semibold text-sage-700 hidden sm:inline-block">
              100% Practical & Real Client Spends
            </span>
          </div>

          {/* Track 1: Moving Smoothly Left (Marketing, Data & AI) */}
          <div className="relative overflow-hidden w-full py-0.5">
            <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-[#E5E8CE] to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-[#E5E8CE] to-transparent z-10 pointer-events-none" />

            <div className="animate-marquee-scroll flex items-center gap-3">
              {[...TECH_STREAM_ROW_1, ...TECH_STREAM_ROW_1, ...TECH_STREAM_ROW_1].map((tech, idx) => {
                const Icon = BrandIcons[tech.icon as keyof typeof BrandIcons];
                return (
                  <div
                    key={`stream1-${tech.name}-${idx}`}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#F6F7EE] border border-sage-300 shadow-2xs hover:shadow-md hover:border-[#789575] hover:scale-105 transition-all cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <div className="p-1 rounded-lg bg-[#E5E8CE]/70 border border-sage-200">
                      <Icon />
                    </div>
                    <div className="text-left leading-tight">
                      <span className="block text-xs font-bold text-slate-900">
                        {tech.name}
                      </span>
                      <span className="block text-[10px] font-semibold text-sage-700">
                        {tech.tag}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Track 2: Moving Smoothly Right in Opposite Direction (Full Stack, Cloud & QA) */}
          <div className="relative overflow-hidden w-full py-0.5">
            <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-[#E5E8CE] to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-[#E5E8CE] to-transparent z-10 pointer-events-none" />

            <div className="animate-marquee-scroll-reverse flex items-center gap-3">
              {[...TECH_STREAM_ROW_2, ...TECH_STREAM_ROW_2, ...TECH_STREAM_ROW_2].map((tech, idx) => {
                const Icon = BrandIcons[tech.icon as keyof typeof BrandIcons];
                return (
                  <div
                    key={`stream2-${tech.name}-${idx}`}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#F6F7EE] border border-sage-300 shadow-2xs hover:shadow-md hover:border-[#789575] hover:scale-105 transition-all cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <div className="p-1 rounded-lg bg-[#E5E8CE]/70 border border-sage-200">
                      <Icon />
                    </div>
                    <div className="text-left leading-tight">
                      <span className="block text-xs font-bold text-slate-900">
                        {tech.name}
                      </span>
                      <span className="block text-[10px] font-semibold text-sage-700">
                        {tech.tag}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
