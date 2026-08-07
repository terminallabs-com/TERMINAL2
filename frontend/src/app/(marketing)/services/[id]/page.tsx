import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Sparkles } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollBackgroundAnimation from "@/components/sections/ScrollBackgroundAnimation";
import { services } from "@/data/content";
import BackButton from "@/components/ui/BackButton";

export function generateStaticParams() {
  return services.map((service) => ({
    id: service.id,
  }));
}

export default async function ServiceDetail({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const service = services.find((s) => s.id === resolvedParams.id);

  if (!service) {
    notFound();
  }

  // Get 3 related services from same or different categories
  const relatedServices = services
    .filter((s) => s.id !== service.id)
    .slice(0, 3);

  return (
    <>
      <ScrollBackgroundAnimation />
      <Navbar />

      <main className="relative z-10 pt-24 lg:pt-32 pb-24 bg-transparent">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Back Navigation */}
          <div className="mb-8">
            <BackButton />
          </div>

          {/* Service Hero Card */}
          <div className="bg-white/95 backdrop-blur-xl rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xl mb-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-teal-500/5 blur-[90px] rounded-full pointer-events-none" />
            
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200/80 text-teal-700 text-xs font-bold uppercase tracking-wider mb-6">
                <Sparkles className="w-3.5 h-3.5 text-teal-600" />
                {service.category}
              </div>
              
              <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 font-heading leading-tight mb-4">
                {service.title}
              </h1>
              
              <p className="text-xl sm:text-2xl text-teal-600 font-semibold font-heading mb-6">
                {service.tagline}
              </p>
              
              <div className="prose prose-slate prose-lg max-w-none font-body leading-relaxed text-slate-700 mb-8">
                <p>{service.description}</p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-slate-100">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-teal-600 text-white rounded-full font-bold hover:bg-teal-700 transition-all duration-300 shadow-md shadow-teal-600/20 group"
                >
                  Get Started With {service.title}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>

          {/* Deliverables & Features Grid */}
          <div className="bg-white/95 backdrop-blur-xl rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xl mb-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 pb-4 border-b border-slate-100 gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading">
                  Included Features &amp; Deliverables
                </h2>
                <p className="text-slate-600 text-sm mt-1">
                  Everything you get when partnering with us for {service.title}.
                </p>
              </div>
              <span className="px-3.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold self-start sm:self-auto">
                {service.features.length} Core Modules
              </span>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {service.features.map((feat, index) => (
                <div key={index} className="flex items-start gap-4 p-5 rounded-2xl bg-slate-50/80 border border-slate-200/60 hover:border-teal-400 hover:bg-white transition-all duration-300 shadow-xs hover:shadow-md group">
                  <div className="w-9 h-9 rounded-xl bg-teal-100/70 text-teal-700 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base mb-1">{feat}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Customized strategy, rapid execution, and ongoing support for optimal business results.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Our 3-Step Execution Process */}
          <div className="bg-white/95 backdrop-blur-xl rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading mb-8 text-center sm:text-left">
              How We Deliver This Service
            </h2>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/60">
                <div className="w-10 h-10 rounded-full bg-teal-600 text-white font-extrabold text-sm flex items-center justify-center mb-4">
                  01
                </div>
                <h3 className="font-bold text-slate-900 text-lg mb-2">Discovery &amp; Strategy</h3>
                <p className="text-slate-600 text-xs leading-relaxed">
                  We analyze your goals, target audience, and existing setup to build a tailored implementation plan.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/60">
                <div className="w-10 h-10 rounded-full bg-teal-600 text-white font-extrabold text-sm flex items-center justify-center mb-4">
                  02
                </div>
                <h3 className="font-bold text-slate-900 text-lg mb-2">Agile Execution</h3>
                <p className="text-slate-600 text-xs leading-relaxed">
                  Our expert engineers and designers build, test, and iterate with transparent weekly updates.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/60">
                <div className="w-10 h-10 rounded-full bg-teal-600 text-white font-extrabold text-sm flex items-center justify-center mb-4">
                  03
                </div>
                <h3 className="font-bold text-slate-900 text-lg mb-2">Launch &amp; Scaling</h3>
                <p className="text-slate-600 text-xs leading-relaxed">
                  We deploy seamlessly to production and provide ongoing optimization to ensure peak performance.
                </p>
              </div>
            </div>
          </div>

          {/* Related Services */}
          <div className="mb-12">
            <h3 className="text-xl font-bold text-slate-900 font-heading mb-6">
              Explore Related Services
            </h3>
            <div className="grid sm:grid-cols-3 gap-5">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/services/${rel.id}`}
                  className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-teal-500/50 hover:shadow-md transition-all group block"
                >
                  <span className="text-[10px] font-bold text-teal-600 uppercase tracking-wider block mb-1">
                    {rel.category}
                  </span>
                  <h4 className="font-bold text-slate-900 text-sm group-hover:text-teal-600 transition-colors mb-2">
                    {rel.title}
                  </h4>
                  <p className="text-xs text-slate-500 line-clamp-2">
                    {rel.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* Main CTA */}
          <div className="bg-slate-900 rounded-3xl p-8 sm:p-12 shadow-2xl text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(13,148,136,0.35),transparent_50%)]" />
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading mb-4">
                Ready to get started with {service.title}?
              </h2>
              <p className="text-slate-300 mb-8 max-w-xl mx-auto font-body text-sm sm:text-base">
                Let&apos;s discuss your project requirement and create a customized roadmap for your business.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 px-8 py-4 bg-teal-500 text-white rounded-full font-bold text-base hover:bg-teal-400 transition-all duration-300 shadow-lg shadow-teal-500/25 group"
              >
                Schedule Free Consultation
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

        </div>
      </main>
      
      <Footer />
    </>
  );
}
