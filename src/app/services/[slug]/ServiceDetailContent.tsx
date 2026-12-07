"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Link from "next/link";
import {
  ArrowRight, Check, ChevronRight, Plus, Minus,
  Share2, Search, FileText, Code2, Globe, Layout,
  Palette, Sparkles, Target, MousePointer, Image,
  TrendingUp, Users, BarChart3, Store, ShoppingBag,
} from "lucide-react";
import { services, type ServiceItem } from "@/lib/data";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CTASection } from "@/components/home/CTASection";

const iconMap: Record<string, React.ElementType> = {
  Share2, Search, FileText, Code2, Globe, Layout,
  Palette, Sparkles, Target, MousePointer, Image,
  TrendingUp, Users, BarChart3, Store, ShoppingBag,
};

const processSteps = [
  { title: "Discovery & Audit", desc: "We analyze your current baseline, competitors, and highest-leverage opportunities." },
  { title: "Strategy Development", desc: "We build a channel roadmap tailored to your unit economics, market, and timeline." },
  { title: "Implementation", desc: "Our specialists execute campaigns, technical fixes, or builds directly." },
  { title: "Monitor & Optimize", desc: "Continuous testing and weekly adjustments keep CPA down and ROI climbing." },
  { title: "Report & Scale", desc: "Clear weekly or monthly reporting shows exactly what works before scaling spend." },
];

export function ServiceDetailContent({ service }: { service: ServiceItem }) {
  const Icon = iconMap[service.icon] || TrendingUp;
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { ref } = useInView({ threshold: 0.1, triggerOnce: true });

  const relatedServices = services
    .filter((s) => s.category === service.category && s.id !== service.id)
    .slice(0, 3);

  const serviceFaqs = service.faqs;

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-[#111111] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0d1a0d] via-[#111111] to-[#1a1a2e]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary/10 rounded-full blur-[100px]" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-white/55">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/30" aria-hidden="true" />
            <Link href="/services" className="hover:text-white transition-colors">
              Services
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/30" aria-hidden="true" />
            <span className="text-white/85 truncate">{service.title}</span>
          </nav>

          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-semibold">
              {service.category}
            </span>
          </div>

          <div className="flex items-start gap-5">
            <div className="w-16 h-16 gradient-bg rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
              <Icon className="w-8 h-8 text-white" aria-hidden="true" />
            </div>
            <div>
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-3">
                {service.title}
              </h1>
              <p className="text-white/70 text-lg leading-relaxed max-w-2xl">
                {service.description}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 gradient-bg text-white font-semibold px-7 py-3.5 rounded-xl shadow-lg shadow-primary/30 hover:shadow-xl hover:-translate-y-0.5 transition-all text-sm"
            >
              Get Started
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-white/20 text-white font-semibold px-7 py-3.5 rounded-xl hover:bg-white/10 hover:-translate-y-0.5 transition-all text-sm"
            >
              Request a Free Audit
            </Link>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none">
          <svg viewBox="0 0 1440 60" fill="none" className="w-full" preserveAspectRatio="none">
            <path d="M0 60L1440 60L1440 20C1200 55 720 0 360 35C180 52 0 20 0 20V60Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Direct Answer Overview (GEO & Search Clarity) */}
      <section className="py-14 bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#222222] mb-4">
            How Think Hawks Approaches {service.title}
          </h2>
          <p className="text-[#444444] text-base sm:text-lg leading-relaxed mb-6">
            {service.overview}
          </p>
          <div className="rounded-xl bg-[#F8FAF8] border border-primary/15 p-5">
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1.5">
              Best Fit For
            </p>
            <p className="text-sm text-[#444444] leading-relaxed">{service.idealFor}</p>
          </div>
        </div>
      </section>

      {/* Deliverables & Benefits */}
      <section className="py-16 bg-[#F8FAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
                Scope &amp; Deliverables
              </span>
              <h2 className="font-heading text-3xl font-bold text-[#222222] mb-5">
                What Is Included in {service.title}
              </h2>
              <div className="space-y-4">
                {service.deliverables.map((item, i) => (
                  <div
                    key={i}
                    className="p-5 bg-white rounded-xl border border-gray-100 shadow-sm"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-7 h-7 gradient-bg rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-4 h-4 text-white" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-heading font-semibold text-[#222222] text-base">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#666666] mt-1 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {service.benefits.map((b, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-medium text-[#444444]"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>

            {/* Process */}
            <div>
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
                Our Process
              </span>
              <h2 className="font-heading text-3xl font-bold text-[#222222] mb-5">
                How We Deliver Results
              </h2>
              <div className="space-y-4">
                {processSteps.map((step, i) => (
                  <div key={i} className="flex gap-4 items-start bg-white p-4 rounded-xl border border-gray-100">
                    <div className="w-8 h-8 rounded-full bg-[#222222] text-white flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                      {i + 1}
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-[#222222] text-base">{step.title}</h3>
                      <p className="text-sm text-[#666666] mt-0.5">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service-specific FAQ — kept mounted in SSR HTML for crawlers */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="FAQ"
            title="Common Questions About "
            highlight={service.title}
          />
          <div ref={ref} className="mt-10 space-y-3">
            {serviceFaqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: i * 0.06 }}
                  className={`bg-[#F8FAF8] rounded-xl border overflow-hidden transition-all ${
                    isOpen ? "border-primary/30" : "border-gray-100"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="flex items-center justify-between w-full text-left p-5 cursor-pointer"
                  >
                    <h3 className="font-heading font-semibold text-[#222222] text-sm sm:text-base pr-4">
                      {faq.question}
                    </h3>
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-all ${
                        isOpen ? "gradient-bg text-white" : "bg-white text-[#666666]"
                      }`}
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </div>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 pb-5 pt-0">
                        <div className="h-px bg-gray-200 mb-4" />
                        <p className="text-[#666666] text-sm leading-relaxed">{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Related services */}
      {relatedServices.length > 0 && (
        <section className="py-16 bg-[#F8FAF8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader badge="Related Services" title="You Might Also Need" />
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-5">
              {relatedServices.map((s) => {
                const SIcon = iconMap[s.icon] || TrendingUp;
                return (
                  <Link key={s.id} href={`/services/${s.id}`}>
                    <div className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 h-full">
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                        <SIcon className="w-6 h-6 text-primary" aria-hidden="true" />
                      </div>
                      <h3 className="font-heading font-semibold text-[#222222] mb-2 group-hover:text-primary transition-colors">
                        {s.title}
                      </h3>
                      <p className="text-sm text-[#666666] line-clamp-2">{s.description}</p>
                      <div className="mt-4 flex items-center gap-1 text-primary text-xs font-semibold">
                        Learn More <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <CTASection />
    </>
  );
}
