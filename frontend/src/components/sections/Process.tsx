"use client";

import { motion } from "framer-motion";
import {
  Search,
  Lightbulb,
  PenTool,
  Code2,
  Rocket,
} from "lucide-react";
import { processSteps } from "@/data/content";
import SectionHeader from "@/components/ui/SectionHeader";
import ScrollReveal from "@/components/ui/ScrollReveal";

const stepIcons = [Search, Lightbulb, PenTool, Code2, Rocket];

export default function Process() {
  return (
    <section id="process" className="py-16 md:py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="How We Work"
          title="A proven process for exceptional results"
          description="Five battle-tested phases that turn ambitious ideas into production-ready digital products."
        />

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-[60px] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-border via-primary/40 to-border z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-5">
            {processSteps.map((step, i) => {
              const Icon = stepIcons[i];
              return (
                <ScrollReveal key={i} delay={i * 0.12}>
                  <motion.div
                    whileHover={{ y: -6, transition: { duration: 0.3 } }}
                    className="relative bg-white/95 backdrop-blur-xl rounded-2xl border border-border/80 p-6 text-center shadow-md transition-all duration-500 hover:shadow-xl hover:shadow-dark/[0.08] hover:border-primary/40 group"
                  >
                    {/* Step Number */}
                    <div className="relative z-10 w-14 h-14 rounded-2xl bg-primary/15 flex items-center justify-center mx-auto mb-5 group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="w-6 h-6 text-primary" />
                      <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center font-heading">
                        {step.number}
                      </span>
                    </div>

                    <h3 className="font-heading font-bold text-lg text-dark mb-3">
                      {step.title}
                    </h3>
                    <p className="text-dark/75 text-sm leading-relaxed font-medium">
                      {step.description}
                    </p>
                  </motion.div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
