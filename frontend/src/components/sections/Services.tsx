"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Code,
  Smartphone,
  Brain,
  MessageSquare,
  Share2,
  Video,
  Cloud,
  BarChart3,
  Search,
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Palette,
  Edit3,
  Shield,
  Activity,
  Zap,
  Globe,
  Award,
  Users,
  Building2,
  Calendar,
  Lock,
  Rocket,
  Cpu,
  ShieldCheck,
} from "lucide-react";
import { services } from "@/data/content";
import ScrollReveal from "@/components/ui/ScrollReveal";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Code,
  Smartphone,
  Brain,
  MessageSquare,
  Share2,
  Video,
  Cloud,
  BarChart3,
  Search,
  Palette,
  Edit3,
  Shield,
  Activity,
  Zap,
  Globe,
  Award,
  Users,
  Building2,
  Calendar,
  Lock,
  Rocket,
  Cpu,
};

const serviceCategories = [
  "All Services",
  "AI & Automation",
  "Development",
  "Design",
  "Marketing",
  "Media",
  "Infrastructure",
  "Data & Insights",
];

export default function Services() {
  const [selectedCategory, setSelectedCategory] = useState("All Services");

  let filteredServices = services;
  if (selectedCategory === "AI & Automation") {
    filteredServices = services.filter((s) => {
      const cat = (s.category || "").toLowerCase();
      return cat.includes("artificial") || cat.includes("ai") || cat.includes("automation");
    });
  } else if (selectedCategory === "Media") {
    filteredServices = services.filter((s) => {
      const cat = (s.category || "").toLowerCase();
      return cat.includes("creative") || cat.includes("media");
    });
  } else if (selectedCategory !== "All Services") {
    filteredServices = services.filter((s) => s.category === selectedCategory);
  }

  return (
    <section id="services" className="py-16 md:py-24 bg-[#F9F6EF] border-b border-[#0F8B8D]/10">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Large Rounded Hero Container */}
        <ScrollReveal>
          <div className="relative mb-16 p-8 sm:p-12 lg:p-16 rounded-[32px] bg-[#F9F6EF] border border-[#0F8B8D]/10 shadow-xl overflow-hidden">
            
            {/* Background Effects */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
              <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-[#0F8B8D]/10 blur-[120px] rounded-full" />
              <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-[#2FA7A6]/10 blur-[100px] rounded-full" />
              <svg className="w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="dotted-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1.5" fill="#0F8B8D" opacity="0.3" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#dotted-grid)" />
                <path
                  d="M -100 200 Q 300 50, 700 250 T 1500 150"
                  stroke="#0F8B8D"
                  strokeWidth="1.5"
                  fill="none"
                  strokeDasharray="6 6"
                  opacity="0.4"
                />
              </svg>
            </div>

            {/* Two-Column Hero Layout */}
            <div className="relative z-10 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-16">
              
              {/* Left Column */}
              <div className="lg:col-span-7 max-w-[650px]">
                
                {/* Small Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0F8B8D]/10 border border-[#0F8B8D]/20 text-[#0F8B8D] text-xs font-bold uppercase tracking-wider mb-8">
                  <Sparkles className="w-3.5 h-3.5 text-[#0F8B8D]" />
                  <span>OUR DIGITAL SERVICES &amp; SOLUTIONS</span>
                </div>

                {/* Number 15 & Headline Group */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8 mb-8">
                  <div className="relative shrink-0 flex items-center justify-center p-2 group">
                    <svg className="absolute w-[220px] h-[220px] text-[#0F8B8D]/20 fill-none stroke-current pointer-events-none" viewBox="0 0 200 200">
                      <circle cx="100" cy="100" r="90" strokeWidth="1" strokeDasharray="4 4" />
                      <circle cx="100" cy="100" r="68" strokeWidth="1" opacity="0.6" />
                      <circle cx="170" cy="50" r="3.5" className="fill-[#0F8B8D]" />
                      <circle cx="25" cy="140" r="3" className="fill-[#2FA7A6]" />
                    </svg>

                    <div className="absolute inset-4 bg-gradient-to-tr from-[#0F8B8D]/30 via-[#2FA7A6]/20 to-transparent blur-2xl rounded-full scale-125" />

                    <span
                      className="relative font-black font-heading text-8xl sm:text-9xl lg:text-[135px] leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-[#12A0A0] via-[#0E8388] to-[#0A5C61] select-none"
                      style={{
                        WebkitTextStroke: "1.5px rgba(255, 255, 255, 0.9)",
                        filter: "drop-shadow(0px 8px 16px rgba(15, 139, 141, 0.25)) drop-shadow(0px 2px 4px rgba(0, 0, 0, 0.15))",
                      }}
                    >
                      15
                    </span>
                  </div>

                  <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold font-heading leading-[1.08] tracking-tight">
                    <span className="text-[#132238] block">Specialized</span>
                    <span className="text-[#132238] block">Capabilities Built</span>
                    <span className="text-[#0F8B8D] block">to Drive</span>
                    <span className="text-[#0F8B8D] block">Business Growth</span>
                  </h1>
                </div>

                <p className="text-[#5B6472] text-base sm:text-lg leading-relaxed font-body mb-8 max-w-[650px]">
                  Explore our full suite of digital engineering, AI automation, creative marketing, video production and cloud infrastructure services.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="#all-services"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#0F8B8D] text-white rounded-full font-bold text-sm hover:bg-[#2FA7A6] transition-all duration-300 shadow-lg shadow-[#0F8B8D]/25 hover:-translate-y-0.5"
                  >
                    <span>Explore Services</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-white text-[#132238] border border-[#0F8B8D]/20 rounded-full font-bold text-sm hover:bg-[#0F8B8D]/5 transition-all duration-300 hover:-translate-y-0.5 shadow-xs"
                  >
                    <span>Book Consultation</span>
                    <ArrowUpRight className="w-4 h-4 text-[#0F8B8D]" />
                  </Link>
                </div>
              </div>

              {/* Right Column Visual */}
              <div className="lg:col-span-5 relative min-h-[420px] flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#0F8B8D]/20 via-[#2FA7A6]/10 to-transparent rounded-3xl blur-xl" />
                
                {/* 1. Terminal Code Sandbox Card */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-0 right-4 w-[270px] bg-slate-900/90 text-white rounded-2xl p-5 border border-slate-700/60 shadow-2xl backdrop-blur-md z-20"
                >
                  <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                      <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                    </div>
                    <span className="text-[10px] text-teal-400 font-mono">TerminalLabs.ts</span>
                  </div>
                  <div className="font-mono text-[11px] space-y-1 text-slate-300">
                    <p><span className="text-teal-400">const</span> agent = <span className="text-amber-300">new</span> AIAgent();</p>
                    <p>agent.<span className="text-cyan-300">executeWorkflow</span>();</p>
                    <p className="text-emerald-400 text-[10px]">{`// 🚀 Deployed to Cloud`}</p>
                  </div>
                </motion.div>

                {/* 2. AI Chip Icon Card */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                  className="absolute top-8 left-2 bg-white/80 backdrop-blur-md border border-[#0F8B8D]/15 shadow-xl rounded-2xl p-4 flex items-center gap-3 z-30"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#0F8B8D]/10 text-[#0F8B8D] flex items-center justify-center">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 font-heading">AI Neural Engine</h4>
                    <p className="text-[10px] text-teal-600 font-medium">LLM Integrated</p>
                  </div>
                </motion.div>

                {/* 3. Realtime Telemetry Graph Card */}
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
                  className="absolute bottom-6 right-0 w-[240px] bg-white/90 backdrop-blur-md border border-[#0F8B8D]/15 shadow-2xl rounded-2xl p-4 z-30"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-800 font-heading">Analytics Telemetry</span>
                    <Activity className="w-4 h-4 text-teal-600" />
                  </div>
                  <div className="h-10 w-full flex items-end gap-1">
                    <div className="w-1/6 bg-teal-200 h-[40%] rounded-t-sm" />
                    <div className="w-1/6 bg-teal-300 h-[60%] rounded-t-sm" />
                    <div className="w-1/6 bg-teal-400 h-[45%] rounded-t-sm" />
                    <div className="w-1/6 bg-teal-500 h-[80%] rounded-t-sm" />
                    <div className="w-1/6 bg-[#0F8B8D] h-[65%] rounded-t-sm" />
                    <div className="w-1/6 bg-[#0B6B6D] h-[100%] rounded-t-sm" />
                  </div>
                  <div className="flex justify-between items-center mt-2 text-[10px] font-bold text-teal-700">
                    <span>+48.5% Growth Rate</span>
                    <span className="bg-teal-50 px-1.5 py-0.5 rounded text-teal-800">↑ 48.5%</span>
                  </div>
                </motion.div>

                {/* 4. SLA Uptime Badge */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute bottom-20 left-4 bg-white/90 backdrop-blur-md border border-[#0F8B8D]/15 shadow-xl rounded-2xl p-3.5 flex items-center gap-3 z-20"
                >
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <Cloud className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-[11px] font-bold text-slate-900 font-heading">Cloud Multi-Region</h5>
                    <span className="text-[9px] font-bold text-emerald-700">99.99% SLA Uptime</span>
                  </div>
                </motion.div>

                {/* 5. SOC2 Compliance Badge */}
                <motion.div
                  animate={{ scale: [1, 1.03, 1] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute bottom-0 left-36 bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-lg rounded-xl px-3 py-2 flex items-center gap-2 z-30"
                >
                  <ShieldCheck className="w-4 h-4 text-teal-600" />
                  <div>
                    <h6 className="text-[10px] font-bold text-slate-900">Enterprise Security</h6>
                    <p className="text-[8px] text-slate-500 font-semibold">SOC 2 Type II Compliant</p>
                  </div>
                </motion.div>

              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Anchor point for smooth scrolling */}
        <div id="all-services" className="scroll-mt-28 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-[#0F8B8D]/15">
            <div>
              <h3 className="text-2xl font-extrabold text-[#132238] font-heading">
                All 15 Specialized Services
              </h3>
              <p className="text-sm text-[#5B6472] font-body mt-1">
                Filter by category to explore targeted technical and creative solutions.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {serviceCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-[#0F8B8D] text-white shadow-md shadow-[#0F8B8D]/20 scale-105"
                      : "bg-white text-slate-600 border border-slate-200 hover:border-[#0F8B8D]/40 hover:bg-[#0F8B8D]/5"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* 15 Services Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredServices.map((service, i) => {
              const ServiceIcon = iconMap[service.icon] || Code;

              return (
                <ScrollReveal key={service.id} delay={i * 0.04}>
                  <div className="group h-full bg-white rounded-2xl border border-slate-200/80 p-7 shadow-sm hover:shadow-xl hover:border-[#0F8B8D]/40 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1">
                    <div>
                      {/* Top Bar: Icon + Category Badge */}
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-12 h-12 rounded-2xl bg-[#0F8B8D]/10 text-[#0F8B8D] flex items-center justify-center group-hover:bg-[#0F8B8D] group-hover:text-white transition-colors duration-300 shadow-xs">
                          <ServiceIcon className="w-6 h-6" />
                        </div>
                        <span className="text-[11px] font-bold text-[#0F8B8D] bg-[#0F8B8D]/8 px-3 py-1 rounded-full uppercase tracking-wider">
                          {service.category}
                        </span>
                      </div>

                      {/* Title & Tagline */}
                      <h4 className="text-xl font-extrabold text-[#132238] font-heading group-hover:text-[#0F8B8D] transition-colors mb-2">
                        {service.title}
                      </h4>
                      <p className="text-xs font-bold text-[#0F8B8D] mb-3">
                        {service.tagline}
                      </p>

                      {/* Description */}
                      <p className="text-slate-600 text-xs leading-relaxed font-body mb-6">
                        {service.description}
                      </p>

                      {/* Features List */}
                      <div className="space-y-2 mb-8 pt-4 border-t border-slate-100">
                        {service.features.slice(0, 4).map((feature, fid) => (
                          <div key={fid} className="flex items-center gap-2 text-xs text-slate-700">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#0F8B8D] shrink-0" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom CTA Link */}
                    <Link
                      href={`/services/${service.id}`}
                      className="inline-flex items-center justify-between w-full pt-4 border-t border-slate-100 text-xs font-bold text-[#132238] group-hover:text-[#0F8B8D] transition-colors"
                    >
                      <span>Learn Details &amp; Workflow</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA Banner */}
        <ScrollReveal>
          <div className="mt-16 p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#132238] via-[#1a2f4c] to-[#0F8B8D] text-white shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#2FA7A6] mb-2 block">
                CUSTOM PROJECTS &amp; RETAINERS AVAILABLE
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold font-heading">
                Need a tailored engineering solution?
              </h3>
              <p className="text-sm text-slate-300 mt-2 max-w-xl font-body">
                We design custom SLA packages, multi-agent AI ecosystems, and dedicated retainer teams for enterprise requirements.
              </p>
            </div>
            <Link
              href="/contact"
              className="px-8 py-4 bg-white text-[#132238] rounded-full font-bold text-sm hover:bg-[#F9F6EF] transition-all duration-300 shadow-lg shrink-0 hover:-translate-y-0.5 flex items-center gap-2"
            >
              <span>Schedule a Project Consultation</span>
              <ArrowRight className="w-4 h-4 text-[#0F8B8D]" />
            </Link>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
