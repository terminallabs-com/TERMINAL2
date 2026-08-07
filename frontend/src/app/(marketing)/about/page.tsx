"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Testimonials from "@/components/sections/Testimonials";
import ScrollReveal from "@/components/ui/ScrollReveal";
import MagneticButton from "@/components/ui/MagneticButton";
import Link from "next/link";
import {
  Zap,
  ShieldCheck,
  Award,
  Users,
  Building2,
  Globe,
  Calendar,
  ArrowRight,
  Cpu,
  TrendingUp,
} from "lucide-react";

export default function AboutPage() {
  const valueCards = [
    {
      icon: Zap,
      title: "Innovation First",
      description:
        "We embrace emerging technologies and AI to build future-ready solutions that create real impact.",
    },
    {
      icon: ShieldCheck,
      title: "Quality & Security",
      description:
        "Enterprise-grade security and rigorous testing ensure reliable, scalable and secure software.",
    },
    {
      icon: Award,
      title: "Expert Team",
      description:
        "Our engineers, designers and strategists bring deep expertise and a passion for excellence.",
    },
    {
      icon: Users,
      title: "Client Success",
      description:
        "We partner closely with our clients to deliver solutions that drive growth and long-term value.",
    },
  ];

  const stats = [
    {
      icon: Users,
      value: "50+",
      label: "Projects Delivered",
    },
    {
      icon: Building2,
      value: "30+",
      label: "Happy Clients",
    },
    {
      icon: Globe,
      value: "10+",
      label: "Industries Served",
    },
    {
      icon: Calendar,
      value: "3+",
      label: "Years of Excellence",
    },
  ];

  return (
    <>
      <Navbar />
      <main className="bg-[#FAF8F5]">
        {/* About Hero & Content Section */}
        <section className="pt-24 lg:pt-32 pb-20 border-b border-slate-200/60 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Top Grid: Left Text + Right 3D Illustration */}
            <div className="grid lg:grid-cols-12 gap-12 items-center mb-16">
              {/* Left Column: Heading & Description */}
              <div className="lg:col-span-7 max-w-2xl">
                <ScrollReveal>
                  <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-slate-200/50 text-slate-700 mb-6 tracking-wide border border-slate-300/40">
                    About Terminal Labs
                  </span>
                </ScrollReveal>

                <ScrollReveal delay={0.1}>
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 font-heading leading-[1.15] tracking-tight mb-4">
                    Pioneering intelligent software engineering
                  </h1>
                </ScrollReveal>

                <ScrollReveal delay={0.15}>
                  <div className="w-12 h-1 bg-teal-600 rounded-full mb-6" />
                </ScrollReveal>

                <ScrollReveal delay={0.2}>
                  <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-body">
                    Terminal Labs was founded on a simple principle: build software that matters. We combine deep technical rigor with modern AI capabilities to help ambitious companies lead their industries.
                  </p>
                </ScrollReveal>
              </div>

              {/* Right Column: 3D Illustration Graphics matching reference */}
              <ScrollReveal delay={0.3} className="lg:col-span-5 hidden lg:block">
                <div className="relative w-full h-[360px] flex items-center justify-center">
                  {/* Outer Orbital Dotted Rings */}
                  <div className="absolute w-72 h-72 rounded-full border border-dashed border-teal-500/20 animate-spin-slow" />
                  <div className="absolute w-96 h-96 rounded-full border border-dashed border-slate-300/30" />

                  {/* Main Browser Window Card */}
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="relative z-10 bg-white/90 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-slate-200/80 w-80 mb-12"
                  >
                    <div className="flex items-center gap-1.5 mb-4">
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                    </div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-9 h-9 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-600 font-bold font-mono text-sm">
                        &lt;/&gt;
                      </div>
                      <div className="space-y-1.5 flex-1">
                        <div className="h-2 w-full bg-slate-200 rounded-full" />
                        <div className="h-2 w-2/3 bg-slate-100 rounded-full" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="h-2 w-5/6 bg-slate-100 rounded-full" />
                      <div className="h-2 w-1/2 bg-slate-100 rounded-full" />
                    </div>
                  </motion.div>

                  {/* 3 Bottom Floating Feature Cards */}
                  <div className="absolute bottom-2 z-20 flex gap-4">
                    {/* Card 1: AI Chip */}
                    <motion.div
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      className="bg-white rounded-2xl p-3.5 shadow-lg border border-slate-200/80 flex items-center justify-center w-20 h-20 text-teal-600"
                    >
                      <div className="text-center">
                        <Cpu className="w-6 h-6 mx-auto mb-1 text-teal-600" />
                        <span className="text-[10px] font-bold text-teal-700 block">AI</span>
                      </div>
                    </motion.div>

                    {/* Card 2: Growth Chart */}
                    <motion.div
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                      className="bg-white rounded-2xl p-3.5 shadow-lg border border-slate-200/80 flex items-center justify-center w-20 h-20 text-teal-600"
                    >
                      <TrendingUp className="w-7 h-7 text-teal-600" />
                    </motion.div>

                    {/* Card 3: Security Shield */}
                    <motion.div
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                      className="bg-white rounded-2xl p-3.5 shadow-lg border border-slate-200/80 flex items-center justify-center w-20 h-20 text-teal-600"
                    >
                      <ShieldCheck className="w-7 h-7 text-teal-600" />
                    </motion.div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* 4 Feature Value Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {valueCards.map((card, i) => {
                const Icon = card.icon;
                return (
                  <ScrollReveal key={card.title} delay={i * 0.08}>
                    <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-lg transition-all duration-300 h-full flex flex-col justify-between group">
                      <div>
                        {/* Circular Light-Teal Badge */}
                        <div className="w-12 h-12 rounded-full bg-teal-50/80 border border-teal-100/80 flex items-center justify-center text-teal-600 mb-5 group-hover:scale-110 transition-transform duration-300">
                          <Icon className="w-6 h-6" />
                        </div>
                        <h3 className="font-heading font-bold text-slate-900 text-lg mb-3 group-hover:text-teal-700 transition-colors">
                          {card.title}
                        </h3>
                        <p className="text-slate-500 text-xs sm:text-sm leading-relaxed font-body">
                          {card.description}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>

            {/* Bottom Stats Card Bar */}
            <ScrollReveal delay={0.4}>
              <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
                {stats.map((stat, i) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={i}
                      className={`flex items-center gap-4 ${
                        i !== 0 ? "pt-4 sm:pt-0 sm:pl-6" : ""
                      }`}
                    >
                      <div className="w-12 h-12 rounded-full bg-slate-100/80 border border-slate-200/60 flex items-center justify-center text-slate-700 shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-2xl sm:text-3xl font-extrabold text-teal-600 font-heading leading-tight">
                          {stat.value}
                        </div>
                        <div className="text-xs text-slate-600 font-semibold mt-0.5 font-body">
                          {stat.label}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Testimonials */}
        <Testimonials />

        {/* Call to Action */}
        <section className="py-20 bg-slate-900 text-white text-center">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading mb-6">
              Let&apos;s build your next breakthrough product
            </h2>
            <p className="text-slate-300 text-base sm:text-lg mb-8 font-body">
              Partner with Terminal Labs and experience engineering excellence firsthand.
            </p>
            <MagneticButton>
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 px-8 py-4 bg-teal-600 text-white rounded-full font-semibold text-base hover:bg-teal-700 transition-all duration-300 shadow-lg shadow-teal-600/30"
              >
                Schedule a Consultation
                <ArrowRight className="w-5 h-5" />
              </Link>
            </MagneticButton>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
