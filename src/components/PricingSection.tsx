"use client";

import React from "react";
import Link from "next/link";
import {
  Sparkles,
  CheckCircle2,
  Clock,
  ArrowRight,
  Award,
  Zap,
  Tag,
} from "lucide-react";
import { Course } from "@/lib/types";

interface PricingSectionProps {
  courses: Course[];
  onOpenDemoModal: (courseName?: string) => void;
}

export default function PricingSection({
  courses,
  onOpenDemoModal,
}: PricingSectionProps) {
  return (
    <section className="py-20 bg-[#E5E8CE] border-t border-sage-300" id="pricing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F6F7EE] text-sage-800 text-xs font-bold border border-sage-300">
            <Tag className="w-4 h-4 text-sage-600" />
            <span>Transparent Launch Fee Structure</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Affordable Fees with Live Client Internship
          </h2>
          <p className="text-sm sm:text-base text-slate-700">
            Zero hidden costs. Every course includes real project experience, guaranteed practical internship certificate, and flexible split payment options.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div
              key={course.id}
              className={`rounded-3xl p-7 flex flex-col justify-between transition-all duration-300 relative ${
                course.highlighted
                  ? "bg-[#FAFBF5] border-2 border-[#789575] shadow-xl hover:-translate-y-1.5"
                  : "bg-[#F6F7EE] border border-sage-300 shadow-md hover:shadow-xl hover:-translate-y-1"
              }`}
            >
              {course.highlighted && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#465F44] to-[#789575] text-white text-[11px] font-extrabold shadow-md uppercase tracking-wider">
                  Popular Launch Choice
                </div>
              )}

              <div>
                {/* Header */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#E5E8CE] text-sage-800 border border-sage-300">
                    {course.category}
                  </span>
                  <span className="text-xs font-semibold text-slate-600 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-sage-600" />
                    {course.duration}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {course.title}
                </h3>

                <p className="text-xs text-slate-600 line-clamp-2 mb-6">
                  {course.shortDescription}
                </p>

                {/* Price Display */}
                <div className="p-4 rounded-2xl bg-[#E5E8CE]/75 border border-sage-300 mb-6">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="text-xs text-slate-600 block">
                        Launch Special Fee:
                      </span>
                      <div className="flex items-baseline gap-2 mt-0.5">
                        <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                          {course.price}
                        </span>
                        <span className="text-xs text-slate-500 line-through">
                          {course.originalPrice}
                        </span>
                      </div>
                    </div>
                    <span className="text-[11px] font-bold text-white bg-sage-600 px-2.5 py-1 rounded-full">
                      Save ₹7,000+
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-700 mt-2 pt-2 border-t border-sage-300/70 flex items-center justify-between">
                    <span>Payment Plan:</span>
                    <strong className="text-slate-900">
                      {course.emiPrice}
                    </strong>
                  </p>
                </div>

                {/* Feature Checklist */}
                <div className="space-y-2.5 text-xs text-slate-800 mb-6">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#789575] shrink-0" />
                    <span className="font-semibold text-sage-800">
                      Guaranteed Practical Internship
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#789575] shrink-0" />
                    <span>Real-world client projects & live budget</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#789575] shrink-0" />
                    <span>Strictly 10–15 students max per batch</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#789575] shrink-0" />
                    <span>Dedicated interview grooming & resume review</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#789575] shrink-0" />
                    <span>Classroom (Chennai) or Interactive Online</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-2 pt-4 border-t border-sage-200">
                <button
                  onClick={() => onOpenDemoModal(course.title)}
                  className="w-full py-3 rounded-xl font-bold text-xs text-white bg-sage-600 hover:bg-sage-700 transition-colors shadow-md shadow-sage-900/15 flex items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Book Free Demo & Claim Offer</span>
                </button>

                <Link
                  href={`/courses/${course.slug}`}
                  className="w-full py-2.5 rounded-xl font-semibold text-xs text-slate-700 hover:text-sage-700 transition-colors flex items-center justify-center gap-1"
                >
                  <span>View Syllabus</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
