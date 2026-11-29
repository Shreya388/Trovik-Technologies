"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  Award,
  TrendingUp,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

type Category = "All" | "Web & App" | "E-commerce" | "Growth & SEO";

interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  industry: string;
  category: Exclude<Category, "All">;
  summary: string;
  challenge: string;
  outcome: string;
  primaryMetric: string;
  primaryLabel: string;
  secondaryMetric: string;
  secondaryLabel: string;
  tags: string[];
  accentGradient: string;
  previewBadge: string;
  previewHeadline: string;
  previewSub: string;
  previewStat: string;
}

const caseStudies: CaseStudy[] = [
  {
    slug: "finflow-pay-web-platform",
    title: "Multi-Currency B2B Checkout & Web Platform",
    client: "FinFlow.io",
    industry: "FinTech & Payments",
    category: "Web & App",
    summary:
      "Re-architected a high-throughput web portal and onboarding flow with sub-second page transitions and interactive pricing calculators.",
    challenge:
      "Legacy pages took over 4 seconds to load and caused 68% drop-off mid-onboarding.",
    outcome:
      "Streamlined sign-up into a 3-step guided flow and migrated core marketing and dashboard routes to Next.js.",
    primaryMetric: "+64%",
    primaryLabel: "Demo & Sign-up Rate",
    secondaryMetric: "0.7s",
    secondaryLabel: "Avg. Load Time",
    tags: ["Next.js", "UI/UX Redesign", "Design System"],
    accentGradient: "from-blue-600 via-indigo-600 to-cyan-500",
    previewBadge: "LIVE SETTLEMENT ENGINE",
    previewHeadline: "Instant Global Payouts",
    previewSub: "Automated reconciliation across 40+ currencies",
    previewStat: "99.99% uptime",
  },
  {
    slug: "aurorabasket-d2c-storefront",
    title: "High-Conversion D2C Storefront & Mobile App",
    client: "AuroraBasket",
    industry: "D2C & E-commerce",
    category: "E-commerce",
    summary:
      "Built a custom headless storefront and companion mobile shopping app with 1-tap UPI checkout, smart bundles, and live order tracking.",
    challenge:
      "Cart abandonment spiked during peak flash sales due to slow checkout steps and clunky mobile views.",
    outcome:
      "Introduced one-click express checkout, dynamic cart upsells, and push-driven repeat order reminders.",
    primaryMetric: "2.8x",
    primaryLabel: "Checkout Conversion",
    secondaryMetric: "-41%",
    secondaryLabel: "Cart Abandonment",
    tags: ["E-commerce", "Mobile App", "CRO"],
    accentGradient: "from-indigo-600 via-violet-600 to-blue-600",
    previewBadge: "EXPRESS CART ACTIVE",
    previewHeadline: "1-Tap Checkout & Bundles",
    previewSub: "Smart replenishment + instant UPI flow",
    previewStat: "+48% AOV lift",
  },
  {
    slug: "cloudscale-organic-engine",
    title: "Technical SEO & Paid Acquisition Overhaul",
    client: "CloudScale",
    industry: "B2B SaaS & Cloud",
    category: "Growth & SEO",
    summary:
      "Combined programmatic comparison pages, technical site speed fixes, and high-intent search campaigns to scale qualified pipeline.",
    challenge:
      "Heavy reliance on expensive cold ads with stagnant non-branded organic search visibility.",
    outcome:
      "Fixed crawl bottlenecks, launched 60+ high-intent solution hubs, and restructured paid search landing pages.",
    primaryMetric: "3.4x",
    primaryLabel: "Organic Pipeline",
    secondaryMetric: "4.2x",
    secondaryLabel: "Blended ROAS",
    tags: ["SEO Optimization", "Digital Marketing", "Landing Pages"],
    accentGradient: "from-cyan-600 via-blue-600 to-indigo-600",
    previewBadge: "Q3 GROWTH REPORT",
    previewHeadline: "148 Top-3 Search Keywords",
    previewSub: "Compounding inbound demos with lower CAC",
    previewStat: "-36% CPA",
  },
];

const categories: Category[] = ["All", "Web & App", "E-commerce", "Growth & SEO"];

export default function FeaturedCaseStudies() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");

  const filteredStudies =
    selectedCategory === "All"
      ? caseStudies
      : caseStudies.filter((study) => study.category === selectedCategory);

  return (
    <section
      id="work"
      className="relative overflow-hidden bg-[#F8FAFC] py-20 lg:py-28"
    >
      {/* Subtle Background Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-24 h-[440px] w-[440px] rounded-full bg-indigo-100/60 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        {/* ================= HEADER & FILTER BAR ================= */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-700 shadow-2xs">
              <Award size={14} />
              Proof Over Promises
            </div>
            <h2 className="text-3xl font-black tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.1]">
              Selected work that moved{" "}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 bg-clip-text text-transparent">
                real business metrics.
              </span>
            </h2>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                    active
                      ? "bg-slate-950 text-white shadow-md shadow-slate-950/15"
                      : "border border-slate-200/90 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-950"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* ================= CASE STUDY CARDS ================= */}
        <div className="mt-12 space-y-8">
          {filteredStudies.map((study, index) => {
            const isReversed = index % 2 === 1;
            return (
              <article
                key={study.slug}
                className="group overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-300 hover:border-blue-300 hover:shadow-xl hover:shadow-slate-900/[0.05] lg:p-8"
              >
                <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
                  {/* VISUAL SHOWCASE PANEL */}
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-6 text-white shadow-inner">
                      {/* Ambient Glow Inside Preview */}
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-gradient-to-br ${study.accentGradient} opacity-25 blur-2xl transition duration-500 group-hover:opacity-40`}
                      />

                      {/* Mock Window Header */}
                      <div className="relative flex items-center justify-between border-b border-white/10 pb-4">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                          <span className="ml-2 text-[11px] font-medium text-slate-400">
                            {study.client.toLowerCase().replaceAll(" ", "")}.trovik-case.in
                          </span>
                        </div>
                        <span className="rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-cyan-300">
                          {study.previewBadge}
                        </span>
                      </div>

                      {/* Mock Interface Content */}
                      <div className="relative mt-6 rounded-xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="text-xs font-semibold text-blue-400">
                              {study.industry}
                            </p>
                            <h4 className="mt-1 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                              {study.previewHeadline}
                            </h4>
                            <p className="mt-1.5 text-xs text-slate-300 sm:text-sm">
                              {study.previewSub}
                            </p>
                          </div>
                          <span className="shrink-0 rounded-lg bg-blue-600/20 px-2.5 py-1 text-xs font-bold text-blue-300 ring-1 ring-blue-400/30">
                            {study.previewStat}
                          </span>
                        </div>

                        {/* Simulated Progress / Performance Bars */}
                        <div className="mt-5 space-y-2.5 border-t border-white/10 pt-4">
                          <div className="flex items-center justify-between text-[11px] text-slate-400">
                            <span>Conversion &amp; Speed Benchmark</span>
                            <span className="font-semibold text-emerald-400">
                              Verified Post-Launch
                            </span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                            <div
                              className={`h-full w-4/5 rounded-full bg-gradient-to-r ${study.accentGradient}`}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Bottom Deliverable Pills */}
                      <div className="relative mt-4 flex flex-wrap gap-2">
                        {study.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[11px] font-semibold text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* STORY & QUANTIFIED METRICS */}
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold">
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-700">
                        {study.client}
                      </span>
                      <span className="text-slate-400">•</span>
                      <span className="text-slate-500">{study.industry}</span>
                    </div>

                    <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-950 transition group-hover:text-blue-600 sm:text-3xl">
                      {study.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {study.summary}
                    </p>

                    {/* Challenge -> Solution Compact Breakdown */}
                    <div className="mt-5 space-y-2.5 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4 text-xs sm:text-sm">
                      <div className="flex items-start gap-2.5 text-slate-600">
                        <span className="mt-0.5 font-bold text-slate-900">
                          Bottleneck:
                        </span>
                        <span>{study.challenge}</span>
                      </div>
                      <div className="flex items-start gap-2.5 text-slate-700">
                        <CheckCircle2
                          size={16}
                          className="mt-0.5 shrink-0 text-blue-600"
                        />
                        <span>
                          <strong className="font-bold text-slate-950">
                            What we shipped:
                          </strong>{" "}
                          {study.outcome}
                        </span>
                      </div>
                    </div>

                    {/* Impact Metrics Row */}
                    <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-200/80 pt-5">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <TrendingUp size={16} className="text-blue-600" />
                          <p className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
                            {study.primaryMetric}
                          </p>
                        </div>
                        <p className="mt-0.5 text-xs font-semibold text-slate-500">
                          {study.primaryLabel}
                        </p>
                      </div>

                      <div>
                        <div className="flex items-center gap-1.5">
                          <Sparkles size={15} className="text-indigo-600" />
                          <p className="text-2xl font-black tracking-tight text-indigo-600 sm:text-3xl">
                            {study.secondaryMetric}
                          </p>
                        </div>
                        <p className="mt-0.5 text-xs font-semibold text-slate-500">
                          {study.secondaryLabel}
                        </p>
                      </div>
                    </div>

                    {/* Case Study Link */}
                    <div className="mt-6">
                      <Link
                        href={`/portfolio/${study.slug}`}
                        className="group/link inline-flex items-center gap-2 text-sm font-bold text-slate-950 transition hover:text-blue-600"
                      >
                        Read Full Case Study
                        <ArrowUpRight
                          size={17}
                          className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* ================= VIEW ALL PORTFOLIO CTA ================= */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white px-6 py-5 shadow-2xs sm:flex-row">
          <p className="text-sm font-medium text-slate-600">
            Want to see architecture notes, design systems, and more client wins?
          </p>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-blue-600"
          >
            View All Case Studies
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}