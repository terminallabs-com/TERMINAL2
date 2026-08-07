"use client";

import Link from "next/link";
import { ArrowLeft, Home, Compass, ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollBackgroundAnimation from "@/components/sections/ScrollBackgroundAnimation";

export default function NotFound() {
  return (
    <>
      <ScrollBackgroundAnimation />
      <Navbar />

      <main className="relative z-10 min-h-[80vh] flex items-center justify-center pt-28 pb-20 px-4">
        <div className="max-w-xl w-full text-center bg-white/90 backdrop-blur-2xl p-8 sm:p-12 rounded-3xl border border-slate-200/80 shadow-2xl">
          <div className="w-16 h-16 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center mx-auto mb-6 shadow-inner">
            <Compass className="w-8 h-8 animate-spin-slow" />
          </div>

          <span className="inline-block px-3 py-1 rounded-full bg-teal-100/60 text-teal-800 text-xs font-bold uppercase tracking-wider mb-4">
            404 Error
          </span>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading mb-4">
            Page Not Found
          </h1>

          <p className="text-slate-600 font-body text-sm sm:text-base leading-relaxed mb-8">
            The page you are looking for doesn&apos;t exist, has been moved, or is temporarily unavailable. Don&apos;t worry, you can easily navigate back!
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <button
              onClick={() => window.history.back()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-slate-300 text-slate-700 bg-white font-semibold text-sm hover:bg-slate-50 transition-colors shadow-xs cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Go Back
            </button>

            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-teal-600 text-white font-semibold text-sm hover:bg-teal-700 transition-colors shadow-md shadow-teal-600/20"
            >
              <Home className="w-4 h-4" />
              Return to Homepage
            </Link>
          </div>

          {/* Quick Links */}
          <div className="pt-6 border-t border-slate-200/80">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
              Explore Popular Pages
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-semibold text-teal-600">
              <Link href="/services" className="hover:underline flex items-center gap-1">
                Services <ArrowRight className="w-3 h-3" />
              </Link>
              <span className="text-slate-300">•</span>
              <Link href="/portfolio" className="hover:underline flex items-center gap-1">
                Our Work <ArrowRight className="w-3 h-3" />
              </Link>
              <span className="text-slate-300">•</span>
              <Link href="/about" className="hover:underline flex items-center gap-1">
                About Us <ArrowRight className="w-3 h-3" />
              </Link>
              <span className="text-slate-300">•</span>
              <Link href="/contact" className="hover:underline flex items-center gap-1">
                Contact Us <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
