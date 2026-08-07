"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Logo from "@/components/ui/Logo";
import { siteConfig } from "@/data/content";

export default function Footer() {
  return (
    <footer className="relative z-10 bg-slate-900 text-white pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 pb-16 border-b border-slate-800">
          
          {/* Brand Column (2 cols) */}
          <div className="col-span-2 space-y-4">
            <Link href="/" aria-label="Home">
              <Logo 
                iconSize="w-8 h-8"
                terminalTextClass="text-xl font-black italic text-white tracking-wide"
                labsTextClass="text-[10px] font-semibold italic text-[#0F8B8D] tracking-[0.25em] uppercase"
                dashClass="h-[1px] w-4 bg-[#0F8B8D]"
              />
            </Link>
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm font-body">
              {siteConfig.tagline}
            </p>
            
            {/* Contact Quick Info */}
            <div className="pt-2 text-xs text-slate-400 space-y-1 font-body">
              <p><span className="text-slate-300 font-semibold">Email:</span> {siteConfig.email}</p>
            </div>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-slate-300 mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400 font-body">
              <li><Link href="/" className="hover:text-teal-400 transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-teal-400 transition-colors">About Us</Link></li>
              <li><Link href="/portfolio" className="hover:text-teal-400 transition-colors">Our Portfolio</Link></li>
              <li><Link href="/contact" className="hover:text-teal-400 transition-colors">Get in Touch</Link></li>
            </ul>
          </div>

          {/* Core Services Column */}
          <div>
            <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-slate-300 mb-4">
              Core Services
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400 font-body">
              <li><Link href="/services/ai-agents" className="hover:text-teal-400 transition-colors">AI Agents &amp; Chatbots</Link></li>
              <li><Link href="/services/web-development" className="hover:text-teal-400 transition-colors">Web Development</Link></li>
              <li><Link href="/services/mobile-app-development" className="hover:text-teal-400 transition-colors">Mobile App Development</Link></li>
              <li><Link href="/services/whatsapp-automation" className="hover:text-teal-400 transition-colors">WhatsApp Automation</Link></li>
              <li><Link href="/services/data-analytics-visualization" className="hover:text-teal-400 transition-colors">Data &amp; Analytics</Link></li>
              <li><Link href="/services" className="hover:text-teal-400 font-semibold text-teal-400 transition-colors">View All Services →</Link></li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 space-y-3">
            <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-slate-300">
              Newsletter
            </h4>
            <p className="text-slate-400 text-xs font-body">
              Stay updated with our latest digital solutions and insights.
            </p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Thank you for subscribing!'); }} className="space-y-2">
              <input
                type="email"
                required
                placeholder="Enter your email"
                className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-teal-500 font-body"
              />
              <button
                type="submit"
                className="w-full py-2 bg-teal-600 hover:bg-teal-500 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                Subscribe
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 font-body">
          <p>© 2026 Terminal Labs. All rights reserved.</p>
          <div className="flex items-center gap-6 mt-4 sm:mt-0">
            <Link href="/privacy-policy" className="hover:text-slate-400 transition-colors">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-slate-400 transition-colors">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
