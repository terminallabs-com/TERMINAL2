"use client";

interface SectionHeaderProps {
  badge?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

import ScrollReveal from "./ScrollReveal";

export default function SectionHeader({
  badge,
  title,
  description,
  align = "center",
  className = "",
}: SectionHeaderProps) {
  return (
    <div
      className={`${align === "center" ? "text-center mx-auto" : "text-left"} max-w-3xl ${
        align === "center" ? "mx-auto" : ""
      } mb-16 md:mb-20 ${className}`}
    >
      {badge && (
        <ScrollReveal delay={0}>
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold bg-primary/15 text-primary border border-primary/20 mb-6 tracking-wide shadow-sm">
            {badge}
          </span>
        </ScrollReveal>
      )}
      <ScrollReveal delay={0.1}>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-dark leading-tight tracking-tight font-heading drop-shadow-sm">
          {title}
        </h2>
      </ScrollReveal>
      {description && (
        <ScrollReveal delay={0.2}>
          <p className="mt-5 text-lg text-dark/80 font-medium leading-relaxed max-w-2xl mx-auto">
            {description}
          </p>
        </ScrollReveal>
      )}
    </div>
  );
}
