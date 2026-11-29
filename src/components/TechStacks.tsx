"use client";

import { useState } from "react";
import {
  Cpu,
  Layers,
  Code2,
  Smartphone,
  PenTool,
  TrendingUp,
  Cloud,
  Database,
  Search,
  ShoppingBag,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

type ToolCategory = "All" | "Engineering" | "Design & Mobile" | "Growth & Cloud";

interface TechTool {
  name: string;
  role: string;
  category: Exclude<ToolCategory, "All">;
  badge: string;
  icon: typeof Code2;
  accentColor: string;
}

const tools: TechTool[] = [
  {
    name: "Next.js & React",
    role: "High-speed SSR & interactive web apps",
    category: "Engineering",
    badge: "Frontend Core",
    icon: Code2,
    accentColor: "text-blue-600 bg-blue-50 border-blue-200/80",
  },
  {
    name: "TypeScript & Node.js",
    role: "Type-safe APIs & scalable backend logic",
    category: "Engineering",
    badge: "Full-Stack",
    icon: Cpu,
    accentColor: "text-indigo-600 bg-indigo-50 border-indigo-200/80",
  },
  {
    name: "Shopify & Headless",
    role: "High-conversion D2C storefronts & UPI",
    category: "Engineering",
    badge: "E-commerce",
    icon: ShoppingBag,
    accentColor: "text-emerald-600 bg-emerald-50 border-emerald-200/80",
  },
  {
    name: "Figma & Design Systems",
    role: "Interactive prototypes & component tokens",
    category: "Design & Mobile",
    badge: "UI/UX Craft",
    icon: PenTool,
    accentColor: "text-violet-600 bg-violet-50 border-violet-200/80",
  },
  {
    name: "React Native & Flutter",
    role: "Cross-platform iOS & Android mobile apps",
    category: "Design & Mobile",
    badge: "Mobile Apps",
    icon: Smartphone,
    accentColor: "text-cyan-700 bg-cyan-50 border-cyan-200/80",
  },
  {
    name: "PostgreSQL & Supabase",
    role: "Real-time databases & auth infrastructure",
    category: "Engineering",
    badge: "Data Layer",
    icon: Database,
    accentColor: "text-slate-700 bg-slate-100 border-slate-200/80",
  },
  {
    name: "Google Ads & GA4",
    role: "Precision attribution & paid search ROI",
    category: "Growth & Cloud",
    badge: "Performance",
    icon: TrendingUp,
    accentColor: "text-blue-600 bg-blue-50 border-blue-200/80",
  },
  {
    name: "Ahrefs & Search Console",
    role: "Technical SEO audits & keyword dominance",
    category: "Growth & Cloud",
    badge: "Organic SEO",
    icon: Search,
    accentColor: "text-amber-700 bg-amber-50 border-amber-200/80",
  },
  {
    name: "AWS & Vercel Edge",
    role: "99.99% uptime global CDN & auto-scaling",
    category: "Growth & Cloud",
    badge: "Cloud & CI/CD",
    icon: Cloud,
    accentColor: "text-indigo-600 bg-indigo-50 border-indigo-200/80",
  },
];

const categories: ToolCategory[] = [
  "All",
  "Engineering",
  "Design & Mobile",
  "Growth & Cloud",
];

export default function TechStackStrip() {
  const [activeCategory, setActiveCategory] = useState<ToolCategory>("All");

  const visibleTools =
    activeCategory === "All"
      ? tools
      : tools.filter((tool) => tool.category === activeCategory);

  return (
    <section
      id="tech-stack"
      className="relative overflow-hidden bg-[#F8FAFC] py-16 lg:py-24"
    >
      {/* Top Rule */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        {/* ================= HEADER + FILTER PILLS ================= */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-700 shadow-2xs">
              <Layers size={14} />
              Modern Stack &amp; Growth Engine
            </div>
            <h2 className="text-2xl font-black tracking-tight text-slate-950 sm:text-4xl">
              Built on battle-tested tools that{" "}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                scale without limits.
              </span>
            </h2>
          </div>

          {/* Interactive Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                    isSelected
                      ? "bg-slate-950 text-white shadow-sm"
                      : "border border-slate-200/90 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-950"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* ================= TOOLS GRID ================= */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleTools.map((tool) => {
            const Icon = tool.icon;
            return (
              <div
                key={tool.name}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-4.5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105 ${tool.accentColor}`}
                  >
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-950 sm:text-base">
                      {tool.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500">{tool.role}</p>
                  </div>
                </div>

                <span className="shrink-0 rounded-full border border-slate-200/80 bg-[#F8FAFC] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-600">
                  {tool.badge}
                </span>
              </div>
            );
          })}
        </div>

        {/* ================= BOTTOM REASSURANCE STRIP ================= */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white px-6 py-4 text-xs font-semibold text-slate-600 shadow-2xs">
          <div className="flex items-center gap-2 text-slate-900">
            <Sparkles size={15} className="text-blue-600" />
            <span>Zero vendor lock-in: You own 100% of repositories, cloud accounts &amp; ad data.</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-emerald-600" />
              CI/CD Automated Deploys
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-emerald-600" />
              SOC2 / GDPR Ready Workflows
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}