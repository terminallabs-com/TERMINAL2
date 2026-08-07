"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { Shield, Lock, Eye, Database, Globe, Cookie, UserCheck, Server, Bell, Link2, Users, AlertTriangle, Baby, FileText, Phone } from "lucide-react";

export default function PrivacyPolicyPage() {
  const sections = [
    {
      icon: Database,
      id: "info-we-collect",
      title: "1. Information We Collect",
      subsections: [
        {
          subtitle: "1.1 Information You Provide",
          content: "When you interact with Terminal Labs, you may provide personal and business information when you:",
          list: [
            "Become a client",
            "Subscribe to newsletters or updates",
            "Provide project requirements",
            "Share business information for service delivery",
            "Communicate with our team",
          ],
          extraContent: "Information may include: Full name, Business name, Email address, Phone number, Company details, Billing information, Project requirements, Communication history, and any information you voluntarily provide.",
        },
        {
          subtitle: "1.2 Client Project Information",
          content: "When providing services, clients may share information required to complete projects, including:",
          list: [
            "Website content and brand assets",
            "Images, videos, and marketing materials",
            "Customer data provided for integrations",
            "Business documents and product information",
            "Social media and advertising account access details",
            "AI workflow requirements and knowledge bases for AI agents",
          ],
          extraContent: "We only use client-provided information for authorized business purposes and service delivery.",
        },
        {
          subtitle: "1.3 Automatically Collected Information",
          content: "When you visit our website, we may automatically collect technical information including IP address, browser type, device information, operating system, pages visited, time spent, referral sources, and cookies. This helps us improve website performance, security, and user experience.",
        },
      ],
    },
    {
      icon: Eye,
      id: "how-we-use",
      title: "2. How We Use Your Information",
      subsections: [
        {
          subtitle: "2.1 Providing Services",
          content: "We use information to develop websites and applications, build AI agents and automation systems, create voice assistants, edit and produce videos, generate AI-based creative content, manage social media campaigns, create advertisements, and deliver marketing services.",
        },
        {
          subtitle: "2.2 Communication",
          content: "We may use your information to respond to inquiries, provide support, send project updates, share service information, schedule meetings, and discuss proposals and contracts.",
        },
        {
          subtitle: "2.3 Improving Our Services",
          content: "We may analyze information to improve our website, enhance our technology solutions, improve customer experience, develop better workflows, and maintain security standards.",
        },
        {
          subtitle: "2.4 Business Operations",
          content: "We may use information for accounting and billing, contract management, fraud prevention, legal compliance, and internal record keeping.",
        },
      ],
    },
    {
      icon: Server,
      id: "ai-services",
      title: "3. AI Services and Data Processing",
      content: "Because Terminal Labs provides AI-related services, including AI agents, automation systems, voice agents, and AI-generated content, certain data processing activities may involve artificial intelligence technologies.",
      subsections: [
        {
          subtitle: "3.1 AI Agent Development",
          content: "When creating AI agents, we may process business knowledge documents, FAQs, customer support information, product information, and internal company resources. Such information is used only for building, configuring, testing, and maintaining authorized AI solutions.",
        },
        {
          subtitle: "3.2 AI Automation",
          content: "Our automation services may involve connecting different software platforms and business systems. Depending on the project, information may pass through automation platforms, cloud services, AI models, and software integrations. We take reasonable measures to ensure data is handled securely.",
        },
        {
          subtitle: "3.3 AI-Generated Content",
          content: "For AI video creation, creative generation, and marketing services, we may process brand guidelines, images, videos, scripts, voice recordings, and marketing materials. Clients are responsible for ensuring they have appropriate rights and permissions for content they provide.",
        },
      ],
    },
    {
      icon: Cookie,
      id: "cookies",
      title: "4. Cookies and Tracking Technologies",
      content: "Terminal Labs may use cookies and similar technologies to remember user preferences, analyze website traffic, improve website functionality, understand visitor behavior, and improve marketing performance. You may control cookies through your browser settings. Disabling cookies may affect certain website features.",
    },
    {
      icon: Users,
      id: "sharing",
      title: "5. Sharing of Information",
      content: "Terminal Labs does not sell, rent, or trade personal information.",
      subsections: [
        {
          subtitle: "5.1 Service Providers",
          content: "We may share information with trusted third-party providers who help us operate our business, such as hosting providers, cloud storage providers, payment processors, communication tools, analytics providers, AI technology providers, and software integration platforms. These providers are permitted to process information only for authorized purposes.",
        },
        {
          subtitle: "5.2 Client Authorization",
          content: "We may share information when you request us to do so, when it is necessary to deliver your project, or when you authorize third-party integrations.",
        },
        {
          subtitle: "5.3 Legal Requirements",
          content: "We may disclose information when required by law enforcement requests, court orders, legal obligations, or protection of rights, safety, or property.",
        },
      ],
    },
    {
      icon: Lock,
      id: "security",
      title: "6. Data Security",
      content: "Terminal Labs uses reasonable technical and organizational measures designed to protect personal information, including access controls, secure authentication practices, limited employee access, secure communication methods, and data protection procedures. However, no method of electronic storage or transmission is completely secure. We cannot guarantee absolute security of information.",
    },
    {
      icon: FileText,
      id: "retention",
      title: "7. Data Retention",
      content: "Terminal Labs retains personal information only for as long as necessary to provide services, maintain business records, meet legal obligations, resolve disputes, and enforce agreements. When information is no longer required, we may securely delete or anonymize it.",
    },
    {
      icon: UserCheck,
      id: "your-rights",
      title: "8. Your Privacy Rights",
      content: "Depending on your location and applicable laws, you may have rights including:",
      list: [
        "Requesting access to your personal information",
        "Requesting correction of inaccurate information",
        "Requesting deletion of personal information",
        "Requesting restriction of processing",
        "Objecting to certain processing activities",
        "Requesting data portability",
        "Withdrawing consent where applicable",
      ],
      extraContent: "To exercise these rights, contact Terminal Labs through our official communication channels.",
    },
    {
      icon: Globe,
      id: "international",
      title: "9. International Data Transfers",
      content: "If Terminal Labs works with clients or service providers located in different countries, your information may be processed or transferred internationally. We take reasonable steps to ensure appropriate protections are applied when transferring personal information across jurisdictions.",
    },
    {
      icon: Link2,
      id: "third-party",
      title: "10. Third-Party Links and Services",
      content: "Our website or services may contain links to third-party websites, platforms, or tools. Terminal Labs is not responsible for the privacy practices, security, or content of third-party services. We recommend reviewing the privacy policies of any external services you use.",
    },
    {
      icon: Bell,
      id: "social-media",
      title: "11. Social Media and Advertising Services",
      content: "When providing social media management and advertising services, Terminal Labs may access or process information from social media accounts, advertising dashboards, audience insights, and campaign analytics. Access is limited to providing agreed-upon services. Terminal Labs does not control the privacy practices of social media platforms.",
    },
    {
      icon: Baby,
      id: "children",
      title: "12. Children's Privacy",
      content: "Terminal Labs services are intended for businesses and individuals who are legally able to enter agreements. We do not knowingly collect personal information from children without appropriate parental or guardian consent.",
    },
    {
      icon: AlertTriangle,
      id: "client-responsibilities",
      title: "13. Client Responsibilities",
      content: "Clients using Terminal Labs services agree that they have the necessary rights to provide information and content, they will not provide unlawful or unauthorized data, they will comply with applicable privacy laws, and they will inform their users when required about data processing activities.",
    },
    {
      icon: FileText,
      id: "changes",
      title: "14. Changes to This Privacy Policy",
      content: "Terminal Labs may update this Privacy Policy from time to time to reflect changes in our services, legal requirements, technology updates, and business practices. The updated version will be posted through our official channels.",
    },
    {
      icon: Phone,
      id: "contact",
      title: "15. Contact Us",
      content: "If you have questions, concerns, or requests regarding this Privacy Policy, please contact Terminal Labs at helloterminallabs@gmail.com or through our official communication channels.",
    },
  ];

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">
        {/* Hero */}
        <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 bg-gradient-to-br from-slate-900 via-slate-800 to-[#0F8B8D]/30 overflow-hidden">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "40px 40px" }} />
          </div>

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <ScrollReveal>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-white/80 text-xs font-semibold uppercase tracking-wider mb-6">
                <Shield className="w-4 h-4 text-[#0F8B8D]" />
                Legal
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white font-heading leading-tight mb-6">
                Privacy Policy
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
                Terminal Labs is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information.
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
                      {/* Section Header */}
                      <div className="flex items-start gap-3 mb-4">
                        <div className="w-10 h-10 rounded-xl bg-[#0F8B8D]/10 flex items-center justify-center shrink-0 mt-0.5">
                          <SIcon className="w-5 h-5 text-[#0F8B8D]" />
                        </div>
                        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-slate-900 leading-tight">
                          {section.title}
                        </h2>
                      </div>

                      {/* Section Content */}
                      {section.content && (
                        <p className="text-slate-600 text-sm leading-relaxed ml-13 mb-4 pl-[52px]">
                          {section.content}
                        </p>
                      )}

                      {/* Section List */}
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
                        <p className="text-slate-600 text-sm leading-relaxed pl-[52px]">
                          {section.extraContent}
                        </p>
                      )}

                      {/* Subsections */}
                      {"subsections" in section && section.subsections && (
                        <div className="pl-[52px] space-y-6 mt-4">
                          {section.subsections.map((sub) => (
                            <div key={sub.subtitle}>
                              <h3 className="font-heading font-bold text-base text-slate-800 mb-2">
                                {sub.subtitle}
                              </h3>
                              <p className="text-slate-600 text-sm leading-relaxed">
                                {sub.content}
                              </p>
                              {"list" in sub && sub.list && (
                                <ul className="mt-2 space-y-1.5">
                                  {sub.list.map((item, i) => (
                                    <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                                      <span className="w-1.5 h-1.5 rounded-full bg-[#0F8B8D] shrink-0 mt-1.5" />
                                      {item}
                                    </li>
                                  ))}
                                </ul>
                              )}
                              {"extraContent" in sub && sub.extraContent && (
                                <p className="text-slate-500 text-sm leading-relaxed mt-2 italic">
                                  {sub.extraContent}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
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
                      This Privacy Policy is a general privacy framework designed for Terminal Labs and should be reviewed and adapted according to applicable laws, business operations, client requirements, and regulatory obligations.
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
