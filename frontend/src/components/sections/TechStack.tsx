"use client";

import { motion } from "framer-motion";
import { techStack } from "@/data/content";
import SectionHeader from "@/components/ui/SectionHeader";
import ScrollReveal from "@/components/ui/ScrollReveal";

const categoryLabels: Record<string, string> = {
  frontend: "Frontend",
  backend: "Backend",
  aiMl: "AI & Machine Learning",
  cloud: "Cloud & DevOps",
};

export default function TechStack() {
  return (
    <section className="py-16 md:py-24 bg-section/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Technology"
          title="The tools behind the magic"
          description="We choose the right technology for each project. Here's what we work with every day."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {Object.entries(techStack).map(([category, items], catIdx) => (
            <ScrollReveal key={category} delay={catIdx * 0.1}>
              <div className="bg-white rounded-2xl border border-border/60 p-6">
                <h3 className="font-heading font-semibold text-sm text-primary mb-5 tracking-wide uppercase">
                  {categoryLabels[category]}
                </h3>
                <div className="space-y-3">
                  {items.map((tech, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ x: 4, transition: { duration: 0.2 } }}
                      className="flex items-center gap-3 py-2 px-3 rounded-xl hover:bg-section/80 transition-colors duration-300 cursor-default group"
                    >
                      <span className="text-lg w-7 text-center">{tech.icon}</span>
                      <span className="text-sm font-medium text-dark group-hover:text-primary transition-colors duration-300">
                        {tech.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
