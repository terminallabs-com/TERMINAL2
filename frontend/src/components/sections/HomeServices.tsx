"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, PanInfo } from "framer-motion";
import Link from "next/link";
import {
  Brain,
  Code,
  Smartphone,
  Cloud,
  Palette,
  BarChart3,
  Zap,
  Search,
  Video,
  Share2,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

interface ServiceItem {
  id: number;
  title: string;
  category: string;
  desc: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  href: string;
}

const homeServices: ServiceItem[] = [
  {
    id: 1,
    title: "AI Agents",
    category: "AI & Automation",
    desc: "Automate conversations, support and operations with intelligent AI.",
    icon: Brain,
    href: "/services/ai-agents",
  },
  {
    id: 2,
    title: "Web Development",
    category: "Development",
    desc: "Modern websites built for speed, growth and conversions.",
    icon: Code,
    href: "/services/web-development",
  },
  {
    id: 3,
    title: "Mobile Apps",
    category: "Development",
    desc: "Native and cross-platform mobile experiences.",
    icon: Smartphone,
    href: "/services/mobile-app-development",
  },
  {
    id: 4,
    title: "Cloud Solutions",
    category: "Infrastructure",
    desc: "Secure scalable infrastructure for growing businesses.",
    icon: Cloud,
    href: "/services/devops-cloud-solutions",
  },
  {
    id: 5,
    title: "UI/UX Design",
    category: "Design",
    desc: "Beautiful interfaces users enjoy using.",
    icon: Palette,
    href: "/services/ui-ux-brand-identity-design",
  },
  {
    id: 6,
    title: "Data Analytics",
    category: "Data & Insights",
    desc: "Transform business data into actionable insights.",
    icon: BarChart3,
    href: "/services/data-analytics-visualization",
  },
  {
    id: 7,
    title: "Automation",
    category: "AI & Automation",
    desc: "Connect apps and eliminate repetitive work.",
    icon: Zap,
    href: "/services/automation-workflows",
  },
  {
    id: 8,
    title: "SEO",
    category: "Marketing",
    desc: "Improve visibility and organic growth.",
    icon: Search,
    href: "/services/seo-search-engine-optimization",
  },
  {
    id: 9,
    title: "Video Production",
    category: "Media",
    desc: "Professional videos that increase engagement.",
    icon: Video,
    href: "/services/video-editing-production",
  },
  {
    id: 10,
    title: "Social Media",
    category: "Marketing",
    desc: "Build a strong online brand presence.",
    icon: Share2,
    href: "/services/social-media-management",
  },
];

const TOTAL = homeServices.length;
const AUTO_SLIDE_MS = 2000;

export default function HomeServices() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Detect prefers-reduced-motion — initialize via lazy state, subscribe via effect
  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Sync initial value inside a microtask to avoid synchronous setState in effect
    queueMicrotask(() => setPrefersReducedMotion(mql.matches));
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  // Navigate helpers
  const goTo = useCallback((index: number) => {
    setCurrentIndex(((index % TOTAL) + TOTAL) % TOTAL);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % TOTAL);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + TOTAL) % TOTAL);
  }, []);

  // Auto-slide timer — restarts on every currentIndex change or hover change
  useEffect(() => {
    if (isHovered || prefersReducedMotion) {
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = null;
      return;
    }
    timerRef.current = setInterval(nextSlide, AUTO_SLIDE_MS);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [nextSlide, isHovered, currentIndex, prefersReducedMotion]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 0;
      if (!inView) return;

      if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevSlide();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        nextSlide();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  // Drag / swipe handler
  const handleDragEnd = (_e: MouseEvent | TouchEvent | PointerEvent, { offset }: PanInfo) => {
    if (offset.x < -40) nextSlide();
    else if (offset.x > 40) prevSlide();
  };

  // Compute per-card animation values
  const getCardTransform = (index: number) => {
    let diff = index - currentIndex;
    if (diff > TOTAL / 2) diff -= TOTAL;
    if (diff < -TOTAL / 2) diff += TOTAL;
    const absDiff = Math.abs(diff);

    // Cards far away — completely hidden
    if (absDiff > 2) {
      return {
        x: diff > 0 ? 700 : -700,
        scale: 0.75,
        opacity: 0,
        zIndex: 0,
      };
    }

    // Spacing: active=0, adjacent=±260, outer=±440 (desktop)
    const offsets = [0, 260, 440];
    const scales = [1, 0.9, 0.8];
    const opacities = [1, 0.25, 0.18];

    return {
      x: diff * (offsets[absDiff] || 440),
      scale: scales[absDiff] ?? 0.8,
      opacity: opacities[absDiff] ?? 0.18,
      zIndex: 10 - absDiff * 3,
    };
  };

  // Only animate GPU-friendly properties
  const springTransition = prefersReducedMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 170, damping: 26, mass: 1 };

  return (
    <section
      ref={sectionRef}
      className="py-24 md:py-32 bg-[#F9F6EF] text-[#132238] overflow-hidden relative"
      aria-roledescription="carousel"
      aria-label="Our services carousel"
    >
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/15 rounded-full blur-[140px] opacity-40 pointer-events-none" />

      <div className="container relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0F8B8D]/10 border border-[#0F8B8D]/20 text-[#0F8B8D] text-xs font-bold uppercase tracking-wider mb-4">
                OUR SERVICES
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-semibold leading-tight mb-6 text-[#132238]">
                Solutions That{" "}
                <span className="text-[#0F8B8D] italic">Scale Businesses</span>
              </h2>
              <p className="text-lg text-[#5B6472] font-body max-w-xl leading-relaxed">
                From AI automation to cloud infrastructure, we build digital
                products that help businesses grow.
              </p>
            </div>
            <div>
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 px-6 py-3 bg-white hover:bg-[#0F8B8D]/5 border border-[#0F8B8D]/20 rounded-full text-[#132238] font-bold text-sm transition-all duration-300 shadow-xs"
              >
                View All Services
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#0F8B8D]" />
              </Link>
            </div>
          </div>
        </ScrollReveal>

        {/* Carousel */}
        <motion.div
          className="relative h-[420px] sm:h-[460px] md:h-[500px] w-full flex items-center justify-center cursor-grab active:cursor-grabbing touch-pan-y"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.15}
          onDragEnd={handleDragEnd}
          role="region"
          aria-live="off"
        >

          {/* Arrow buttons */}
          <button
            onClick={prevSlide}
            aria-label="Previous service"
            className="absolute left-2 md:left-4 z-[35] w-10 h-10 md:w-12 md:h-12 rounded-full bg-white hover:bg-[#0F8B8D]/5 border border-slate-200 flex items-center justify-center text-slate-600 hover:text-[#0F8B8D] transition-all duration-200 shadow-sm"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextSlide}
            aria-label="Next service"
            className="absolute right-2 md:right-4 z-[35] w-10 h-10 md:w-12 md:h-12 rounded-full bg-white hover:bg-[#0F8B8D]/5 border border-slate-200 flex items-center justify-center text-slate-600 hover:text-[#0F8B8D] transition-all duration-200 shadow-sm"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Cards */}
          {homeServices.map((service, index) => {
            const transform = getCardTransform(index);
            const isActive = index === currentIndex;
            const Icon = service.icon;

            return (
              <motion.div
                key={service.id}
                animate={{
                  x: transform.x,
                  scale: transform.scale,
                  opacity: transform.opacity,
                  zIndex: transform.zIndex,
                }}
                transition={springTransition}
                className="absolute w-[310px] sm:w-[380px] md:w-[560px] lg:w-[620px] h-[360px] sm:h-[380px] md:h-[420px] will-change-transform"
                style={{
                  transformOrigin: "center center",
                  filter: isActive ? "none" : `blur(${Math.abs(index - currentIndex) > 0 ? 4 : 0}px)`,
                }}
                aria-hidden={!isActive}
                role="group"
                aria-roledescription="slide"
                aria-label={`Slide ${index + 1} of ${TOTAL}: ${service.title}`}
              >
                <div
                  className={`w-full h-full rounded-3xl p-7 sm:p-8 md:p-10 flex flex-col justify-between overflow-hidden transition-all duration-500 border group
                    ${
                      isActive
                        ? "pointer-events-auto bg-white backdrop-blur-[24px] border-slate-200/80 shadow-xl"
                        : "pointer-events-none bg-white/60 border-slate-200/50"
                    }
                  `}
                  onClick={() => {
                    if (!isActive) goTo(index);
                  }}
                >
                  {/* Top row: icon + category */}
                  <div className="relative z-10 flex justify-between items-start">
                    <div
                      className={`w-12 h-12 md:w-14 md:h-14 rounded-2xl flex items-center justify-center border transition-all duration-500
                        ${isActive ? "bg-[#0F8B8D]/10 border-[#0F8B8D]/15 shadow-xs" : "bg-slate-100 border-slate-200/60"}
                      `}
                    >
                      <Icon
                        className={`w-5 h-5 md:w-6 md:h-6 transition-colors duration-300 ${isActive ? "text-[#0F8B8D]" : "text-slate-400"}`}
                        strokeWidth={1.5}
                      />
                    </div>
                    {isActive && (
                      <span className="px-3 py-1 rounded-full border border-[#0F8B8D]/20 bg-[#0F8B8D]/10 text-[11px] font-bold text-[#0F8B8D] uppercase tracking-wider">
                        {service.category}
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="relative z-10 mt-auto">
                    <h3 className="text-2xl sm:text-3xl md:text-[2.2rem] font-heading font-extrabold text-[#132238] mb-3 leading-tight group-hover:text-[#0F8B8D] transition-colors">
                      {service.title}
                    </h3>
                    {isActive && (
                      <p className="text-[#5B6472] text-base md:text-lg font-body leading-relaxed max-w-md mb-6">
                        {service.desc}
                      </p>
                    )}

                    {/* Explore button — only on active card */}
                    {isActive && (
                      <Link
                        href={service.href}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F8B8D]/5 hover:bg-[#0F8B8D]/10 border border-[#0F8B8D]/20 hover:border-[#0F8B8D]/30 text-sm font-bold text-[#132238] hover:text-[#0F8B8D] transition-all duration-300 group/btn"
                        tabIndex={isActive ? 0 : -1}
                      >
                        Explore Solution
                        <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-200" />
                      </Link>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Pagination dots */}
        <div className="flex justify-center mt-10 gap-1.5" role="tablist" aria-label="Carousel pagination">
          {homeServices.map((service, idx) => (
            <button
              key={idx}
              onClick={() => goTo(idx)}
              role="tab"
              aria-selected={idx === currentIndex}
              aria-label={`Go to ${service.title}`}
              className={`h-1.5 rounded-full transition-all duration-400 ${
                idx === currentIndex
                  ? "w-8 bg-[#0F8B8D]"
                  : "w-1.5 bg-slate-300 hover:bg-slate-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
