"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function HeroWithScrollBg() {
  return (
    <section className="relative w-full min-h-[90vh] lg:min-h-screen flex flex-col justify-center overflow-hidden pt-28 pb-16">
      
      {/* Full Screen Background Image (Laptop is baked in on the right) */}
      <div className="absolute inset-0 w-full h-full z-0">
        <Image
          src="/hero-bg-final.png"
          alt="Hero Background"
          fill
          className="object-cover object-center"
          priority
          quality={100}
          unoptimized
        />
      </div>

      {/* Content overlay */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col justify-center">
        
        {/* Left Aligned Text Content */}
        <div className="max-w-[650px] flex flex-col items-start text-left">

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="text-[44px] md:text-[54px] lg:text-[64px] leading-[1.15] font-extrabold text-slate-900 font-heading tracking-tight"
          >
            Transform Your <br />
            Business with <br />
            <span className="text-[#117D8A]">AI & Modern</span> <br />
            <span className="text-[#117D8A]">Digital Solutions</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="mt-6 text-[19px] text-slate-600 font-medium max-w-[500px] leading-[1.6]"
          >
            Transform your business operations, optimize workflows, and digitize with AI & modern digital solutions.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#117D8A] text-white rounded-full font-semibold hover:bg-[#0d636e] transition-all duration-300 shadow-md"
            >
              Get Started
              <ArrowRight className="w-[18px] h-[18px]" />
            </Link>
            
            <Link
              href="/portfolio"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white/80 backdrop-blur-sm text-[#117D8A] border-2 border-[#117D8A] rounded-full font-semibold hover:bg-[#117D8A] hover:text-white transition-all duration-300 shadow-sm"
            >
              View Portfolio
              <ArrowRight className="w-[18px] h-[18px]" />
            </Link>
          </motion.div>
        </div>

      </div>

    </section>
  );
}
