"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AISolutions from "@/components/sections/AISolutions";
import TechStack from "@/components/sections/TechStack";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function SolutionsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24 lg:pt-32">
        {/* Solutions Hero */}
        <section className="py-16 md:py-24 bg-section/60 border-b border-border/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
            <ScrollReveal>
              <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-primary/10 text-primary mb-6 tracking-wide">
                AI & Technology Architecture
              </span>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-dark font-heading leading-tight">
                Enterprise AI Solutions & Innovations
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="mt-6 text-lg text-paragraph leading-relaxed">
                Autonomous agents, custom RAG pipelines, multi-modal LLM integration, and real-time predictive analytics built for mission-critical operations.
              </p>
            </ScrollReveal>
          </div>
        </section>

        <AISolutions />
        <TechStack />
      </main>
      <Footer />
    </>
  );
}
