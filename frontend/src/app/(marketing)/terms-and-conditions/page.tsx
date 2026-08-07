"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { FileText, CheckCircle, Briefcase, CreditCard, RefreshCw, Cpu, Shield, Lock, Globe, AlertTriangle, Scale, Phone, Settings, Users, Layers } from "lucide-react";

export default function TermsAndConditionsPage() {
  const sections = [
    {
      icon: CheckCircle,
      id: "acceptance",
      title: "1. Acceptance of Terms",
      content: "By accessing or using Terminal Labs' services, website, or engaging with our team, you agree to be bound by these Terms and Conditions. If you do not agree with these terms, please do not use our services. These Terms and Conditions govern the relationship between Terminal Labs and clients, partners, and users who engage with our digital technology and creative services.",
    },
    {
      icon: Layers,
      id: "services",
      title: "2. Services Description",
      content: "Terminal Labs is a digital technology and creative agency that provides businesses with technology, automation, and creative solutions. Our services include:",
      list: [
        "Website design and development",
        "Web applications and custom software solutions",
        "AI agent development",
        "AI automation systems",
        "Voice AI agents and conversational solutions",
        "AI workflow implementation",
        "Video editing and post-production",
        "AI-generated video creation",
        "Social media management",
        "Digital advertising and campaign creation",
        "Creative content production",
        "Other technology and marketing-related services",
      ],
      extraContent: "Terminal Labs works with clients to understand their requirements, develop solutions, and deliver agreed project outcomes based on the scope defined in the project agreement.",
    },
    {
      icon: Users,
      id: "client-obligations",
      title: "3. Client Obligations",
      content: "As a client of Terminal Labs, you agree to:",
      list: [
        "Provide accurate and complete project requirements",
        "Provide necessary assets, information, access, and resources required for project completion",
        "Communicate project expectations clearly",
        "Provide timely feedback, approvals, and decisions",
        "Make payments according to the agreed payment schedule",
        "Ensure that provided content, materials, data, and assets do not violate third-party rights",
        "Maintain confidentiality regarding sensitive project information",
      ],
      extraContent: "Delays caused by missing information, approvals, or client-side requirements may affect project timelines.",
    },
    {
      icon: Briefcase,
      id: "delivery",
      title: "4. Service Delivery and Project Process",
      content: "Terminal Labs follows a structured project workflow that may include:",
      list: [
        "Initial consultation and requirement gathering",
        "Project planning and scope definition",
        "Development or creative production",
        "Review and feedback stages",
        "Testing and quality assurance",
        "Final delivery and deployment",
      ],
      extraContent: "Project timelines depend on project complexity, client responsiveness, required revisions, and external dependencies. Any additional work outside the agreed scope may require separate approval and additional charges.",
    },
    {
      icon: CreditCard,
      id: "payment",
      title: "5. Payment Terms",
      content: "All payments for Terminal Labs services are processed through agreed payment methods. Standard payment terms may include:",
      list: [
        "Advance payment before project commencement",
        "Milestone-based payments during project execution",
        "Final payment before final delivery, deployment, or transfer of ownership",
      ],
      extraContent: "Specific payment schedules will be agreed upon before starting each project. Failure to complete payments may result in suspension of services, delayed delivery, restriction of access to project materials, or cancellation of ongoing work.",
    },
    {
      icon: RefreshCw,
      id: "revisions",
      title: "6. Revisions and Approvals",
      content: "Clients may request revisions according to the revision limits defined in the project agreement. Additional revisions, major changes, or modifications outside the original scope may require additional charges. Client approval of designs, content, development stages, or final deliverables indicates acceptance of the completed work.",
    },
    {
      icon: Cpu,
      id: "ai-services",
      title: "7. Artificial Intelligence Services",
      content: "Terminal Labs provides AI-related services, including AI agents, automation systems, voice agents, and AI-generated content. Clients acknowledge that:",
      list: [
        "AI-generated outputs may require human review and approval",
        "AI systems may produce inaccurate or unexpected results",
        "Final responsibility for business decisions based on AI outputs remains with the client",
        "AI tools may involve third-party technologies and platforms",
      ],
      extraContent: "Terminal Labs will make reasonable efforts to create reliable AI solutions but does not guarantee that AI systems will always operate without errors.",
    },
    {
      icon: Shield,
      id: "ip-rights",
      title: "8. Intellectual Property Rights",
      content: "Ownership and usage rights for deliverables will depend on the terms agreed between Terminal Labs and the client. Upon full payment, clients may receive ownership rights to final deliverables as specified in the agreement. Client-provided materials remain the property of the client. Third-party tools, software, frameworks, libraries, and licensed assets remain subject to their respective ownership terms.",
      extraContent: "Terminal Labs retains ownership of internal processes, proprietary systems, development frameworks, templates, methods, and tools used to deliver services. Terminal Labs may showcase completed projects in portfolios, case studies, or marketing materials unless otherwise agreed in writing.",
    },
    {
      icon: Lock,
      id: "confidentiality",
      title: "9. Confidentiality",
      content: "Terminal Labs respects client confidentiality and agrees to protect confidential information shared during projects. Confidential information may include business strategies, customer information, product details, technical documents, internal processes, and marketing plans. Both parties agree not to disclose confidential information without proper authorization, except where required by law.",
    },
    {
      icon: Globe,
      id: "third-party",
      title: "10. Third-Party Services",
      content: "Terminal Labs may use third-party platforms, tools, and services to provide solutions, including hosting providers, AI platforms, automation platforms, cloud services, advertising platforms, and software integrations. Terminal Labs is not responsible for service interruptions, policy changes, pricing changes, or limitations caused by third-party providers.",
    },
    {
      icon: Scale,
      id: "liability",
      title: "11. Limitation of Liability",
      content: "Terminal Labs provides services with reasonable care and professional standards. However, Terminal Labs shall not be responsible for indirect damages, loss of profits, business interruptions, third-party service failures, data loss caused by external platforms, or client misuse of delivered solutions. Any liability shall be limited to the amount paid by the client for the specific service or project giving rise to the claim.",
    },
    {
      icon: AlertTriangle,
      id: "cancellation",
      title: "12. Cancellation and Refund Policy",
      content: "Project cancellations must be communicated in writing. Payments for completed work, resources allocated, or services already delivered may not be refundable. Refund eligibility will depend on project stage, work completed, expenses incurred, and specific agreement terms. Terminal Labs reserves the right to suspend or terminate services for non-payment, misuse, or violation of these Terms.",
    },
    {
      icon: Settings,
      id: "changes",
      title: "13. Changes to Terms",
      content: "Terminal Labs reserves the right to update or modify these Terms and Conditions at any time. Significant changes may be communicated through official communication channels. Continued use of Terminal Labs services after changes indicates acceptance of the updated terms.",
    },
    {
      icon: FileText,
      id: "governing-use",
      title: "14. Governing Use of Services",
      content: "Clients agree to use Terminal Labs services only for lawful purposes. Clients must not use delivered solutions, AI systems, automation tools, or creative content for activities that violate applicable laws, regulations, or third-party rights.",
    },
    {
      icon: Phone,
      id: "contact",
      title: "15. Contact",
      content: "For questions regarding these Terms and Conditions, please contact Terminal Labs at helloterminallabs@gmail.com or through our official communication channels.",
    },
  ];

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">
        {/* Hero */}
        <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 bg-gradient-to-br from-slate-900 via-slate-800 to-[#0F8B8D]/30 overflow-hidden">
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "40px 40px" }} />
          </div>

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <ScrollReveal>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-white/80 text-xs font-semibold uppercase tracking-wider mb-6">
                <FileText className="w-4 h-4 text-[#0F8B8D]" />
                Legal
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white font-heading leading-tight mb-6">
                Terms & Conditions
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
                Please read these terms carefully before engaging with Terminal Labs&apos; services. By using our services, you agree to be bound by these terms.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <p className="mt-4 text-sm text-slate-400">
                Last Updated: August 2026
              </p>
            </ScrollReveal>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Quick Nav */}
            <ScrollReveal>
              <div className="bg-slate-50 rounded-2xl border border-slate-200/80 p-6 mb-12">
                <h3 className="font-heading font-bold text-sm text-slate-900 mb-4 uppercase tracking-wider">Quick Navigation</h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {sections.map((s) => (
                    <a key={s.id} href={`#${s.id}`} className="flex items-center gap-2 text-xs text-slate-600 hover:text-[#0F8B8D] transition-colors py-1 font-medium">
                      <s.icon className="w-3.5 h-3.5 text-[#0F8B8D]/60 shrink-0" />
                      <span className="truncate">{s.title}</span>
                    </a>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Sections */}
            <div className="space-y-12">
              {sections.map((section, idx) => {
                const SIcon = section.icon;
                return (
                  <ScrollReveal key={section.id} delay={idx * 0.03}>
                    <div id={section.id} className="scroll-mt-28">
                      <div className="flex items-start gap-3 mb-4">
                        <div className="w-10 h-10 rounded-xl bg-[#0F8B8D]/10 flex items-center justify-center shrink-0 mt-0.5">
                          <SIcon className="w-5 h-5 text-[#0F8B8D]" />
                        </div>
                        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-slate-900 leading-tight">
                          {section.title}
                        </h2>
                      </div>

                      <p className="text-slate-600 text-sm leading-relaxed pl-[52px] mb-4">
                        {section.content}
                      </p>

                      {"list" in section && section.list && (
                        <ul className="pl-[52px] space-y-1.5 mb-4">
                          {section.list.map((item, i) => (
                            <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#0F8B8D] shrink-0 mt-1.5" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}

                      {"extraContent" in section && section.extraContent && (
                        <p className="text-slate-500 text-sm leading-relaxed pl-[52px] italic">
                          {section.extraContent}
                        </p>
                      )}
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>

            {/* Disclaimer */}
            <ScrollReveal>
              <div className="mt-16 p-6 bg-amber-50 border border-amber-200/60 rounded-2xl">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-heading font-bold text-amber-900 text-sm mb-1">Disclaimer</h4>
                    <p className="text-amber-800 text-xs leading-relaxed">
                      These Terms and Conditions provide a general framework for Terminal Labs services. Specific projects may include additional agreements, statements of work, payment terms, and service-specific conditions.
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
