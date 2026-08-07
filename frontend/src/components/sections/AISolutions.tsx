"use client";

import { motion } from "framer-motion";
import { Cpu, RefreshCw, Cloud, Workflow } from "lucide-react";
import Image from "next/image";
import { solutions } from "@/data/content";
import ScrollReveal from "@/components/ui/ScrollReveal";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Cpu,
  RefreshCw,
  Cloud,
  Workflow,
};

export default function AISolutions() {
  return (
    <section id="solutions" className="py-16 md:py-24 bg-slate-50/50 border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollReveal>
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200/60 text-teal-700 text-xs font-semibold uppercase tracking-wider mb-4">
              OUR SOLUTIONS
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 font-heading leading-tight">
              Smart solutions for modern challenges
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed font-body">
              Industry-focused solutions designed to solve complex problems and create real impact.
            </p>
          </ScrollReveal>
        </div>

        {/* 2-Column Split: Left Solutions List, Right 3D Isometric Visual */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column (6 cols): Solutions List */}
          <div className="lg:col-span-6 space-y-4">
            {solutions.map((item, i) => {
              const Icon = iconMap[item.icon] || Cpu;
              return (
                <ScrollReveal key={item.title} delay={i * 0.1}>
                  <motion.div
                    whileHover={{ x: 6 }}
                    className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md hover:border-teal-500/40 transition-all duration-300 group flex items-start gap-5"
                  >
                    <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0 group-hover:bg-teal-600 group-hover:text-white transition-colors duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-lg text-slate-900 mb-1.5 group-hover:text-teal-700 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-slate-600 text-sm leading-relaxed font-body">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Right Column (6 cols): 3D Isometric Solution Visual */}
          <ScrollReveal delay={0.3} className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-lg aspect-square rounded-3xl overflow-hidden shadow-xl border border-slate-200/80 bg-white">
              <Image
                src="/solutions-3d.png"
                alt="Smart Solutions 3D Isometric Visual"
                fill
                className="object-cover"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
