"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/data/content";

import LogoIcon from "@/components/ui/LogoIcon";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/60 backdrop-blur-2xl border-b border-white/40 shadow-[0_4px_30px_rgba(0,0,0,0.03)] py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" prefetch={true} className="flex items-center gap-2 group">
              <div className="relative flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                <LogoIcon className="w-8 h-8 md:w-10 md:h-10" />
              </div>
              <div className="flex flex-col justify-center leading-none">
                <span className="font-heading font-black text-xl md:text-2xl text-dark tracking-[-0.03em]">
                  TERMINAL
                </span>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="h-[1px] w-4 bg-primary/60"></span>
                  <span className="font-heading font-semibold text-[10px] md:text-xs text-primary tracking-[0.25em] uppercase leading-none">
                    LABS
                  </span>
                  <span className="h-[1px] w-4 bg-primary/60"></span>
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden xl:flex items-center gap-6">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    prefetch={true}
                    className={`group relative flex items-center gap-1 px-1 py-2 text-[15px] transition-all duration-300 ${
                      isActive
                        ? "text-primary font-semibold"
                        : "text-slate-800 font-medium hover:text-primary"
                    }`}
                  >
                    {link.label}
                    {link.hasDropdown && (
                      <ChevronDown className={`w-4 h-4 transition-transform duration-200 group-hover:rotate-180 ${isActive ? 'text-primary' : 'text-slate-500'}`} />
                    )}
                    {isActive && (
                      <span className="absolute bottom-1 left-0 right-0 h-[2.5px] bg-primary rounded-t-sm" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* CTA Connect Button */}
            <div className="hidden md:flex items-center">
              <Link
                href="/contact"
                prefetch={true}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white text-[15px] font-semibold hover:bg-secondary hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
              >
                Start your project
                <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center text-primary">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="xl:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-0 z-40 bg-white/98 backdrop-blur-2xl pt-24 xl:hidden"
          >
            <div className="flex flex-col items-center gap-2 p-6">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  prefetch={true}
                  className="w-full text-center py-3 text-lg font-medium text-slate-800 hover:text-teal-600"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                prefetch={true}
                className="mt-4 inline-flex items-center gap-2 px-8 py-3 bg-teal-600 text-white rounded-full text-base font-semibold"
              >
                Start your project
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
