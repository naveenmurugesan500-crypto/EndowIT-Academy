"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Course } from "@/lib/types";
import {
  Sparkles,
  Star,
  Clock,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  Layers,
  ArrowRight,
  Download,
  Users,
  Award,
  PhoneCall,
  Laptop,
  Tag,
} from "lucide-react";
import LeadModal from "@/components/LeadModal";

export default function CourseDetailClient({ course }: { course: Course }) {
  const [openModule, setOpenModule] = useState<number | null>(0);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [quickPhone, setQuickPhone] = useState("");
  const [quickName, setQuickName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleEnrollSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickPhone || !quickName) return;

    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: quickName,
          phone: quickPhone,
          email: "enquiry@endowitacademy.com",
          course: course.title,
          mode: "Classroom",
        }),
      });
      setSubmitted(true);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="pt-24 pb-20 bg-[#E5E8CE]">
      {/* Course Hero Banner */}
      <section className="bg-gradient-to-b from-[#E5E8CE] via-[#ECEFD8] to-[#E5E8CE] text-slate-900 py-14 lg:py-18 border-b border-sage-300 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#789575]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-sage-400/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-6">
              {/* Category & Badges */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#F6F7EE] text-sage-800 border border-sage-300">
                  {course.category}
                </span>
                <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-sage-600 text-white flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-[#E5E8CE]" />
                  <span>Includes Guaranteed Practical Internship</span>
                </span>
                {course.badge && (
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#F6F7EE] text-sage-800 border border-sage-400 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-sage-600" />
                    {course.badge}
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-slate-900">
                {course.title}
              </h1>

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-3xl">
                {course.overview}
              </p>

              {/* Price & Meta Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
                <div className="p-3.5 rounded-2xl bg-[#FAFBF5] border border-sage-300 shadow-sm">
                  <span className="text-[10px] text-slate-600 uppercase font-bold tracking-wider block">
                    Launch Course Fee:
                  </span>
                  <div className="flex items-baseline gap-1.5 mt-0.5">
                    <span className="text-xl font-extrabold text-slate-900">
                      {course.price}
                    </span>
                    <span className="text-xs text-slate-500 line-through">
                      {course.originalPrice}
                    </span>
                  </div>
                  <span className="text-[10px] text-sage-700 font-semibold block mt-1">
                    Split Payment Available
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#FAFBF5] border border-sage-300 shadow-sm">
                  <span className="text-[10px] text-slate-600 uppercase font-bold tracking-wider block">
                    Duration & Mode:
                  </span>
                  <div className="flex items-center gap-1 text-sage-800 text-sm font-bold mt-1">
                    <Clock className="w-4 h-4 text-sage-600" />
                    <span>{course.duration}</span>
                  </div>
                  <span className="text-[10px] text-slate-600 block mt-1 font-medium">
                    {course.mode}
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#FAFBF5] border border-sage-300 shadow-sm">
                  <span className="text-[10px] text-slate-600 uppercase font-bold tracking-wider block">
                    Batch Size:
                  </span>
                  <div className="flex items-center gap-1 text-sage-800 text-sm font-bold mt-1">
                    <Users className="w-4 h-4 text-sage-600" />
                    <span>10 - 15 Max</span>
                  </div>
                  <span className="text-[10px] text-slate-600 block mt-1 font-medium">
                    Personal Attention
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#FAFBF5] border border-sage-300 shadow-sm">
                  <span className="text-[10px] text-slate-600 uppercase font-bold tracking-wider block">
                    Placement:
                  </span>
                  <div className="flex items-center gap-1 text-sage-800 text-sm font-bold mt-1">
                    <Briefcase className="w-4 h-4 text-sage-600" />
                    <span>Full Support</span>
                  </div>
                  <span className="text-[10px] text-slate-600 block mt-1 font-medium">
                    Mock Interviews
                  </span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <button
                  onClick={() => setIsDemoModalOpen(true)}
                  className="px-8 py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#465F44] to-[#789575] shadow-lg shadow-sage-900/15 hover:scale-[1.02] transition-all flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Book Free Demo Class</span>
                </button>

                <button
                  onClick={() => setIsDemoModalOpen(true)}
                  className="px-6 py-3.5 rounded-xl font-semibold text-sm text-slate-900 bg-[#FAFBF5] hover:bg-[#F6F7EE] border border-sage-300 shadow-sm transition-all flex items-center gap-2"
                >
                  <Download className="w-4 h-4 text-sage-600" />
                  <span>Download Full Syllabus PDF</span>
                </button>
              </div>
            </div>

            {/* Quick Enrollment Card in Hero */}
            <div className="lg:col-span-4">
              <div className="p-6 rounded-3xl bg-[#FAFBF5] border border-sage-300 shadow-xl text-slate-900 space-y-4">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-sage-700 uppercase tracking-wider">
                    Batch Enrollment
                  </span>
                  <h3 className="text-xl font-bold text-slate-900">Inquire About This Course</h3>
                  <p className="text-xs text-slate-600">
                    Get fee discount, next batch dates, and syllabus brochure instantly.
                  </p>
                </div>

                {submitted ? (
                  <div className="p-4 rounded-2xl bg-[#E5E8CE] border border-sage-400 text-center space-y-2">
                    <CheckCircle2 className="w-8 h-8 text-sage-700 mx-auto" />
                    <h4 className="text-sm font-bold text-slate-900">Request Submitted!</h4>
                    <p className="text-xs text-slate-700">
                      Our admissions counselor will call you at <strong>{quickPhone}</strong>.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleEnrollSubmit} className="space-y-3">
                    <div>
                      <input
                        type="text"
                        required
                        placeholder="Your Full Name"
                        value={quickName}
                        onChange={(e) => setQuickName(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-[#F6F7EE] border border-sage-300 text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sage-500"
                      />
                    </div>
                    <div>
                      <input
                        type="tel"
                        required
                        placeholder="WhatsApp / Phone Number"
                        value={quickPhone}
                        onChange={(e) => setQuickPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-[#F6F7EE] border border-sage-300 text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sage-500"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl font-bold text-xs bg-gradient-to-r from-[#465F44] to-[#789575] hover:from-[#3A5038] hover:to-[#5B7758] text-white transition-all shadow-md flex items-center justify-center gap-1.5"
                    >
                      <span>Get Instant Syllabus & Call</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </form>
                )}

                <div className="pt-2 border-t border-sage-200 space-y-1.5 text-[11px] text-slate-700">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-sage-600" />
                    <span>Free 1-on-1 Trial Demo Attendance</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-sage-600" />
                    <span>Guaranteed Practical Internship Included</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Syllabus, Highlights, Tools */}
          <div className="lg:col-span-8 space-y-10">
            {/* Real Project & Internship Callout */}
            <div className="p-7 rounded-3xl bg-[#F6F7EE] border-2 border-[#789575]/60 shadow-sm space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-sage-700 uppercase tracking-wider">
                <Laptop className="w-4 h-4" />
                <span>Live Client Project & Internship Included</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                {course.liveProjectsCount}
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                You work directly with real client campaign budgets or production codebases. Upon completion, you receive an industry-verifiable practical internship certificate.
              </p>
            </div>

            {/* Key Highlights */}
            <div className="p-8 rounded-3xl bg-[#FAFBF5] border border-sage-300 shadow-sm space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-sage-600" />
                <span>Program Highlights & Benefits</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {course.keyHighlights.map((highlight, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3 rounded-2xl bg-[#E5E8CE]/60 border border-sage-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-sage-600 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm font-semibold text-slate-800">
                      {highlight}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tools Covered */}
            <div className="p-8 rounded-3xl bg-[#FAFBF5] border border-sage-300 shadow-sm space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
                <Laptop className="w-5 h-5 text-sage-600" />
                <span>Technologies & Industry Tools Mastered</span>
              </h2>
              <div className="flex flex-wrap gap-2 pt-2">
                {course.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold bg-[#E5E8CE] text-sage-800 border border-sage-300"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Detailed Module Syllabus Accordion */}
            <div className="p-8 rounded-3xl bg-[#FAFBF5] border border-sage-300 shadow-sm space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
                    <Layers className="w-5 h-5 text-sage-600" />
                    <span>Curriculum & Syllabus Modules</span>
                  </h2>
                  <p className="text-xs text-slate-600 mt-1">
                    Structured step-by-step from zero basics to industry competence.
                  </p>
                </div>

                <button
                  onClick={() => setIsDemoModalOpen(true)}
                  className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-sage-700 hover:underline"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </button>
              </div>

              <div className="space-y-4">
                {course.modules.map((mod, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-sage-300 overflow-hidden bg-[#F6F7EE]"
                  >
                    <button
                      onClick={() =>
                        setOpenModule(openModule === idx ? null : idx)
                      }
                      className="w-full p-4 text-left flex items-center justify-between gap-4 font-bold text-slate-900 hover:bg-[#E5E8CE]/70 transition-colors"
                    >
                      <span className="text-sm sm:text-base">{mod.title}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-500 transition-transform duration-200 ${
                          openModule === idx ? "rotate-180 text-sage-700" : ""
                        }`}
                      />
                    </button>

                    {openModule === idx && (
                      <div className="p-4 pt-2 border-t border-sage-200 bg-[#FAFBF5] space-y-2">
                        {mod.topics.map((topic, tIdx) => (
                          <div
                            key={tIdx}
                            className="flex items-center gap-2 text-xs sm:text-sm text-slate-700"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#789575] shrink-0" />
                            <span>{topic}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Career Opportunities */}
            <div className="p-8 rounded-3xl bg-[#FAFBF5] border border-sage-300 shadow-sm space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-sage-600" />
                <span>Job Roles You Will Qualify For</span>
              </h2>
              <div className="flex flex-wrap gap-2 pt-2">
                {course.careerRoles.map((role) => (
                  <span
                    key={role}
                    className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#E5E8CE] text-sage-800 border border-sage-300"
                  >
                    💼 {role}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Contact & Fee Card */}
          <div className="lg:col-span-4 space-y-6">
            <div className="sticky top-28 p-6 rounded-3xl bg-[#FAFBF5] border border-sage-300 shadow-xl space-y-6">
              <div className="space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-sage-700">
                  Batch Starting This Week
                </span>
                <h3 className="text-lg font-bold text-slate-900">
                  Enroll in {course.title}
                </h3>
                <p className="text-xs text-slate-600">
                  Strictly 10–15 seats per batch. Flexible weekend and weekday shifts available.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#E5E8CE]/75 border border-sage-300">
                <span className="text-[10px] text-slate-600 uppercase font-bold block">
                  Launch Offer Fee:
                </span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-2xl font-extrabold text-slate-900">
                    {course.price}
                  </span>
                  <span className="text-xs text-slate-500 line-through">
                    {course.originalPrice}
                  </span>
                </div>
                <span className="text-[11px] font-semibold text-sage-700 block mt-1">
                  Flexible Split Payment Available
                </span>
              </div>

              <div className="space-y-3 text-xs text-slate-700">
                <div className="flex items-center justify-between pb-2 border-b border-sage-200">
                  <span>Duration:</span>
                  <span className="font-bold text-slate-900">
                    {course.duration}
                  </span>
                </div>
                <div className="flex items-center justify-between pb-2 border-b border-sage-200">
                  <span>Batch Capacity:</span>
                  <span className="font-bold text-sage-700">
                    10 - 15 Students
                  </span>
                </div>
                <div className="flex items-center justify-between pb-2 border-b border-sage-200">
                  <span>Internship:</span>
                  <span className="font-bold text-sage-700">
                    Guaranteed Practical Included
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Placement:</span>
                  <span className="font-bold text-sage-700">
                    Dedicated Assistance & Mocks
                  </span>
                </div>
              </div>

              <button
                onClick={() => setIsDemoModalOpen(true)}
                className="w-full py-3.5 rounded-xl font-bold text-xs text-white bg-sage-600 hover:bg-sage-700 transition-colors shadow-lg shadow-sage-900/15 flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Book Free Demo Class</span>
              </button>

              <a
                href="tel:+916379427852"
                className="w-full py-3 rounded-xl font-bold text-xs text-slate-900 bg-[#E5E8CE] hover:bg-sage-200 transition-colors flex items-center justify-center gap-2 border border-sage-300"
              >
                <PhoneCall className="w-3.5 h-3.5 text-sage-700" />
                <span>Call Admissions: +91 63794 27852</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <LeadModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
        defaultCourse={course.title}
        title={`Book Demo for ${course.title}`}
      />
    </div>
  );
}
