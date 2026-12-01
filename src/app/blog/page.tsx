"use client";

import React, { useState } from "react";
import Link from "next/link";
import ClientShell from "@/components/ClientShell";
import defaultBlogs from "@/data/blogs.json";
import { Sparkles, Clock, Calendar, ArrowRight, Tag, BookOpen } from "lucide-react";

export default function BlogListingPage() {
  const [blogs] = useState(defaultBlogs);
  const [selectedTag, setSelectedTag] = useState("All");

  const allTags = ["All", "Career Guide", "Data & AI", "Digital Marketing", "Full Stack"];

  const filtered =
    selectedTag === "All"
      ? blogs
      : blogs.filter(
          (b) =>
            b.category === selectedTag || b.tags.some((t) => t === selectedTag)
        );

  return (
    <ClientShell>
      <div className="pt-24 pb-20 bg-[#E5E8CE] min-h-screen">
        {/* Banner */}
        <div className="bg-gradient-to-b from-[#E5E8CE] via-[#ECEFD8] to-[#E5E8CE] text-slate-900 py-16 text-center border-b border-sage-300 relative overflow-hidden">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#789575]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-sage-400/20 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F6F7EE] text-sage-800 border border-sage-300 text-xs font-bold shadow-xs">
              <BookOpen className="w-4 h-4 text-sage-600" />
              <span>Tech Insights, Career Guides & Industry Trends</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
              EndowIT Academy <span className="bg-gradient-to-r from-[#344832] via-[#5B7758] to-[#789575] bg-clip-text text-transparent">Blog & Resources</span>
            </h1>
            <p className="text-base text-slate-700 max-w-2xl mx-auto">
              Read up-to-date industry analysis, technology roadmaps, salary trends, and interview preparation guides.
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Tag Filter */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  selectedTag === tag
                    ? "bg-sage-600 text-white shadow-md shadow-sage-900/15"
                    : "bg-[#FAFBF5] text-slate-800 border border-sage-300 hover:bg-[#F6F7EE]"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Blogs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filtered.map((post) => (
              <article
                key={post.id}
                className="rounded-3xl bg-[#FAFBF5] border border-sage-300 shadow-md hover:shadow-xl hover:border-[#789575] hover:-translate-y-1 transition-all overflow-hidden flex flex-col justify-between"
              >
                <div className="p-6 sm:p-7">
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                    <span className="font-bold text-sage-800 px-2.5 py-0.5 rounded-full bg-[#E5E8CE] border border-sage-300">
                      {post.category}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-sage-600" />
                      {post.readTime}
                    </span>
                  </div>

                  <Link href={`/blog/${post.slug}`}>
                    <h3 className="text-xl font-bold text-slate-900 hover:text-sage-700 transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                  </Link>

                  <p className="text-xs sm:text-sm text-slate-600 mt-2.5 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#E5E8CE]/80 text-slate-700"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-6 sm:p-7 pt-4 border-t border-sage-200 flex items-center justify-between bg-[#E5E8CE]/35">
                  <span className="text-[11px] text-slate-600">
                    By {post.author}
                  </span>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-sage-700 hover:underline"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </ClientShell>
  );
}
