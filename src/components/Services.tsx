"use client";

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
  Layers,
} from "lucide-react";

const featuredServices = [
  {
    name: "Web Development",
    tag: "Core Engineering",
    metric: "99+ Core Web Vitals",
    description:
      "Blazing-fast, SEO-ready websites and custom web applications built on modern frameworks to scale effortlessly with your traffic.",
    highlights: ["Next.js & React", "Custom APIs & CMS", "Enterprise Security"],
    icon: Code2,
    accent: "from-blue-600 to-indigo-600",
    lightBg: "bg-blue-50 text-blue-600 border-blue-200/80",
  },
  {
    name: "Web Design & UI/UX",
    tag: "Product & Brand UX",
    metric: "+62% Conversion Lift",
    description:
      "Research-backed interfaces, design systems, and interactive prototypes crafted to turn first-time visitors into loyal customers.",
    highlights: ["Figma Design Systems", "CRO Wireframing", "Interactive Prototypes"],
    icon: Palette,
    accent: "from-indigo-600 to-violet-600",
    lightBg: "bg-indigo-50 text-indigo-600 border-indigo-200/80",
  },
  {
    name: "Digital Marketing",
    tag: "Performance Growth",
    metric: "4.2x Avg. ROAS",
    description:
      "Full-funnel acquisition campaigns across search and social that turn predictable ad spend into qualified pipeline and revenue.",
    highlights: ["Google & Meta Ads", "Funnel Attribution", "Landing Page CRO"],
    icon: Megaphone,
    accent: "from-cyan-600 to-blue-600",
    lightBg: "bg-cyan-50 text-cyan-700 border-cyan-200/80",
  },
];

const otherServices = [
  {
    name: "SEO Optimization",
    description:
      "Technical audits, high-intent content, and authority building to dominate organic search rankings.",
    metric: "3.4x Organic Traffic",
    icon: Search,
  },
  {
    name: "E-commerce Development",
    description:
      "High-converting online storefronts with seamless UPI, global payments, and inventory sync.",
    metric: "+48% Checkout Rate",
    icon: ShoppingBag,
  },
  {
    name: "Mobile App Development",
    description:
      "Native-feel iOS and Android apps engineered for speed, retention, and smooth offline performance.",
    metric: "4.9★ App Rating",
    icon: Smartphone,
  },
  {
    name: "Social Media Management",
    description:
      "Scroll-stopping reels, editorial calendars, and community management that build real brand affinity.",
    metric: "2.5M+ Monthly Reach",
    icon: Share2,
  },
  {
    name: "Branding & Graphic Design",
    description:
      "Distinctive visual identities, typography systems, and pitch decks that command instant authority.",
    metric: "Complete Brand Kits",
    icon: PenTool,
  },
  {
    name: "Website Maintenance",
    description:
      "Proactive 24/7 uptime monitoring, security patching, speed tuning, and priority developer support.",
    metric: "99.99% Uptime SLA",
    icon: Settings,
  },
];

function getServiceHref(name: string) {
  return `/services/${name
    .toLowerCase()
    .replaceAll(" ", "-")
    .replaceAll("&", "and")}`;
}

export default function CoreServicesBento() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-white py-20 lg:py-28"
    >
      {/* Subtle Top Divider Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-32 h-[420px] w-[420px] rounded-full bg-blue-100/50 blur-[110px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        {/* ================= SECTION HEADER ================= */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50/80 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
              <Layers size={14} />
              What We Do Best
            </div>
            <h2 className="text-3xl font-black tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.1]">
              End-to-end digital capabilities built to{" "}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                compound growth.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
            Every discipline under one roof—so your brand identity, website
            speed, and acquisition campaigns work together seamlessly.
          </p>
        </div>

        {/* ================= TOP ROW: 3 FLAGSHIP BENTO CARDS ================= */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {featuredServices.map((service) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.name}
                href={getServiceHref(service.name)}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-gradient-to-b from-[#F8FAFC] to-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-900/[0.06]"
              >
                {/* Top Hover Accent Bar */}
                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${service.accent} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                />

                <div>
                  {/* Icon + Metric Badge */}
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${service.lightBg} transition-transform duration-300 group-hover:scale-105`}
                    >
                      <Icon size={22} />
                    </div>

                    <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-slate-700 shadow-2xs">
                      {service.metric}
                    </span>
                  </div>

                  {/* Category Tag & Title */}
                  <p className="mt-6 text-xs font-bold uppercase tracking-wider text-blue-600">
                    {service.tag}
                  </p>
                  <h3 className="mt-1.5 flex items-center justify-between text-xl font-extrabold text-slate-950 transition group-hover:text-blue-600">
                    {service.name}
                    <ArrowUpRight
                      size={19}
                      className="text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600"
                    />
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </div>

                {/* Deliverable Chips */}
                <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-200/70 pt-5">
                  {service.highlights.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-slate-200/80 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </Link>
            );
          })}
        </div>

        {/* ================= BOTTOM ROWS: 6 CORE SERVICES ================= */}
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {otherServices.map((service) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.name}
                href={getServiceHref(service.name)}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-[#F8FAFC]/60 hover:shadow-lg hover:shadow-slate-900/[0.04]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50 text-slate-800 transition group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white">
                      <Icon size={20} />
                    </div>
                    <span className="text-xs font-semibold text-slate-400 transition group-hover:text-blue-600">
                      {service.metric}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-slate-950 transition group-hover:text-blue-600">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </div>

                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 transition group-hover:text-blue-600">
                  Explore Service
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </div>
              </Link>
            );
          })}
        </div>

        {/* ================= BOTTOM CONVERSION BAR ================= */}
        <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-3xl border border-slate-200/90 bg-slate-950 px-7 py-7 text-white shadow-xl shadow-slate-900/10 sm:flex-row sm:px-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-blue-400">
              Custom Growth Bundles
            </p>
            <h3 className="mt-1 text-xl font-bold sm:text-2xl">
              Need multiple services working together?
            </h3>
            <p className="mt-1 text-sm text-slate-300">
              Combine design, development, and marketing into one dedicated
              sprint team.
            </p>
          </div>

          <Link
            href="/contact"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500"
          >
            Build Your Custom Plan
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}