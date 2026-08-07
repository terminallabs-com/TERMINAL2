"use client";

import Link from "next/link";
import { ArrowLeft, BookOpen, ArrowRight, Calendar } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollBackgroundAnimation from "@/components/sections/ScrollBackgroundAnimation";

const posts = [
  {
    title: "How AI Agents Are Transforming Modern Enterprise Workflows",
    excerpt: "Discover how autonomous AI agents reduce operational overhead, automate customer support, and accelerate decision-making.",
    date: "Aug 02, 2026",
    author: "Terminal Labs Team",
    category: "AI & Automation",
  },
  {
    title: "Building Scalable Next.js Applications with Turbopack and App Router",
    excerpt: "Best practices for architecting high-performance web applications using server components, route groups, and responsive design.",
    date: "Jul 28, 2026",
    author: "Engineering Team",
    category: "Engineering",
  },
  {
    title: "The Strategic Guide to Cloud Transformation for Growing Businesses",
    excerpt: "Learn how modern cloud enablement and CI/CD pipelines empower teams to ship features faster with 99.99% reliability.",
    date: "Jul 15, 2026",
    author: "Cloud Infrastructure",
    category: "Cloud Solutions",
  },
];

export default function BlogPage() {
  return (
    <>
      <ScrollBackgroundAnimation />
      <Navbar />

      <main className="relative z-10 pt-28 pb-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Navigation */}
          <div className="mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-teal-600 hover:text-teal-700 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full border border-slate-200 shadow-xs"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </div>

          {/* Hero */}
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xl mb-12 text-center">
            <div className="w-14 h-14 rounded-2xl bg-teal-100/70 text-teal-600 flex items-center justify-center mx-auto mb-6">
              <BookOpen className="w-7 h-7" />
            </div>

            <span className="inline-block px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-700 text-xs font-bold uppercase tracking-wider mb-4">
              Insights & Articles
            </span>

            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 font-heading mb-4">
              Latest Engineering & Tech Insights
            </h1>

            <p className="text-slate-600 max-w-2xl mx-auto font-body text-base leading-relaxed">
              Explore our latest articles, technical guides, and industry analysis on AI, Web Development, and Cloud Engineering.
            </p>
          </div>

          {/* Blog Posts Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {posts.map((post, i) => (
              <div
                key={i}
                className="bg-white/90 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-teal-600 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200/60 inline-block mb-4">
                    {post.category}
                  </span>

                  <h2 className="text-lg font-bold text-slate-900 font-heading mb-3 leading-snug">
                    {post.title}
                  </h2>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6 font-body">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-teal-600" />
                    <span>{post.date}</span>
                  </div>
                  <Link href="/contact" className="text-teal-600 font-bold hover:underline flex items-center gap-1">
                    Read <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
