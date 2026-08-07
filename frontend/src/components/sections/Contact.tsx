"use client";

import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  User,
  Building2,
  LayoutGrid,
  Calendar,
  IndianRupee,
  DollarSign,
  Edit3,
  Lock,
  ArrowRight,
  Sparkles,
  Rocket,
  Code,
  Brain,
  MessageSquare,
  Smartphone,
  Palette,
  Share2,
  TrendingUp,
  Search,
  Video,
  Cloud,
  BarChart3,
  Cpu,
} from "lucide-react";
import { siteConfig } from "@/data/content";
import ScrollReveal from "@/components/ui/ScrollReveal";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { AnimatePresence, motion } from "framer-motion";

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    timeline: "",
    budget: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [country, setCountry] = useState<string>("IN");
  const [isTimelineFocused, setIsTimelineFocused] = useState(false);
  const [budgetError, setBudgetError] = useState("");

  const servicesList = [
    { num: "1", name: "AI Automation", icon: Cpu },
    { num: "2", name: "AI Chatbots", icon: Brain },
    { num: "3", name: "Custom Web Development", icon: Code },
    { num: "4", name: "SaaS Product Development", icon: Cloud },
    { num: "5", name: "Mobile App Development", icon: Smartphone },
    { num: "6", name: "UI/UX Design", icon: Palette },
    { num: "7", name: "Branding & Identity Design", icon: Edit3 },
    { num: "8", name: "WhatsApp CRM Automation", icon: MessageSquare },
    { num: "9", name: "Social Media Marketing", icon: Share2 },
    { num: "10", name: "Performance Marketing", icon: TrendingUp },
    { num: "11", name: "SEO Optimization", icon: Search },
    { num: "12", name: "Video Production & Editing", icon: Video },
    { num: "13", name: "Cloud Infrastructure & DevOps", icon: Cloud },
    { num: "14", name: "Data Analytics & BI", icon: BarChart3 },
    { num: "15", name: "Custom Software Development", icon: Code },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Budget Validation
    const minBudget = country === "IN" ? 2000 : 50;
    const numBudget = Number(formData.budget);
    if (isNaN(numBudget) || numBudget < minBudget) {
      setBudgetError(`Minimum project budget is ${country === "IN" ? "₹2,000" : "$50 USD"}`);
      return;
    }
    setBudgetError("");
    
    // Snapshot payload for background dispatch
    const payload = { ...formData };

    // 1. Instantly reset form fields and show optimistic success state (ZERO WAIT TIME)
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      company: "",
      service: "",
      timeline: "",
      budget: "",
      message: "",
    });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 6000);

    // 2. Fire background network calls asynchronously without blocking the UI
    (async () => {
      try {
        const apiPromise = fetch("/api/contact", {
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
            subject: `[Terminal Labs Lead] ${payload.fullName || "New Inquiry"} - ${payload.service || "General"}`,
            from_name: "Terminal Labs Website",
            "Full Name": payload.fullName,
            "Email Address": payload.email,
            "Phone Number": payload.phone,
            Company: payload.company,
            Service: payload.service,
            Timeline: payload.timeline,
            Budget: payload.budget,
            Message: payload.message,
          }),
        });

        await Promise.allSettled([apiPromise, web3Promise]);
      } catch (err) {
        console.error("Background submission error:", err);
      }
    })();
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-[#FAF8F5] border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Left Column (5 cols): Contact Info & 15 Services List */}
          <div className="lg:col-span-5 w-full max-w-full lg:max-w-xl order-2 lg:order-1">
            <ScrollReveal>
              <span className="inline-block px-3.5 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-teal-50 text-teal-700 border border-teal-200/60 mb-4">
                LET&apos;S CONNECT
              </span>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 font-heading leading-[1.15] mb-4">
                Let&apos;s build something great together
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.15}>
              <div className="w-12 h-1 bg-teal-600 rounded-full mb-6" />
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-body mb-8">
                Have a project in mind? Let&apos;s discuss how we can help you achieve your goals and grow your business.
              </p>
            </ScrollReveal>

            {/* 4 Info Cards */}
            <div className="space-y-3 mb-8">
              {[
                {
                  icon: Mail,
                  title: "EMAIL",
                  val: siteConfig.email,
                  href: `mailto:${siteConfig.email}`,
                },
                {
                  icon: MapPin,
                  title: "LOCATION",
                  val: siteConfig.location,
                  href: "#",
                },
                {
                  icon: Clock,
                  title: "WORKING HOURS",
                  val: siteConfig.workingHours,
                  href: "#",
                },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <ScrollReveal key={item.title} delay={i * 0.06}>
                    <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs hover:border-teal-500/30 transition-all">
                      <div className="w-11 h-11 rounded-full bg-teal-50 text-teal-600 border border-teal-100 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                          {item.title}
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-slate-900 font-heading mt-0.5 truncate">
                          {item.val}
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>

            {/* OUR 15+ SERVICES List Box */}
            <ScrollReveal delay={0.3}>
              <div className="bg-teal-50/50 border border-teal-100 rounded-2xl p-5">
                <div className="flex items-center gap-2 text-teal-800 font-bold text-xs tracking-wider uppercase mb-4">
                  <Rocket className="w-4 h-4 text-teal-600" />
                  <span>OUR 15+ SERVICES</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5">
                  {servicesList.map((svc) => {
                    const SvcIcon = svc.icon;
                    return (
                      <div
                        key={svc.num}
                        className="flex items-center gap-2 text-[11px] font-semibold text-slate-700 hover:text-teal-700 transition-colors"
                      >
                        <div className="w-5 h-5 rounded-md bg-white border border-teal-200/60 flex items-center justify-center text-teal-600 shrink-0">
                          <SvcIcon className="w-3 h-3" />
                        </div>
                        <span className="truncate">
                          {svc.num}. {svc.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column (7 cols): Send Us A Message Form Card (Shows First on Mobile) */}
          <ScrollReveal delay={0.2} className="lg:col-span-7 w-full order-1 lg:order-2">
            <div className="bg-white rounded-[2rem] p-6 sm:p-10 border border-slate-200/80 shadow-xl relative">
              {/* Header with Title & Paper Plane Icon */}
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900">
                  Send us a message
                </h3>
                <div className="w-10 h-10 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center border border-teal-100">
                  <Send className="w-5 h-5 text-teal-600" />
                </div>
              </div>

              {submitted ? (
                <div className="bg-teal-50 border border-teal-200 rounded-2xl p-8 text-center my-8">
                  <Sparkles className="w-10 h-10 text-teal-600 mx-auto mb-3" />
                  <h4 className="font-heading font-bold text-xl text-slate-900 mb-2">
                    Message Sent Successfully!
                  </h4>
                  <p className="text-sm text-slate-600">
                    Thank you for reaching out. Our engineering team will get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Row 1: Name & Email */}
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
                          placeholder="John Doe"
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
                          placeholder="john@company.com"
                          className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-slate-200/90 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-500/10 transition-all text-xs font-body"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Row 2: Phone & Company */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-slate-800 mb-2 font-heading">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <PhoneInput
                          international
                          defaultCountry="IN"
                          value={formData.phone}
                          onChange={(val) => setFormData({ ...formData, phone: val?.toString() || "" })}
                          onCountryChange={(c) => setCountry(c as string || "IN")}
                          className="w-full px-4 h-[46px] rounded-xl border border-slate-200/90 bg-white text-slate-900 focus-within:border-teal-600 focus-within:ring-2 focus-within:ring-teal-500/10 transition-all text-xs font-body flex items-center [&_.PhoneInputInput]:flex-1 [&_.PhoneInputInput]:border-none [&_.PhoneInputInput]:outline-none [&_.PhoneInputInput]:bg-transparent [&_.PhoneInputInput]:ml-2 [&_.PhoneInputCountrySelectArrow]:ml-1 [&_.PhoneInputCountryIcon]:w-6 [&_.PhoneInputCountryIcon]:h-4 [&_.PhoneInputCountryIcon]:shadow-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-800 mb-2 font-heading">
                        Company Name <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <Building2 className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          placeholder="Acme Technologies Pvt. Ltd."
                          className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-slate-200/90 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-500/10 transition-all text-xs font-body"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Row 3: Service Required */}
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-2 font-heading">
                      Service Required <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <LayoutGrid className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <select
                        required
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full pl-11 pr-8 py-3.5 rounded-xl border border-slate-200/90 bg-white text-slate-900 focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-500/10 transition-all text-xs font-body appearance-none"
                      >
                        <option value="">Select a Service</option>
                        {servicesList.map((svc) => (
                          <option key={svc.num} value={svc.name}>{svc.name}</option>
                        ))}
                        <option value="Other">Other (Please specify in your message)</option>
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-xs">
                        ▼
                      </div>
                    </div>
                  </div>

                  {/* Row 4: Timeline & Budget */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-slate-800 mb-2 font-heading">
                        Estimated Timeline <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <Calendar className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <select
                          required
                          value={formData.timeline}
                          onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                          onFocus={() => setIsTimelineFocused(true)}
                          onBlur={() => setIsTimelineFocused(false)}
                          className="w-full pl-11 pr-8 py-3.5 rounded-xl border border-slate-200/90 bg-white text-slate-900 focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-500/10 transition-all text-xs font-body appearance-none"
                        >
                          <option value="">Select Timeline</option>
                          <option value="ASAP">ASAP</option>
                          <option value="1to2Weeks">1–2 Weeks</option>
                          <option value="2to4Weeks">2–4 Weeks</option>
                          <option value="1to2Months">1–2 Months</option>
                          <option value="2to3Months">2–3 Months</option>
                          <option value="3PlusMonths">3+ Months</option>
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-xs">
                          ▼
                        </div>
                      </div>
                      <AnimatePresence>
                        {isTimelineFocused && (
                          <motion.div
                            initial={{ opacity: 0, y: -10, height: 0 }}
                            animate={{ opacity: 1, y: 0, height: "auto" }}
                            exit={{ opacity: 0, y: -10, height: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-2 p-3 bg-teal-50/50 border border-teal-100/50 rounded-lg flex gap-2 items-start">
                              <Sparkles className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                              <p className="text-[11px] text-teal-800 leading-relaxed font-medium">
                                Great products take time. Choose a realistic timeline to help us plan and deliver the highest quality solution.
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-800 mb-2 font-heading">
                        Estimated Budget ({country === "IN" ? "INR" : "USD"}) <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        {country === "IN" ? (
                          <IndianRupee className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                        ) : (
                          <DollarSign className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                        )}
                        <input
                          type="number"
                          required
                          min={country === "IN" ? 2000 : 50}
                          value={formData.budget}
                          onChange={(e) => {
                            setFormData({ ...formData, budget: e.target.value });
                            setBudgetError("");
                          }}
                          onBlur={(e) => {
                            const minBudget = country === "IN" ? 2000 : 50;
                            const val = Number(e.target.value);
                            if (e.target.value && val < minBudget) {
                              setFormData({ ...formData, budget: minBudget.toString() });
                              setBudgetError(`Adjusted to minimum budget: ${country === "IN" ? "₹2,000" : "$50 USD"}`);
                            }
                          }}
                          placeholder={country === "IN" ? "2000" : "50"}
                          className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-slate-200/90 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-500/10 transition-all text-xs font-body"
                        />
                      </div>
                      {budgetError ? (
                        <p className="text-[11px] text-red-500 mt-1.5 font-medium">{budgetError}</p>
                      ) : (
                        <p className="text-[10px] text-slate-500 mt-1.5">
                          {country === "IN" ? "Minimum project budget: ₹2,000" : "Minimum project budget: $50 USD"}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row 5: Your Message */}
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-2 font-heading">
                      Your Message (Optional)
                    </label>
                    <div className="relative">
                      <Edit3 className="w-4 h-4 text-slate-400 absolute left-4 top-4 pointer-events-none" />
                      <textarea
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us about your project, goals, features, timeline, target audience, or any references..."
                        className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-slate-200/90 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-500/10 transition-all text-xs font-body resize-none"
                      />
                    </div>
                  </div>

                  {/* Submit Button with Smooth Responsive Hover Effects */}
                  <button
                    type="submit"
                    className="w-full py-4 px-6 bg-gradient-to-r from-[#0F8B8D] via-[#12A0A0] to-[#2FA7A6] hover:from-[#0D6672] hover:to-[#0F8B8D] text-white font-heading font-extrabold text-sm sm:text-base rounded-xl sm:rounded-2xl transition-all duration-300 shadow-lg shadow-[#0F8B8D]/25 hover:shadow-xl hover:shadow-[#0F8B8D]/40 hover:-translate-y-0.5 hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-3 mt-6 cursor-pointer group"
                  >
                    <span>Start Your Project</span>
                    <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </button>

                  {/* Security Note */}
                  <div className="text-xs text-slate-500 text-center mt-4 flex items-center justify-center gap-1.5 font-medium">
                    <Lock className="w-3.5 h-3.5 text-slate-400" />
                    <span>Your information is secure and confidential.</span>
                  </div>
                </form>
              )}
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}
