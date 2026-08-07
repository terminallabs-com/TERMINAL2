"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, PanInfo } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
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
  MessageSquare,
  Target,
  FileText,
  Users,
  Database,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

interface ServiceItem {
  id: string;
  title: string;
  category: string;
  desc: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  href: string;
  image: string;
}

const homeServices: ServiceItem[] = [
  {
    id: "web-development",
    title: "Web Design & Development",
    category: "Development",
    desc: "Your website is often the first impression customers have of your business. We create modern, responsive, and high-performing websites.",
    icon: Code,
    href: "/services/web-development",
    image: "/assets/services/web_dev.png",
  },
  {
    id: "mobile-app-development",
    title: "Mobile App Development",
    category: "Development",
    desc: "We develop mobile applications that are intuitive, secure, and built for long-term growth across Android and iOS.",
    icon: Smartphone,
    href: "/services/mobile-app-development",
    image: "/assets/services/mobile_apps.png",
  },
  {
    id: "ai-agents",
    title: "AI Agents",
    category: "Artificial Intelligence",
    desc: "Empower your business with AI agents that automate conversations, simplify operations, and assist your team around the clock.",
    icon: Brain,
    href: "/services/ai-agents",
    image: "/assets/services/ai_agents.png",
  },
  {
    id: "whatsapp-automation",
    title: "WhatsApp Business Automation",
    category: "Automation",
    desc: "Our WhatsApp automation solutions help you respond instantly, automate support, nurture leads, and simplify communication.",
    icon: MessageSquare,
    href: "/services/whatsapp-automation",
    image: "/assets/services/automation.png",
  },
  {
    id: "social-media-management",
    title: "Social Media Management",
    category: "Marketing",
    desc: "A strong social media presence helps your business stay connected with customers and reach new audiences.",
    icon: Share2,
    href: "/services/social-media-management",
    image: "/assets/services/social_media.png",
  },
  {
    id: "video-editing-production",
    title: "Video Editing & Production",
    category: "Creative Content",
    desc: "We produce high-quality videos that tell your story, promote your brand, and increase engagement.",
    icon: Video,
    href: "/services/video-editing-production",
    image: "/assets/services/video_production.png",
  },
  {
    id: "data-analytics-visualization",
    title: "Data Analytics & Visualization",
    category: "Data & Insights",
    desc: "We organize, analyze, and visualize information through interactive dashboards and reports that help you understand performance.",
    icon: BarChart3,
    href: "/services/data-analytics-visualization",
    image: "/assets/services/data_analytics.png",
  },
  {
    id: "ads-content-creation",
    title: "Ads & Content Creation",
    category: "Marketing",
    desc: "We create persuasive campaigns designed to attract qualified leads and generate measurable business results.",
    icon: Target,
    href: "/services/ads-content-creation",
    image: "/assets/services/machine_learning.png",
  },
  {
    id: "automation-workflows",
    title: "Automation Workflows",
    category: "Automation",
    desc: "Reduce manual work and improve efficiency by connecting your business tools through intelligent automation workflows.",
    icon: Zap,
    href: "/services/automation-workflows",
    image: "/assets/services/automation.png",
  },
  {
    id: "seo-search-engine-optimization",
    title: "Search Engine Optimization (SEO)",
    category: "Marketing",
    desc: "Our SEO strategies improve search rankings and increase organic traffic so customers find your business before competitors.",
    icon: Search,
    href: "/services/seo-search-engine-optimization",
    image: "/assets/services/seo.png",
  },
  {
    id: "copywriting-ghostwriting",
    title: "Copywriting & Ghostwriting",
    category: "Creative Content",
    desc: "We create compelling content that reflects your brand voice while helping you connect with your audience and achieve goals.",
    icon: FileText,
    href: "/services/copywriting-ghostwriting",
    image: "/assets/services/web_dev.png",
  },
  {
    id: "discord-server-management",
    title: "Discord Server Management",
    category: "Community",
    desc: "We help businesses create, organize, and manage professional Discord communities that remain active and secure.",
    icon: Users,
    href: "/services/discord-server-management",
    image: "/assets/services/social_media.png",
  },
  {
    id: "data-cleaning",
    title: "Data Cleaning",
    category: "Data & Insights",
    desc: "We clean, organize, and standardize your datasets by removing duplicates, correcting inconsistencies, and preparing your information.",
    icon: Database,
    href: "/services/data-cleaning",
    image: "/assets/services/data_analytics.png",
  },
  {
    id: "devops-cloud-solutions",
    title: "DevOps & Cloud Solutions",
    category: "Infrastructure",
    desc: "We help you deploy, automate, and manage cloud environments that improve application performance and reliability.",
    icon: Cloud,
    href: "/services/devops-cloud-solutions",
    image: "/assets/services/cloud_solutions.png",
  },
  {
    id: "ui-ux-brand-identity-design",
    title: "UI/UX & Brand Identity Design",
    category: "Design",
    desc: "We craft intuitive user experiences and distinctive brand identities that build credibility and improve usability.",
    icon: Palette,
    href: "/services/ui-ux-brand-identity-design",
    image: "/assets/services/ui_ux.png",
  },
];

const TOTAL = homeServices.length;
const AUTO_SLIDE_MS = 2000;

export default function HomeServices() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Detect mobile
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile(); // Check immediately on mount
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Detect prefers-reduced-motion
  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    queueMicrotask(() => setPrefersReducedMotion(mql.matches));
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  const goTo = useCallback((index: number) => {
    setCurrentIndex(((index % TOTAL) + TOTAL) % TOTAL);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % TOTAL);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + TOTAL) % TOTAL);
  }, []);

  // Auto-slide timer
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

    // Cards far away or side cards on mobile — completely hidden
    if (absDiff > 1 || (isMobile && absDiff === 1)) {
      return {
        x: diff > 0 ? "150%" : "-150%",
        scale: 0.8,
        opacity: 0,
        zIndex: 0,
      };
    }

    // Active card
    if (absDiff === 0) {
      return {
        x: "0%",
        scale: 1,
        opacity: 1,
        zIndex: 10,
      };
    }

    // Adjacent cards on desktop
    return {
      x: diff > 0 ? "105%" : "-105%",
      scale: 0.92,
      opacity: 0.65,
      zIndex: 5,
    };
  };

  // Only animate GPU-friendly properties
  const springTransition = prefersReducedMotion
    ? { duration: 0 }
    : { type: "tween", ease: "easeInOut", duration: 0.6 };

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
                className="absolute w-[85%] sm:w-[75%] md:w-[60%] lg:w-[50%] max-w-[640px] h-[360px] sm:h-[380px] md:h-[420px] will-change-transform"
                style={{
                  transformOrigin: "center center",
                }}
                aria-hidden={!isActive}
                role="group"
                aria-roledescription="slide"
                aria-label={`Slide ${index + 1} of ${TOTAL}: ${service.title}`}
              >
                <div
                  className={`w-full h-full p-7 sm:p-8 md:p-10 flex flex-col justify-between overflow-hidden transition-all duration-500 relative group
                    ${
                      isActive
                        ? "pointer-events-auto shadow-2xl"
                        : "pointer-events-none"
                    }
                  `}
                  onClick={() => {
                    if (!isActive) goTo(index);
                  }}
                >
                  {/* Background Image Container */}
                  <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden rounded-3xl bg-[#050505]">
                    <Image
                      src={service.image}
                      alt={`${service.title} Background`}
                      fill
                      className={`object-cover transition-opacity duration-700 ${isActive ? 'opacity-[0.85]' : 'opacity-40'}`}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/20 z-10" />
                  </div>
                  
                  {/* Top row: Number + Icon */}
                  <div className="relative z-10 flex flex-col items-start gap-4">
                    <span className="text-[#C4A47C] font-playfair text-xl md:text-2xl font-medium tracking-wider">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div
                      className={`w-12 h-12 md:w-14 md:h-14 rounded-[14px] flex items-center justify-center border transition-all duration-500
                        ${isActive ? "border-[#C4A47C]/40 bg-black/40 backdrop-blur-md" : "border-white/10 bg-black/20"}
                      `}
                    >
                      <Icon
                        className={`w-5 h-5 md:w-6 md:h-6 transition-colors duration-300 ${isActive ? "text-[#C4A47C]" : "text-white/40"}`}
                        strokeWidth={1.5}
                      />
                    </div>
                  </div>

                  {/* Content (Bottom) */}
                  <div className="relative z-10 mt-auto flex flex-col items-start">
                    <h3 className={`font-playfair font-semibold leading-tight transition-colors duration-300
                      ${isActive ? "text-2xl sm:text-3xl md:text-[2.2rem] text-white mb-3" : "text-xl md:text-2xl text-white/70"}
                    `}>
                      {service.title}
                    </h3>
                    
                    {isActive && (
                      <div className="mt-1">
                        <p className="text-white/80 text-sm md:text-base font-body leading-relaxed max-w-sm mb-5">
                          {service.desc}
                        </p>
                        <Link
                          href={service.href}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C4A47C]/10 hover:bg-[#C4A47C]/20 border border-[#C4A47C]/30 text-sm font-bold text-white hover:text-[#C4A47C] transition-all duration-300 group/btn backdrop-blur-sm"
                          tabIndex={isActive ? 0 : -1}
                        >
                          Explore Solution
                          <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-200" />
                        </Link>
                      </div>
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
