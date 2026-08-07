"use client";

import { motion } from "framer-motion";
import { Package, Users, Rocket, Clock } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function PortfolioHero() {
  const stats = [
    {
      icon: Package,
      value: "50+",
      title: "Projects Delivered",
      subtitle: "Across industries",
    },
    {
      icon: Users,
      value: "30+",
      title: "Happy Clients",
      subtitle: "Worldwide",
    },
    {
      icon: Rocket,
      value: "98%",
      title: "Client Satisfaction",
      subtitle: "Rate",
    },
    {
      icon: Clock,
      value: "3+",
      title: "Years of Excellence",
      subtitle: "In Digital Innovation",
    },
  ];

  return (
    <section className="bg-[#FAF8F5] pt-24 lg:pt-32 pb-16 lg:pb-20 border-b border-slate-200/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center mb-16">
          {/* Left Column (Text Content) */}
          <div className="lg:col-span-7 max-w-2xl">
            <ScrollReveal>
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-slate-200/50 text-slate-700 mb-6 tracking-wide border border-slate-300/40">
                Selected Work & Projects
              </span>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 font-heading leading-[1.15] tracking-tight">
                Empowering world-class{" "}
                <span className="text-teal-600">digital</span> products
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed font-body">
                Explore our portfolio of AI platforms, scalable SaaS products,
                high-conversion web platforms, and mobile apps built for market leaders.
              </p>
            </ScrollReveal>
          </div>

          {/* Right Column (Abstract Glassmorphic 3D Graphic Cards) */}
          <ScrollReveal delay={0.3} className="lg:col-span-5 hidden lg:block">
            <div className="relative w-full h-[320px] flex items-center justify-center">
              {/* Background Glow */}
              <div className="absolute inset-0 bg-teal-500/10 blur-3xl rounded-full" />

              {/* Main Illustration Card */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="relative z-10 bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-slate-200/80 w-72"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                  </div>
                </div>
                {/* SVG Line Chart Graphic */}
                <svg viewBox="0 0 200 80" className="w-full h-20 text-teal-600 fill-none stroke-current stroke-2">
                  <path d="M 0 60 Q 40 40, 80 50 T 160 20 T 200 30" />
                </svg>
                <div className="space-y-2 mt-2">
                  <div className="h-2 w-3/4 bg-slate-100 rounded-full" />
                  <div className="h-2 w-1/2 bg-slate-100 rounded-full" />
                </div>
              </motion.div>

              {/* Top Floating Mini Card */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-4 left-4 z-20 bg-white/90 backdrop-blur-md rounded-xl p-3 shadow-lg border border-slate-200/80 flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center font-bold text-xs">
                  ⚡
                </div>
                <div className="space-y-1">
                  <div className="h-2 w-16 bg-slate-200 rounded-full" />
                  <div className="h-1.5 w-10 bg-slate-100 rounded-full" />
                </div>
              </motion.div>

              {/* Bottom Floating Code Card */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute bottom-6 left-8 z-20 bg-white/90 backdrop-blur-md rounded-xl p-3.5 shadow-lg border border-slate-200/80 flex items-center gap-3"
              >
                <span className="text-teal-600 font-mono text-xs font-bold">&lt;/&gt;</span>
                <div className="space-y-1.5">
                  <div className="h-2 w-20 bg-slate-200 rounded-full" />
                  <div className="h-1.5 w-12 bg-slate-100 rounded-full" />
                </div>
              </motion.div>
            </div>
          </ScrollReveal>
        </div>

        {/* 4 Stat Cards Row */}
        <ScrollReveal delay={0.4}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md transition-all duration-300 flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-teal-50/80 border border-teal-100 text-teal-600 flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-2xl font-extrabold text-slate-900 font-heading leading-none">
                      {stat.value}
                    </div>
                    <div className="text-xs font-bold text-slate-800 mt-1">
                      {stat.title}
                    </div>
                    <div className="text-[11px] text-slate-500 font-medium">
                      {stat.subtitle}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
