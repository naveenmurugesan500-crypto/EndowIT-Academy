"use client";

import React, { useState } from "react";
import { X, Sparkles, CheckCircle2, Phone, Mail, User, BookOpen, Loader2 } from "lucide-react";

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultCourse?: string;
  title?: string;
}

export default function LeadModal({
  isOpen,
  onClose,
  defaultCourse = "Full Stack Web Development",
  title = "Book a Free 1-on-1 Demo Session",
}: LeadModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState(defaultCourse);
  const [mode, setMode] = useState<"Classroom" | "Online">("Classroom");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;
    setLoading(true);
    setError("");

    try {
      // 1. Send to API
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          course,
          mode,
        }),
      });

      // 2. Also save to localStorage backup
      try {
        const stored = JSON.parse(localStorage.getItem("endowit_local_leads") || "[]");
        stored.unshift({ name, email, phone, course, mode, date: new Date().toISOString() });
        localStorage.setItem("endowit_local_leads", JSON.stringify(stored));
      } catch (localErr) {
        // ignore local storage error
      }

      setSubmitted(true);
    } catch (err: any) {
      // Graceful fallback: save locally and celebrate inquiry submission
      try {
        const stored = JSON.parse(localStorage.getItem("endowit_local_leads") || "[]");
        stored.unshift({ name, email, phone, course, mode, date: new Date().toISOString() });
        localStorage.setItem("endowit_local_leads", JSON.stringify(stored));
        setSubmitted(true);
      } catch (fallbackErr) {
        setError("Please call or WhatsApp admissions directly at +91 63794 27852.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setName("");
    setEmail("");
    setPhone("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/70 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-[#F6F7EE] rounded-3xl shadow-2xl border border-sage-300 overflow-hidden">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-500 hover:text-slate-900 hover:bg-[#E5E8CE] transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#E5E8CE] text-sage-700 flex items-center justify-center border border-sage-300">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900">
              Thank You, {name}!
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              Your inquiry for <strong>{course}</strong> ({mode} Mode) has been received. Our senior career mentor will call you at <strong>{phone}</strong> within 30 minutes with the practical roadmap and trial demo class details.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a
                href={`https://wa.me/916379427852?text=Hi%20EndowIT%20Academy,%20I%20just%20booked%20a%20free%20demo%20for%20${encodeURIComponent(course)}.%20My%20name%20is%20${encodeURIComponent(name)}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-4 rounded-xl bg-sage-600 hover:bg-sage-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-sage-900/15 transition-all hover:scale-[1.02]"
              >
                <span>Chat on WhatsApp Now</span>
              </a>
              <button
                onClick={handleReset}
                className="py-3 px-5 rounded-xl bg-[#E5E8CE] hover:bg-sage-200 text-slate-800 font-semibold text-xs sm:text-sm transition-colors"
              >
                Close & Return
              </button>
            </div>
          </div>
        ) : (
          <div className="p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sage-700 mb-1">
              <Sparkles className="w-4 h-4" />
              <span>Free Career Counseling & Demo Class</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
              {title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 mb-6">
              Get direct clarity on syllabus, live capstone projects, placement assistance, and fee scholarship.
            </p>

            {error && (
              <div className="mb-4 p-3 rounded-xl bg-rose-50 text-rose-700 text-xs font-semibold">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Your Full Name *
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Naveen Kumar"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-sage-300 bg-[#FAFBF5] text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sage-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">
                    Phone Number (WhatsApp) *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 63794 27852"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-sage-300 bg-[#FAFBF5] text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sage-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@email.com"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-sage-300 bg-[#FAFBF5] text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sage-500"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Select Course Interested In
                </label>
                <div className="relative">
                  <BookOpen className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <select
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-sage-300 bg-[#FAFBF5] text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sage-500"
                  >
                    <option value="Full Stack Web Development">Full Stack Web Development (MERN/Python)</option>
                    <option value="Data Science & Artificial Intelligence">Data Science & AI</option>
                    <option value="Data Analytics & BI">Data Analytics (SQL, Power BI, Tableau)</option>
                    <option value="Digital Marketing & AI Growth">Digital Marketing & AI Growth</option>
                    <option value="AWS & DevOps Engineering">AWS & DevOps Engineering</option>
                    <option value="Software Testing & Automation">Software Testing & Automation (Selenium)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Preferred Learning Mode
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setMode("Classroom")}
                    className={`py-2 text-xs font-bold rounded-xl border transition-all ${
                      mode === "Classroom"
                        ? "bg-sage-600 text-white border-sage-600 shadow-md"
                        : "bg-[#FAFBF5] text-slate-800 border-sage-300"
                    }`}
                  >
                    🏫 Classroom (Chennai)
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode("Online")}
                    className={`py-2 text-xs font-bold rounded-xl border transition-all ${
                      mode === "Online"
                        ? "bg-sage-600 text-white border-sage-600 shadow-md"
                        : "bg-[#FAFBF5] text-slate-800 border-sage-300"
                    }`}
                  >
                    💻 Live Online (Interactive)
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-[#465F44] via-[#5B7758] to-[#789575] shadow-lg shadow-sage-900/15 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Scheduling Your Demo...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Confirm & Book Free Demo</span>
                    </>
                  )}
                </button>
                <p className="text-[11px] text-center text-slate-500 mt-2">
                  🔒 We respect your privacy. No spam guaranteed.
                </p>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
