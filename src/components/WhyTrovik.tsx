"use client";

import Link from "next/link";
import {
  Zap,
  Layers,
  MessageSquareCheck,
  TrendingUp,
  Check,
  Minus,
  ArrowUpRight,
  Shield,
} from "lucide-react";

const pillars = [
  {
    title: "Weekly Shipping, Zero Black Boxes",
    description:
      "You get live staging links, sprint demos, and clear milestones every week—never radio silence until a surprise reveal.",
    badge: "Transparent Sprints",
    icon: Zap,
    iconStyle: "bg-blue-50 text-blue-600 border-blue-200/80",
  },
  {
    title: "Design, Code & Growth Under One Roof",
    description:
      "Your UI/UX designers, frontend/mobile engineers, and SEO/ad specialists collaborate directly so nothing gets lost in handoffs.",
    badge: "Unified Team",
    icon: Layers,
    iconStyle: "bg-indigo-50 text-indigo-600 border-indigo-200/80",
  },
  {
    title: "Engineered for Speed & Conversion",
    description:
      "Pretty screens that don't load fast or convert visitors are just expensive art. Every build prioritizes Core Web Vitals, clarity, and funnel ROI.",
    badge: "Revenue-First",
    icon: TrendingUp,
    iconStyle: "bg-cyan-50 text-cyan-700 border-cyan-200/80",
  },
  {
    title: "Direct Access to Senior Builders",
    description:
      "No endless account-manager telephone games. Talk directly with the people shaping your product architecture, UX, and campaigns.",
    badge: "Senior Ownership",
    icon: MessageSquareCheck,
    iconStyle: "bg-violet-50 text-violet-600 border-violet-200/80",
  },
];

const comparisonRows = [
  {
    feature: "Design, dev & growth aligned together",
    trovik: true,
    freelancers: false,
    bigAgency: "partial",
  },
  {
    feature: "Weekly live builds & clear sprint velocity",
    trovik: true,
    freelancers: "partial",
    bigAgency: false,
  },
  {
    feature: "Direct access to senior problem-solvers",
    trovik: true,
    freelancers: true,
    bigAgency: false,
  },
  {
    feature: "100% client ownership of code & IP",
    trovik: true,
    freelancers: true,
    bigAgency: true,
  },
  {
    feature: "Fast turnarounds without bloated retainers",
    trovik: true,
    freelancers: "partial",
    bigAgency: false,
  },
];

function StatusBadge({ value }: { value: boolean | "partial" }) {
  if (value === true) {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-white shadow-xs">
        <Check size={13} strokeWidth={3} />
      </span>
    );
  }
  if (value === "partial") {
    return (
      <span
        className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-amber-100 text-amber-700"
        title="Varies"
      >
        <Minus size={13} strokeWidth={2.5} />
      </span>
    );
  }
  return (
    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-slate-400">
      <Minus size={13} strokeWidth={2.5} />
    </span>
  );
}

export default function WhyTrovikSection() {
  return (
    <section
      id="why-trovik"
      className="relative overflow-hidden bg-white py-20 lg:py-28"
    >
      {/* Top Divider & Soft Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-16 h-[400px] w-[400px] rounded-full bg-blue-100/50 blur-[110px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        {/* ================= SECTION HEADER ================= */}
        <div className="max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50/80 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
            <Shield size={14} />
            Why TROVIK
          </div>
          <h2 className="text-3xl font-black tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.1]">
            Built for founders tired of{" "}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 bg-clip-text text-transparent">
              slow agencies &amp; fragmented freelancers.
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            We combine agency-grade craft with startup speed—giving you one
            accountable partner from first wireframe to post-launch growth.
          </p>
        </div>

        {/* ================= MAIN SPLIT: 4 PILLARS + COMPARISON MATRIX ================= */}
        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT: 4 DIFFERENTIATOR PILLARS */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="group flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-gradient-to-b from-[#F8FAFC] to-white p-6 shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-lg hover:shadow-slate-900/[0.04]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${pillar.iconStyle} transition-transform duration-300 group-hover:scale-105`}
                      >
                        <Icon size={20} />
                      </div>
                      <span className="rounded-full border border-slate-200/80 bg-white px-2.5 py-0.5 text-[11px] font-bold text-slate-600">
                        {pillar.badge}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-extrabold text-slate-950">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT: QUICK COMPARISON CARD */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-[#F8FAFC] shadow-lg shadow-slate-900/[0.04]">
              <div className="border-b border-slate-200/80 bg-white px-6 py-5">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                  How We Compare
                </p>
                <h3 className="mt-1 text-xl font-extrabold text-slate-950">
                  The TROVIK Advantage
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  What you get when you partner with us vs. other options.
                </p>
              </div>

              {/* Table Header */}
              <div className="grid grid-cols-12 items-center border-b border-slate-200/70 bg-slate-100/70 px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <div className="col-span-6">Capability</div>
                <div className="col-span-2 text-center text-blue-700">
                  TROVIK
                </div>
                <div className="col-span-2 text-center">Solo</div>
                <div className="col-span-2 text-center">Big Co.</div>
              </div>

              {/* Rows */}
              <div className="divide-y divide-slate-200/70 bg-white/80">
                {comparisonRows.map((row) => (
                  <div
                    key={row.feature}
                    className="grid grid-cols-12 items-center px-5 py-3.5 text-xs sm:text-sm"
                  >
                    <div className="col-span-6 pr-2 font-medium text-slate-700">
                      {row.feature}
                    </div>
                    <div className="col-span-2 flex justify-center">
                      <StatusBadge value={row.trovik} />
                    </div>
                    <div className="col-span-2 flex justify-center">
                      <StatusBadge value={row.freelancers} />
                    </div>
                    <div className="col-span-2 flex justify-center">
                      <StatusBadge value={row.bigAgency} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer Guarantee Note */}
              <div className="flex flex-col items-start justify-between gap-4 border-t border-slate-200/80 bg-slate-950 px-6 py-5 text-white sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-bold text-cyan-300">
                    Clear Scope • Honest Timelines
                  </p>
                  <p className="mt-0.5 text-xs text-slate-300">
                    Walk through a tailored roadmap with zero obligation.
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="group inline-flex shrink-0 items-center gap-1.5 rounded-full bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-500"
                >
                  Talk to Us
                  <ArrowUpRight
                    size={15}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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