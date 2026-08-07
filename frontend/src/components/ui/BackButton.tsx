"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Home, Grid } from "lucide-react";

export default function BackButton() {
  const router = useRouter();

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        onClick={() => router.back()}
        className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-teal-700 transition-colors bg-white/80 backdrop-blur-md px-4 py-2 rounded-full border border-slate-200/80 shadow-xs cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Go Back
      </button>

      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-teal-700 transition-colors bg-white/80 backdrop-blur-md px-4 py-2 rounded-full border border-slate-200/80 shadow-xs"
      >
        <Home className="w-4 h-4 text-teal-600" />
        Back to Home
      </Link>

      <Link
        href="/services"
        className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-teal-700 transition-colors bg-white/80 backdrop-blur-md px-4 py-2 rounded-full border border-slate-200/80 shadow-xs"
      >
        <Grid className="w-4 h-4 text-teal-600" />
        All Services
      </Link>
    </div>
  );
}
