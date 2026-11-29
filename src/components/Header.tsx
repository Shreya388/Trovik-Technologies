"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  Code2,
  Palette,
  Search,
  Megaphone,
  ShoppingBag,
  Smartphone,
  Share2,
  PenTool,
  Settings,
  Sparkles,
  Play,
  Star,
  Zap,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

const services = [
  {
    name: "Web Development",
    description: "Fast, scalable websites built for growth.",
    metric: "+140% avg. speed gain",
    deliverables: ["Next.js & React", "Custom CMS & APIs", "Core Web Vitals 99+"],
    icon: Code2,
  },
  {
    name: "Web Design & UI/UX",
    description: "Beautiful experiences your customers love.",
    metric: "+62% conversion lift",
    deliverables: ["Design Systems", "Interactive Prototypes", "User Research"],
    icon: Palette,
  },
  {
    name: "SEO Optimization",
    description: "Get discovered and rank higher on Google.",
    metric: "3.4x organic traffic",
    deliverables: ["Technical Audits", "Authority Link Building", "Local & Search SEO"],
    icon: Search,
  },
  {
    name: "Digital Marketing",
    description: "Marketing strategies that drive results.",
    metric: "4.2x blended ROAS",
    deliverables: ["Paid Search & Social", "Funnel Attribution", "CRO Experiments"],
    icon: Megaphone,
  },
  {
    name: "E-commerce Development",
    description: "Online stores designed to sell more.",
    metric: "+48% checkout flow",
    deliverables: ["Headless Storefronts", "UPI & Global Payments", "Subscription Flows"],
    icon: ShoppingBag,
  },
  {
    name: "Mobile App Development",
    description: "Powerful mobile experiences for your brand.",
    metric: "4.9★ store rating avg.",
    deliverables: ["iOS & Android Apps", "Offline Sync", "Push & Retention"],
    icon: Smartphone,
  },
  {
    name: "Social Media Management",
    description: "Build your brand and engage your audience.",
    metric: "2.5M+ monthly reach",
    deliverables: ["Short-Form & Reels", "Content Calendar", "Community Growth"],
    icon: Share2,
  },
  {
    name: "Branding & Graphic Design",
    description: "Create a memorable brand identity.",
    metric: "100% bespoke identity",
    deliverables: ["Logo & Visual System", "Brand Guidelines", "Pitch & Sales Kits"],
    icon: PenTool,
  },
  {
    name: "Website Maintenance",
    description: "Keep your website secure and updated.",
    metric: "99.99% uptime SLA",
    deliverables: ["24/7 Security & Backups", "Dependency Patches", "Priority Support"],
    icon: Settings,
  },
];

const stats = [
  { value: "250+", label: "Shipped Products", accent: "text-blue-600" },
  { value: "98%", label: "Client Retention", accent: "text-indigo-600" },
  { value: "3.8x", label: "Average ROI", accent: "text-slate-950" },
];

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeService = services[activeIndex];
  const ActiveIcon = activeService.icon;

  return (
    <section className="relative overflow-hidden pt-10 pb-20 lg:pt-14 lg:pb-28">
      {/* Soft Pastel Mesh Wash & Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 h-[520px] w-[860px] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-200/60 via-indigo-200/50 to-cyan-200/60 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[360px] w-[360px] rounded-full bg-indigo-200/40 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#0f172a0a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a0a_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_20%,#000_65%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* LEFT COLUMN: Editorial Cover Copy */}
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-blue-200 bg-white/90 px-4 py-1.5 text-xs font-semibold tracking-wide text-blue-700 shadow-sm backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
              Accepting Q4 / Q1 Client Builds • Design, Code &amp; Growth
            </div>

            <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-6xl lg:text-[4.15rem] lg:leading-[1.06]">
              Digital craft that turns{" "}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 bg-clip-text text-transparent">
                attention into revenue.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              TROVIK partners with ambitious brands to engineer fast web and
              mobile products, unforgettable identities, and search-driven
              growth engines—without agency bloat.
            </p>

            {/* Action Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-4 text-sm font-semibold text-white shadow-xl shadow-blue-600/25 transition hover:from-blue-700 hover:to-indigo-700"
              >
                Start a Project
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2.5 rounded-full border border-slate-300/90 bg-white/90 px-7 py-4 text-sm font-semibold text-slate-900 shadow-sm backdrop-blur-sm transition hover:border-slate-400 hover:bg-white"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-slate-900">
                  <Play size={12} className="ml-0.5 fill-slate-900" />
                </span>
                Explore Case Studies
              </Link>
            </div>

            {/* Metrics Strip */}
            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-slate-200/90 pt-8 sm:max-w-lg">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p
                    className={`text-3xl font-black tracking-tight sm:text-4xl ${stat.accent}`}
                  >
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: Interactive Service Inspector Deck */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl border border-slate-200/90 bg-white/80 p-5 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.12)] backdrop-blur-xl sm:p-6">
              {/* Top Bar */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2">
                  <Sparkles size={16} className="text-blue-600" />
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Interactive Capabilities
                  </span>
                </div>
                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                  {activeService.metric}
                </span>
              </div>

              {/* Clickable Service Pills */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {services.map((service, idx) => {
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={service.name}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                        isSelected
                          ? "bg-blue-600 text-white shadow-md shadow-blue-600/25"
                          : "bg-slate-100/90 text-slate-600 hover:bg-slate-200/80 hover:text-slate-950"
                      }`}
                    >
                      {service.name.split(" ")[0]}
                    </button>
                  );
                })}
              </div>

              {/* Active Service Spotlight Card */}
              <div className="mt-5 rounded-2xl border border-slate-200/80 bg-gradient-to-b from-slate-50/90 to-white p-5 shadow-inner">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-600/20">
                    <ActiveIcon size={22} />
                  </div>
                  <Link
                    href={`/services/${activeService.name
                      .toLowerCase()
                      .replaceAll(" ", "-")
                      .replaceAll("&", "and")}`}
                    className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600 transition hover:bg-blue-100"
                  >
                    Details <ArrowUpRight size={14} />
                  </Link>
                </div>

                <h2 className="mt-4 text-xl font-bold text-slate-950">
                  {activeService.name}
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  {activeService.description}
                </p>

                <div className="mt-4 grid grid-cols-1 gap-2 border-t border-slate-200/70 pt-4 sm:grid-cols-3">
                  {activeService.deliverables.map((item) => (
                    <div
                      key={item}
                      className="rounded-lg border border-slate-200/80 bg-white px-2.5 py-2 text-[11px] font-semibold text-slate-700 shadow-2xs"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Trust Strip inside Card */}
              <div className="mt-4 flex items-center justify-between rounded-2xl border border-slate-200/80 bg-slate-950 px-4 py-3 text-white">
                <div className="flex items-center gap-2">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={13} className="fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-white">4.98/5</span>
                  <span className="text-xs text-slate-300">
                    from 80+ founders
                  </span>
                </div>
                <div className="hidden items-center gap-1 text-xs font-semibold text-cyan-300 sm:flex">
                  <ShieldCheck size={14} />
                  SLA Backed
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= CLIENT & VALUE STRIP ================= */}
        <div className="mt-16 border-t border-slate-200/90 pt-10 lg:mt-24">
          <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-500">
              <TrendingUp size={15} className="text-blue-600" />
              Trusted by modern operators &amp; category leaders
            </div>

            <div className="grid w-full grid-cols-2 items-center justify-items-center gap-6 sm:grid-cols-3 lg:flex lg:w-auto lg:gap-10">
              <span className="text-base font-black tracking-tight text-slate-500 transition hover:text-slate-950">
                NEXUS<span className="font-light text-slate-400">LABS</span>
              </span>
              <span className="text-base font-bold tracking-[0.2em] text-slate-500 transition hover:text-slate-950">
                VORTEX
              </span>
              <span className="text-base font-extrabold text-slate-500 transition hover:text-slate-950">
                FinFlow<span className="text-blue-600">.io</span>
              </span>
              <span className="text-base font-semibold tracking-wider text-slate-500 transition hover:text-slate-950">
                AETHERIA
              </span>
              <span className="text-base font-black italic text-slate-500 transition hover:text-slate-950">
                KINETIC
              </span>
              <span className="inline-flex items-center gap-1 text-base font-bold text-slate-500 transition hover:text-slate-950">
                <Zap size={14} className="text-blue-600" />
                CloudScale
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}