"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Cloud,
  ShoppingBag,
  Landmark,
  HeartPulse,
  Building2,
  GraduationCap,
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  Globe2,
  Sparkles,
} from "lucide-react";

interface IndustryItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  painPoints: string[];
  solutions: string[];
  benchmarkStat: string;
  benchmarkLabel: string;
  icon: typeof Cloud;
}

const industries: IndustryItem[] = [
  {
    id: "saas-tech",
    name: "SaaS & B2B Tech",
    tagline: "Turn complex products into self-serve growth engines.",
    description:
      "We help software startups and B2B platforms clarify their positioning, speed up marketing sites, and build frictionless onboarding funnels that convert free trials into paid seats.",
    painPoints: [
      "Visitors bounce because product value feels too technical",
      "Slow legacy marketing pages hurting demo conversion rates",
    ],
    solutions: [
      "High-Converting Product Websites",
      "Interactive Demos & UI/UX Systems",
      "Programmatic & Comparison SEO",
    ],
    benchmarkStat: "+58%",
    benchmarkLabel: "Demo & trial sign-up lift",
    icon: Cloud,
  },
  {
    id: "ecommerce-d2c",
    name: "E-commerce & D2C",
    tagline: "High-speed storefronts engineered to maximize AOV & repeat orders.",
    description:
      "From headless storefronts to mobile shopping apps, we remove checkout friction, integrate instant UPI and global gateways, and run performance campaigns that scale profitably.",
    painPoints: [
      "High mobile cart abandonment during peak traffic drops",
      "Rising customer acquisition costs without repeat retention",
    ],
    solutions: [
      "Custom & Headless Storefronts",
      "1-Tap Checkout & Cart Upsells",
      "Paid Social & Retention Funnels",
    ],
    benchmarkStat: "2.8x",
    benchmarkLabel: "Average checkout conversion",
    icon: ShoppingBag,
  },
  {
    id: "fintech",
    name: "FinTech & Financial Services",
    tagline: "Bank-grade trust paired with effortless digital UX.",
    description:
      "Financial products win on clarity and credibility. We design compliant, lightning-fast portals, mobile apps, and calculators that simplify complex workflows for retail and B2B users.",
    painPoints: [
      "Clunky KYC and multi-step onboarding causing user drop-off",
      "Lack of visual authority compared to established incumbents",
    ],
    solutions: [
      "Secure Web & Mobile Portals",
      "Streamlined Onboarding UX",
      "Brand Identity & Trust Systems",
    ],
    benchmarkStat: "99.99%",
    benchmarkLabel: "Uptime & Core Web Vitals 99+",
    icon: Landmark,
  },
  {
    id: "healthcare",
    name: "Healthcare & Wellness",
    tagline: "Accessible, patient-first booking and telehealth experiences.",
    description:
      "We build intuitive appointment portals, clinic networks, and wellness apps designed for speed, mobile accessibility, and strong local search visibility.",
    painPoints: [
      "Outdated booking flows frustrating mobile patients",
      "Low local search rankings across multi-location clinics",
    ],
    solutions: [
      "Patient Booking & Telehealth UX",
      "Local SEO & Reputation Growth",
      "HIPAA/Data-Conscious Architecture",
    ],
    benchmarkStat: "3.1x",
    benchmarkLabel: "Online appointment bookings",
    icon: HeartPulse,
  },
  {
    id: "real-estate",
    name: "Real Estate & PropTech",
    tagline: "Showcase properties with interactive discovery and qualified lead capture.",
    description:
      "We replace static brochure sites with interactive floor-plan explorers, virtual tour hubs, and high-intent search funnels that deliver serious buyers straight to your sales team.",
    painPoints: [
      "Slow image-heavy property listings failing on mobile networks",
      "Low-intent ad leads clogging up sales pipelines",
    ],
    solutions: [
      "Interactive Property Portals",
      "High-Intent Search & Meta Campaigns",
      "CRM-Integrated Lead Funnels",
    ],
    benchmarkStat: "-39%",
    benchmarkLabel: "Cost per qualified site visit",
    icon: Building2,
  },
  {
    id: "edtech",
    name: "EdTech & Coaching",
    tagline: "Scalable learning platforms and high-enrollment course funnels.",
    description:
      "Whether launching a cohort-based academy or a full LMS mobile app, we craft engaging student experiences and enrollment pages built to convert learners at scale.",
    painPoints: [
      "Poor video/mobile experience causing low course completion",
      "Generic landing pages failing to communicate student outcomes",
    ],
    solutions: [
      "Web & Mobile Learning Apps",
      "High-Converting Enrollment Pages",
      "Social & Organic Content Engines",
    ],
    benchmarkStat: "+72%",
    benchmarkLabel: "Course enrollment conversion",
    icon: GraduationCap,
  },
];

export default function IndustriesWeServe() {
  const [selectedId, setSelectedId] = useState<string>(industries[0].id);

  const activeIndustry =
    industries.find((item) => item.id === selectedId) ?? industries[0];
  const ActiveIcon = activeIndustry.icon;

  return (
    <section
      id="industries"
      className="relative overflow-hidden bg-white py-20 lg:py-28"
    >
      {/* Top Rule & Soft Ambient Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-36 top-28 h-[420px] w-[420px] rounded-full bg-indigo-100/50 blur-[115px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        {/* ================= SECTION HEADER ================= */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50/80 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
              <Globe2 size={14} />
              Industries We Serve
            </div>
            <h2 className="text-3xl font-black tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.1]">
              Domain-aware strategies tailored to{" "}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 bg-clip-text text-transparent">
                your market.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
            Every sector has unique buyer psychology and technical demands. Pick
            your industry to see how we solve its biggest bottlenecks.
          </p>
        </div>

        {/* ================= INTERACTIVE VERTICAL SELECTOR + DETAIL CARD ================= */}
        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
          {/* LEFT: 6 INDUSTRY TABS */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {industries.map((industry) => {
              const Icon = industry.icon;
              const isSelected = industry.id === selectedId;

              return (
                <button
                  key={industry.id}
                  type="button"
                  onClick={() => setSelectedId(industry.id)}
                  className={`group flex items-center justify-between rounded-2xl border px-5 py-4 text-left transition-all duration-200 ${
                    isSelected
                      ? "border-blue-600 bg-slate-950 text-white shadow-lg shadow-slate-950/15"
                      : "border-slate-200/90 bg-[#F8FAFC] text-slate-800 hover:border-blue-300 hover:bg-white hover:shadow-sm"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition ${
                        isSelected
                          ? "bg-blue-600 text-white"
                          : "border border-slate-200/80 bg-white text-blue-600 group-hover:border-blue-200"
                      }`}
                    >
                      <Icon size={19} />
                    </div>
                    <div>
                      <p className="text-sm font-extrabold sm:text-base">
                        {industry.name}
                      </p>
                      <p
                        className={`line-clamp-1 text-xs ${
                          isSelected ? "text-slate-300" : "text-slate-500"
                        }`}
                      >
                        {industry.benchmarkStat} {industry.benchmarkLabel.toLowerCase()}
                      </p>
                    </div>
                  </div>

                  <ArrowRight
                    size={16}
                    className={`shrink-0 transition-transform ${
                      isSelected
                        ? "translate-x-0.5 text-cyan-300"
                        : "text-slate-400 group-hover:translate-x-1 group-hover:text-blue-600"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* RIGHT: ACTIVE INDUSTRY DEEP-DIVE PANEL */}
          <div className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200/90 bg-gradient-to-b from-[#F8FAFC] to-white p-7 shadow-lg shadow-slate-900/[0.04] sm:p-9">
              <div>
                {/* Top Header inside Card */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 pb-6">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-md shadow-blue-600/20">
                      <ActiveIcon size={25} />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                        Industry Focus
                      </span>
                      <h3 className="text-2xl font-black text-slate-950">
                        {activeIndustry.name}
                      </h3>
                    </div>
                  </div>

                  {/* Highlighted Benchmark Pill */}
                  <div className="rounded-2xl border border-blue-200/80 bg-blue-50/90 px-4 py-2.5 text-right">
                    <p className="text-xl font-black leading-none text-blue-700 sm:text-2xl">
                      {activeIndustry.benchmarkStat}
                    </p>
                    <p className="mt-1 text-[11px] font-semibold text-slate-600">
                      {activeIndustry.benchmarkLabel}
                    </p>
                  </div>
                </div>

                {/* Tagline & Description */}
                <p className="mt-6 text-lg font-bold text-slate-900">
                  {activeIndustry.tagline}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {activeIndustry.description}
                </p>

                {/* Two-Column Bottlenecks vs Solutions */}
                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  {/* What We Fix */}
                  <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Common Bottlenecks We Solve
                    </p>
                    <ul className="mt-3.5 space-y-3">
                      {activeIndustry.painPoints.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-xs leading-relaxed font-medium text-slate-600 sm:text-sm"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Recommended Stack */}
                  <div className="rounded-2xl border border-blue-100 bg-blue-50/40 p-5">
                    <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-700">
                      <Sparkles size={13} />
                      Recommended TROVIK Stack
                    </p>
                    <ul className="mt-3.5 space-y-2.5">
                      {activeIndustry.solutions.map((solution) => (
                        <li
                          key={solution}
                          className="flex items-center gap-2.5 text-xs font-bold text-slate-800 sm:text-sm"
                        >
                          <CheckCircle2
                            size={16}
                            className="shrink-0 text-blue-600"
                          />
                          <span>{solution}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/80 pt-6">
                <Link
                  href={`/industries#${activeIndustry.id}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 transition hover:text-blue-600"
                >
                  Explore All Industries
                  <ArrowUpRight size={15} />
                </Link>

                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700"
                >
                  Discuss Your {activeIndustry.name.split(" ")[0]} Project
                  <ArrowRight
                    size={15}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}