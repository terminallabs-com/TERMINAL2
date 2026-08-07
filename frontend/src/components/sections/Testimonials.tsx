"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight, Target } from "lucide-react";
import { trustedCompanies } from "@/data/content";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Image from "next/image";

const testimonials = [
  {
    name: "Aarav Sharma",
    title: "Chief Data Officer",
    project: "AI Analytics Platform",
    photo: "/testimonials/aarav-sharma.png",
    quote:
      "Terminal Labs turned our raw data into real-time actionable insights. Their enterprise-grade AI platform completely transformed our decision-making and helped us boost operational efficiency overnight. Outstanding work!",
    rating: 5,
  },
  {
    name: "Rohan Mehta",
    title: "Head of Growth",
    project: "WhatsApp CRM Engine",
    photo: "/testimonials/rohan-mehta.png",
    quote:
      "The automated customer broadcast and instant lead capture feature revolutionized our sales pipeline. We responded to incoming leads 3x faster within the first week alone!",
    rating: 5,
  },
  {
    name: "Priya Iyer",
    title: "Director of Operations",
    project: "SaaS Management System",
    photo: "/testimonials/priya-iyer.png",
    quote:
      "Terminal Labs streamlined our entire workflow with a custom, scalable SaaS platform. It eliminated our administrative bottlenecks so we could focus purely on business growth.",
    rating: 5,
  },
  {
    name: "Sophie Dubois",
    title: "Vice President of Marketing",
    project: "Corporate Website",
    photo: "/testimonials/sophie-dubois.png",
    quote:
      "They built us a slick, high-converting corporate website that established our global authority and immediately boosted our incoming qualified leads.",
    rating: 5,
  },
  {
    name: "Elena Rossi",
    title: "Creative Director",
    project: "Brand Identity & Design System",
    photo: "/testimonials/elena-rossi.png",
    quote:
      "From the UI/UX design system to the brand style guide, Terminal Labs delivered a modern aesthetic that elevated our agency's entire market presence.",
    rating: 5,
  },
  {
    name: "Lukas Weber",
    title: "Head of Product",
    project: "Mobile Banking App",
    photo: "/testimonials/lukas-weber.png",
    quote:
      "An incredible mix of high security and seamless UX. The biometric authentication is lightning fast, and our users love how clean and intuitive the app feels.",
    rating: 5,
  },
  {
    name: "Matteo Bianchi",
    title: "Chief Technology Officer",
    project: "Automated Video Production Hub",
    photo: "/testimonials/matteo-bianchi.png",
    quote:
      "Their AI-driven video synthesis platform cut our content creation time by over 70%. It has been an absolute game-changer for our creative team.",
    rating: 5,
  },
  {
    name: "Henrik Lindqvist",
    title: "Lead DevOps Engineer",
    project: "Cloud DevOps Infrastructure",
    photo: "/testimonials/henrik-lindqvist.png",
    quote:
      "Terminal Labs automated our multi-cloud deployment pipeline seamlessly. Deployments that used to take hours now take minutes, with zero downtime.",
    rating: 5,
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextTestimonial = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prevTestimonial = useCallback(() => {
    setDirection(-1);
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  }, []);

  // Auto-rotate every 6 seconds
  useEffect(() => {
    const timer = setInterval(nextTestimonial, 6000);
    return () => clearInterval(timer);
  }, [nextTestimonial]);

  const active = testimonials[activeIndex];

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 80 : -80,
      opacity: 0,
      scale: 0.96,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -80 : 80,
      opacity: 0,
      scale: 0.96,
    }),
  };

  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-slate-50 via-white to-slate-50/50 border-b border-slate-200/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollReveal>
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200/60 text-teal-700 text-xs font-semibold uppercase tracking-wider mb-4">
              CLIENT TESTIMONIALS
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 font-heading leading-tight">
              Trusted by innovative leaders{" "}
              <span className="text-[#0F8B8D]">worldwide</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed font-body">
              Real feedback from real clients who transformed their businesses
              with Terminal Labs.
            </p>
          </ScrollReveal>
        </div>

        {/* Featured Testimonial Spotlight */}
        <ScrollReveal>
          <div className="relative max-w-5xl mx-auto">
            {/* Main Card */}
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xl overflow-hidden">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeIndex}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    duration: 0.4,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                  className="flex flex-col md:flex-row"
                >
                  {/* Left: Photo */}
                  <div className="md:w-2/5 relative bg-gradient-to-br from-[#0F8B8D]/10 via-teal-50 to-[#0F8B8D]/5 flex items-center justify-center p-8 md:p-12">
                    <div className="relative">
                      {/* Decorative rings */}
                      <div className="absolute -inset-4 rounded-full border-2 border-dashed border-[#0F8B8D]/15 animate-[spin_25s_linear_infinite]" />
                      <div className="absolute -inset-8 rounded-full border border-[#0F8B8D]/10 animate-[spin_35s_linear_infinite_reverse]" />

                      {/* Photo */}
                      <div className="relative w-44 h-44 sm:w-52 sm:h-52 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-white shadow-2xl ring-4 ring-[#0F8B8D]/10">
                        <Image
                          src={active.photo}
                          alt={active.name}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 180px, 224px"
                        />
                      </div>

                      {/* Project badge */}
                      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-[#0F8B8D] text-white text-[10px] font-bold uppercase tracking-wider rounded-full shadow-lg whitespace-nowrap">
                        {active.project}
                      </div>
                    </div>
                  </div>

                  {/* Right: Content */}
                  <div className="md:w-3/5 p-8 sm:p-10 md:p-12 flex flex-col justify-center">
                    {/* Stars */}
                    <div className="flex items-center gap-1 mb-5">
                      {[...Array(active.rating)].map((_, j) => (
                        <Star
                          key={j}
                          className="w-4 h-4 fill-amber-400 text-amber-400"
                        />
                      ))}
                      <span className="ml-2 text-xs font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                        5.0
                      </span>
                    </div>

                    {/* Quote Icon */}
                    <Quote className="w-8 h-8 text-[#0F8B8D]/20 mb-3 -scale-x-100" />

                    {/* Quote Text */}
                    <p className="text-slate-700 text-base sm:text-lg leading-relaxed font-body italic mb-8">
                      {active.quote}
                    </p>

                    {/* Author Info */}
                    <div className="border-t border-slate-200/60 pt-5">
                      <h4 className="font-heading font-extrabold text-lg text-slate-900">
                        {active.name}
                      </h4>
                      <p className="text-sm text-[#0F8B8D] font-semibold">
                        {active.title}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8">
              {/* Prev / Next */}
              <div className="flex items-center gap-3">
                <button
                  onClick={prevTestimonial}
                  className="w-11 h-11 rounded-full border border-slate-200 bg-white hover:bg-[#0F8B8D] hover:text-white hover:border-[#0F8B8D] flex items-center justify-center transition-all duration-200 shadow-sm cursor-pointer"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="w-11 h-11 rounded-full border border-slate-200 bg-white hover:bg-[#0F8B8D] hover:text-white hover:border-[#0F8B8D] flex items-center justify-center transition-all duration-200 shadow-sm cursor-pointer"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Dots Indicator */}
              <div className="flex items-center gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setDirection(i > activeIndex ? 1 : -1);
                      setActiveIndex(i);
                    }}
                    className={`rounded-full transition-all duration-300 cursor-pointer ${
                      i === activeIndex
                        ? "w-8 h-2.5 bg-[#0F8B8D]"
                        : "w-2.5 h-2.5 bg-slate-300 hover:bg-slate-400"
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>

              {/* Counter */}
              <div className="text-xs font-bold text-slate-400 font-heading">
                <span className="text-[#0F8B8D] text-base">
                  {String(activeIndex + 1).padStart(2, "0")}
                </span>{" "}
                / {String(testimonials.length).padStart(2, "0")}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Small Avatar Row with all 8 testimonial people */}
        <div className="mt-16 pt-10 border-t border-slate-200/60">
          <p className="text-center text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">
            OUR HAPPY CLIENTS
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
            {testimonials.map((t, i) => (
              <button
                key={t.name}
                onClick={() => {
                  setDirection(i > activeIndex ? 1 : -1);
                  setActiveIndex(i);
                }}
                className={`relative w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden border-2 transition-all duration-300 cursor-pointer ${
                  i === activeIndex
                    ? "border-[#0F8B8D] ring-4 ring-[#0F8B8D]/15 scale-110"
                    : "border-slate-200 hover:border-[#0F8B8D]/40 opacity-60 hover:opacity-100"
                }`}
              >
                <Image
                  src={t.photo}
                  alt={t.name}
                  fill
                  className="object-cover"
                  sizes="56px"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Trusted By Client Marquee */}
        <div className="mt-12 pt-8 border-t border-slate-200/60">
          <p className="text-center text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">
            TRUSTED BY INNOVATIVE COMPANIES
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14 opacity-70">
            {trustedCompanies.slice(0, 5).map((company, i) => (
              <div
                key={i}
                className="flex items-center gap-2 text-slate-700 font-heading font-semibold text-sm"
              >
                <Target className="w-4 h-4 text-teal-600" />
                <span>{company.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
