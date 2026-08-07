"use client";

import { useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import ScrollBackgroundAnimation from "@/components/sections/ScrollBackgroundAnimation";
import HeroWithScrollBg from "@/components/sections/HeroWithScrollBg";
import TrustedBrands from "@/components/sections/TrustedBrands";
import HomeServices from "@/components/sections/HomeServices";
import AISolutions from "@/components/sections/AISolutions";
import Portfolio from "@/components/sections/Portfolio";

import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  useEffect(() => {
    const initLenis = async () => {
      try {
        const Lenis = (await import("lenis")).default;
        const lenis = new Lenis({
          duration: 1.2,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: "vertical",
          gestureOrientation: "vertical",
          smoothWheel: true,
        });

        function raf(time: number) {
          lenis.raf(time);
          requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        return () => {
          lenis.destroy();
        };
      } catch {
        // Fallback for smooth scroll initialization
      }
    };

    initLenis();
  }, []);

  return (
    <>
      {/* Animated Flowing Neural Wave Background Layer */}
      <ScrollBackgroundAnimation />

      <Navbar />
      
      <main className="relative z-10">
        <HeroWithScrollBg />
        <TrustedBrands />
        <HomeServices />
        <AISolutions />
        <Portfolio />

        <Testimonials />
        <Contact />
      </main>
      
      <Footer />
    </>
  );
}
