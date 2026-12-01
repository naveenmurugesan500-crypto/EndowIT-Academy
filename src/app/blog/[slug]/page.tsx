import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { getBlogs } from "@/lib/storage";
import ClientShell from "@/components/ClientShell";
import { ArrowLeft, Clock, Calendar, User, Tag, Sparkles } from "lucide-react";

interface BlogPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const blogs = getBlogs();
  return blogs.map((blog) => ({
    slug: blog.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPageProps): Promise<Metadata> {
  const blogs = getBlogs();
  const blog = blogs.find((b) => b.slug === params.slug);

  if (!blog) {
    return { title: "Article Not Found | EndowIT Academy" };
  }

  return {
    title: `${blog.title} | EndowIT Academy`,
    description: blog.excerpt,
    keywords: blog.tags.join(", "),
    openGraph: {
      title: blog.title,
      description: blog.excerpt,
      type: "article",
      publishedTime: blog.publishedAt,
      authors: [blog.author],
    },
  };
}

export default function BlogPostPage({ params }: BlogPageProps) {
  const blogs = getBlogs();
  const blog = blogs.find((b) => b.slug === params.slug);

  if (!blog) {
    notFound();
  }

  return (
    <ClientShell>
      <article className="pt-28 pb-20 bg-[#E5E8CE] min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-bold text-sage-700 hover:underline mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Articles</span>
          </Link>

          <div className="p-6 sm:p-10 rounded-3xl bg-[#FAFBF5] border border-sage-300 shadow-lg">
            {/* Header */}
            <div className="space-y-4 pb-8 border-b border-sage-200">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                <span className="font-bold px-3 py-1 rounded-full bg-[#E5E8CE] text-sage-800 border border-sage-300">
                  {blog.category}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-sage-600" />
                  {blog.publishedAt}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-sage-600" />
                  {blog.readTime}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 leading-tight">
                {blog.title}
              </h1>

              <p className="text-base sm:text-lg text-slate-700 italic">
                {blog.excerpt}
              </p>

              <div className="flex items-center gap-3 pt-2">
                <div className="w-10 h-10 rounded-full bg-sage-600 text-white flex items-center justify-center font-bold text-sm">
                  {blog.author[0]}
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">
                    {blog.author}
                  </p>
                  <span className="text-[11px] text-slate-600">
                    EndowIT Academy Technical Research
                  </span>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="py-10 prose max-w-none text-sm sm:text-base leading-relaxed space-y-6">
              {blog.content.split("\n\n").map((para, index) => {
                if (para.startsWith("### ")) {
                  return (
                    <h3
                      key={index}
                      className="text-xl sm:text-2xl font-bold text-slate-900 mt-8 mb-3"
                    >
                      {para.replace("### ", "")}
                    </h3>
                  );
                }
                return (
                  <p key={index} className="text-slate-800">
                    {para}
                  </p>
                );
              })}
            </div>

            {/* Tags */}
            <div className="pt-8 border-t border-sage-200 flex flex-wrap gap-2 items-center">
              <span className="text-xs font-bold text-slate-600 mr-2">Tags:</span>
              {blog.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-semibold px-3 py-1 rounded-full bg-[#E5E8CE] text-slate-800 border border-sage-300"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* CTA Box */}
          <div className="mt-12 p-8 rounded-3xl bg-gradient-to-r from-[#465F44] via-[#5B7758] to-[#789575] border border-sage-600 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="space-y-1 text-center sm:text-left">
              <h4 className="text-xl font-bold text-white">
                Want to Master These Skills Hands-on?
              </h4>
              <p className="text-xs text-[#E5E8CE]">
                Book a free demo session with our senior industry mentors today.
              </p>
            </div>
            <Link
              href="/contact"
              className="px-6 py-3 rounded-xl bg-[#E5E8CE] hover:bg-[#FAFBF4] text-[#212E20] font-bold text-xs shadow-md transition-colors shrink-0"
            >
              Book Free Demo Session
            </Link>
          </div>
        </div>
      </article>
    </ClientShell>
  );
}
