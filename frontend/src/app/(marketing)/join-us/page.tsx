"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { openPositions } from "@/data/content";
import {
  Briefcase,
  User,
  Mail,
  Phone,
  Edit3,
  Send,
  Sparkles,
  Lock,
  Rocket,
  Users,
  TrendingUp,
  Brain,
  Maximize2,
} from "lucide-react";

export default function JoinUsPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    position: "",
    reason: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Snapshot payload for background dispatch
    const payload = { ...formData };

    // 1. Instantly reset form fields and show optimistic success state (ZERO WAIT TIME)
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      position: "",
      reason: "",
    });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 6000);

    // 2. Fire background network calls asynchronously without blocking the UI
    (async () => {
      try {
        const apiPromise = fetch("/api/join-us", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const web3Promise = fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: "05df4fbf-0c67-4e63-8a30-22c608f65809",
            subject: `[Terminal Labs Job Application] ${payload.fullName || "Applicant"} - ${payload.position || "General"}`,
            from_name: "Terminal Labs Careers",
            "Full Name": payload.fullName,
            "Email Address": payload.email,
            "Phone Number": payload.phone,
            "Position Applied For": payload.position,
            "Why Join Us": payload.reason,
          }),
        });

        await Promise.allSettled([apiPromise, web3Promise]);
      } catch (err) {
        console.error("Background submission error:", err);
      }
    })();
  };

  return (
    <>
      <Navbar />
      <main className="bg-[#FAF8F5] pt-24 lg:pt-32 pb-20">
        
        {/* Careers Hero Section */}
        <section className="py-16 md:py-20 border-b border-slate-200/60 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Column: Heading & Culture Badges */}
              <div className="lg:col-span-7 max-w-2xl">
                <ScrollReveal>
                  <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200/60 mb-6 tracking-wide uppercase">
                    <Users className="w-3.5 h-3.5 text-teal-600" />
                    CAREERS AT TERMINAL LABS
                  </span>
                </ScrollReveal>

                <ScrollReveal delay={0.1}>
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 font-heading leading-[1.15] mb-2">
                    Build the future of{" "}
                    <span className="text-teal-600">AI &amp; Digital</span> software
                  </h1>
                  <div className="w-20 h-1 bg-teal-600 rounded-full mb-6" />
                </ScrollReveal>

                <ScrollReveal delay={0.2}>
                  <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-body mb-8 max-w-xl">
                    Join an ambitious team of engineers, designers, and strategists building high-impact products for global market leaders.
                  </p>
                </ScrollReveal>

                {/* 3 Culture Value Badges */}
                <ScrollReveal delay={0.3}>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                    <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/80 border border-slate-200/60 shadow-2xs">
                      <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
                        <Rocket className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900">High Impact</div>
                        <div className="text-[10px] text-slate-500 font-medium">Work on products used by millions.</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/80 border border-slate-200/60 shadow-2xs">
                      <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
                        <Users className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900">Great Culture</div>
                        <div className="text-[10px] text-slate-500 font-medium">Collaborative team &amp; open communication.</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/80 border border-slate-200/60 shadow-2xs">
                      <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
                        <TrendingUp className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900">Growth Focused</div>
                        <div className="text-[10px] text-slate-500 font-medium">Learn, grow and build your future.</div>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              </div>

              {/* Right Column: Glassmorphism 3D Graphic Cards */}
              <ScrollReveal delay={0.3} className="lg:col-span-5 hidden lg:block">
                <div className="relative w-full h-[360px] flex items-center justify-center">
                  {/* Outer Orbital Node Dotted Lines */}
                  <svg className="absolute inset-0 w-full h-full text-teal-600/30 stroke-current stroke-1 fill-none pointer-events-none" viewBox="0 0 400 360">
                    <path d="M 80 80 Q 200 120, 200 180 T 320 280" strokeDasharray="4 4" />
                    <path d="M 320 80 Q 200 100, 80 280" strokeDasharray="4 4" />
                  </svg>

                  {/* Central Main Team Icon Card */}
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="relative z-20 bg-white/90 backdrop-blur-md rounded-3xl p-8 shadow-2xl border border-slate-200/80 flex items-center justify-center w-36 h-36 text-teal-600"
                  >
                    <Users className="w-16 h-16 text-teal-600" />
                  </motion.div>

                  {/* Node Card 1: Top Left </> */}
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-6 left-8 bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-slate-200/80 text-teal-600 font-mono font-bold text-lg z-10"
                  >
                    &lt;/&gt;
                  </motion.div>

                  {/* Node Card 2: Top Right Brain */}
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                    className="absolute top-8 right-8 bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-slate-200/80 text-teal-600 z-10"
                  >
                    <Brain className="w-6 h-6 text-teal-600" />
                  </motion.div>

                  {/* Node Card 3: Bottom Left TrendingUp */}
                  <motion.div
                    animate={{ y: [0, 6, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                    className="absolute bottom-8 left-10 bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-slate-200/80 text-teal-600 z-10"
                  >
                    <TrendingUp className="w-6 h-6 text-teal-600" />
                  </motion.div>

                  {/* Node Card 4: Bottom Right Expand */}
                  <motion.div
                    animate={{ y: [0, 6, 0] }}
                    transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                    className="absolute bottom-6 right-10 bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-slate-200/80 text-teal-600 z-10"
                  >
                    <Maximize2 className="w-6 h-6 text-teal-600" />
                  </motion.div>
                </div>
              </ScrollReveal>

            </div>
          </div>
        </section>

        {/* Application Form Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div id="application-form" className="max-w-3xl mx-auto scroll-mt-28">
              <ScrollReveal>
                <div className="bg-white rounded-[2rem] p-6 sm:p-10 border border-slate-200/80 shadow-xl relative">
                  
                  {/* Form Header */}
                  <div className="flex items-center justify-between mb-8 border-b border-slate-100 pb-6">
                    <div>
                      <span className="text-teal-600 text-xs font-bold uppercase tracking-wider block mb-1">
                        APPLICATION FORM
                      </span>
                      <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900">
                        Apply for Position
                      </h3>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center border border-teal-100 shrink-0">
                      <Briefcase className="w-6 h-6 text-teal-600" />
                    </div>
                  </div>

                  {submitted ? (
                    <div className="bg-teal-50 border border-teal-200 rounded-2xl p-8 text-center my-8">
                      <Sparkles className="w-10 h-10 text-teal-600 mx-auto mb-3" />
                      <h4 className="font-heading font-bold text-xl text-slate-900 mb-2">
                        Application Received!
                      </h4>
                      <p className="text-sm text-slate-600">
                        Thank you for applying. Our talent acquisition team will review your application and reach out shortly.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      {/* Row 1: Full Name & Email Address */}
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-bold text-slate-800 mb-2 font-heading">
                            Full Name <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <User className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                            <input
                              type="text"
                              required
                              value={formData.fullName}
                              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                              placeholder="Alex Mercer"
                              className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-slate-200/90 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-500/10 transition-all text-xs font-body"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-800 mb-2 font-heading">
                            Email Address <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <Mail className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                            <input
                              type="email"
                              required
                              value={formData.email}
                              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                              placeholder="alex@example.com"
                              className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-slate-200/90 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-500/10 transition-all text-xs font-body"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Row 2: Phone Number & Position Applied For */}
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-bold text-slate-800 mb-2 font-heading">
                            Phone Number <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <Phone className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                            <input
                              type="tel"
                              required
                              value={formData.phone}
                              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                              placeholder="+91 98765 43210"
                              className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-slate-200/90 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-500/10 transition-all text-xs font-body"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-800 mb-2 font-heading">
                            Position Applied For <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <Briefcase className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <select
                              required
                              value={formData.position}
                              onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                              className="w-full pl-11 pr-8 py-3.5 rounded-xl border border-slate-200/90 bg-white text-slate-900 focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-500/10 transition-all text-xs font-body appearance-none"
                            >
                              <option value="">Select Position</option>
                              {openPositions.map((p) => (
                                <option key={p.id} value={p.title}>
                                  {p.title}
                                </option>
                              ))}
                              <option value="Other">Other Open Application</option>
                            </select>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-xs">
                              ▼
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Row 3: Why do you want to join Terminal Labs? (Optional) */}
                      <div>
                        <label className="block text-xs font-bold text-slate-800 mb-2 font-heading">
                          Why do you want to join Terminal Labs? (Optional)
                        </label>
                        <div className="relative">
                          <Edit3 className="w-4 h-4 text-slate-400 absolute left-4 top-4 pointer-events-none" />
                          <textarea
                            rows={4}
                            value={formData.reason}
                            onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                            placeholder="Tell us about your background, skills, or why you'd love to join our team..."
                            className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-slate-200/90 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-500/10 transition-all text-xs font-body resize-none"
                          />
                        </div>
                      </div>

                      {/* Submit Button */}
                      <button
                        type="submit"
                        className="w-full py-4 px-6 bg-gradient-to-r from-[#0F8B8D] via-[#12A0A0] to-[#2FA7A6] hover:from-[#0D6672] hover:to-[#0F8B8D] text-white font-heading font-extrabold text-sm sm:text-base rounded-xl sm:rounded-2xl transition-all duration-300 shadow-lg shadow-[#0F8B8D]/25 hover:shadow-xl hover:shadow-[#0F8B8D]/40 hover:-translate-y-0.5 hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-3 mt-6 cursor-pointer group"
                      >
                        <span>Submit Application</span>
                        <Send className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1.5 group-hover:-translate-y-0.5" />
                      </button>

                      {/* Security Footer Note */}
                      <div className="text-xs text-slate-500 text-center mt-4 flex items-center justify-center gap-1.5 font-medium">
                        <Lock className="w-3.5 h-3.5 text-slate-400" />
                        <span>Your data is strictly confidential and used solely for recruitment purposes.</span>
                      </div>
                    </form>
                  )}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
