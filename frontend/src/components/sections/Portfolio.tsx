"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  Brain,
  MessageSquare,
  Layers,
  Globe,
  Palette,
  Smartphone,
  Video,
  Cloud,
  LucideIcon,
} from "lucide-react";
import { portfolioCategories, portfolioItems } from "@/data/content";
import ScrollReveal from "@/components/ui/ScrollReveal";

const iconMap: Record<string, LucideIcon> = {
  Brain,
  MessageSquare,
  Layers,
  Globe,
  Palette,
  Smartphone,
  Video,
  Cloud,
};

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All Projects");

  const filteredItems =
    activeCategory === "All Projects"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory);

  return (
    <section id="portfolio" className="py-16 md:py-24 bg-[#FAF8F5]/50 border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <ScrollReveal>
            <span className="text-teal-600 text-xs font-bold uppercase tracking-wider block mb-2">
              OUR WORK
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading leading-tight">
              Featured Projects
            </h2>
          </ScrollReveal>
        </div>

        {/* Filter Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {portfolioCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-teal-700 text-white shadow-xs"
                  : "bg-white border border-slate-200/80 text-slate-600 hover:bg-slate-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 4-Column Grid of Projects */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="wait">
            {filteredItems.map((item, i) => {
              const CategoryIcon = (item.icon && iconMap[item.icon]) || Layers;

              return (
                <ScrollReveal key={item.title} delay={i * 0.05}>
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    whileHover={{ y: -6 }}
                    className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-xl hover:border-teal-500/30 transition-all duration-300 group flex flex-col justify-between h-full"
                  >
                    {/* Image Block with Floating Icon */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-950 flex items-center justify-center">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                        className="object-contain transition-transform duration-500 group-hover:scale-105"
                      />
                      {/* Floating Icon Badge */}
                      <div className="absolute -bottom-3 left-4 w-9 h-9 rounded-xl bg-white shadow-md border border-slate-100 flex items-center justify-center text-teal-600 z-10 group-hover:scale-110 transition-transform duration-300">
                        <CategoryIcon className="w-4 h-4" />
                      </div>
                    </div>

                    {/* Content Block */}
                    <div className="p-5 pt-6 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-heading font-bold text-slate-900 text-base mb-2 group-hover:text-teal-700 transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-slate-500 text-xs leading-relaxed font-body line-clamp-2">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </ScrollReveal>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
