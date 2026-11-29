"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Compass,
  PenTool,
  Code2,
  Rocket,
  CheckCircle2,
  ArrowRight,
  Clock,
} from "lucide-react";

interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  shortDesc: string;
  details: string;
  deliverables: string[];
  icon: typeof Compass;
}

const steps: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery & Audit",
    duration: "Week 1",
    shortDesc: "Goals, competitors, and technical roadmap.",
    details:
      "We map out your business objectives, audit existing funnels or codebases, and define clear KPIs, scope, and sprint milestones before a single line of code is written.",
    deliverables: [
      "Stakeholder & Goal Alignment",
      "UX / SEO / Speed Audit",
      "Milestones & Roadmap Doc",
    ],
    icon: Compass,
  },
  {
    number: "02",
    title: "Strategy & UI/UX",
    duration: "Weeks 1–2",
    shortDesc: "Wireframes, brand direction, and interactive prototypes.",
    details:
      "We translate user journeys into high-converting wireframes, visual systems, and clickable prototypes so you can experience the product and give feedback early.",
    deliverables: [
      "User Flows & Wireframes",
      "UI System & Visual Direction",
      "Interactive Figma Prototype",
    ],
    icon: PenTool,
  },
  {
    number: "03",
    title: "Build & Integrate",
    duration: "Weeks 2–6",
    shortDesc: "Clean, scalable development with weekly demos.",
    details:
      "Our engineers build responsive, fast-loading applications, storefronts, or growth assets in weekly sprints—sharing live staging previews and shipping measurable progress every week.",
    deliverables: [
      "Frontend, Backend & APIs",
      "Weekly Staging Demos",
      "Analytics & Funnel Tracking",
    ],
    icon: Code2,
  },
  {
    number: "04",
    title: "Launch & Scale",
    duration: "Launch & Beyond",
    shortDesc: "QA testing, deployment, SEO setup, and ongoing growth.",
    details:
      "After thorough performance, security, and cross-device QA, we handle a smooth production launch and support ongoing CRO experiments, campaigns, and maintenance.",
    deliverables: [
      "QA, Speed & Security Check",
      "Zero-Downtime Go-Live",
      "Post-Launch Growth & SLA",
    ],
    icon: Rocket,
  },
];

export default function HowWeWorkProcess() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const currentStep = steps[activeStepIndex];
  const CurrentIcon = currentStep.icon;

  return (
    <section
      id="process"
      className="relative overflow-hidden bg-[#F8FAFC] py-20 lg:py-28"
    >
      {/* Subtle Top Rule & Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-20 h-[420px] w-[420px] rounded-full bg-blue-100/55 blur-[115px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        {/* ================= SECTION HEADER ================= */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-700 shadow-2xs">
              <Clock size={14} />
              How We Work
            </div>
            <h2 className="text-3xl font-black tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.1]">
              A clear, predictable{" "}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 bg-clip-text text-transparent">
                4-step process
              </span>{" "}
              from idea to launch.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
            Structured sprints, zero guesswork, and constant visibility so your
            team always knows what is shipping next.
          </p>
        </div>

        {/* ================= 4-STEP TIMELINE CARDS ================= */}
        <div className="relative mt-12">
          {/* Connecting Line on Desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-11 right-10 left-10 hidden h-px bg-gradient-to-r from-blue-200 via-indigo-200 to-blue-200 lg:block"
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isSelected = index === activeStepIndex;

              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStepIndex(index)}
                  className={`group relative flex flex-col justify-between rounded-3xl border p-6 text-left transition-all duration-300 ${
                    isSelected
                      ? "border-blue-500 bg-white shadow-xl shadow-blue-900/[0.08] ring-2 ring-blue-500/20"
                      : "border-slate-200/90 bg-white/80 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white hover:shadow-md"
                  }`}
                >
                  <div>
                    {/* Step Number + Timeline Badge */}
                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-2xl border text-sm font-black transition ${
                          isSelected
                            ? "border-blue-600 bg-blue-600 text-white shadow-md shadow-blue-600/25"
                            : "border-slate-200 bg-[#F8FAFC] text-slate-900 group-hover:border-blue-500 group-hover:text-blue-600"
                        }`}
                      >
                        {step.number}
                      </div>

                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                          isSelected
                            ? "bg-blue-50 text-blue-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {step.duration}
                      </span>
                    </div>

                    {/* Icon + Title */}
                    <div className="mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600">
                      <Icon size={15} />
                      <span>Phase {step.number}</span>
                    </div>

                    <h3 className="mt-1.5 text-lg font-extrabold text-slate-950">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {step.shortDesc}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-bold">
                    <span
                      className={
                        isSelected
                          ? "text-blue-600"
                          : "text-slate-500 group-hover:text-slate-900"
                      }
                    >
                      {isSelected ? "Viewing Stage Details" : "Inspect Stage"}
                    </span>
                    <ArrowRight
                      size={14}
                      className={`transition-transform ${
                        isSelected
                          ? "translate-x-0.5 text-blue-600"
                          : "text-slate-400 group-hover:translate-x-1"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* ================= ACTIVE STAGE DEEP-DIVE PANEL ================= */}
        <div className="mt-8 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
                <CurrentIcon size={14} className="text-blue-600" />
                Step {currentStep.number} • {currentStep.duration}
              </div>

              <h3 className="mt-3 text-2xl font-extrabold text-slate-950 sm:text-3xl">
                {currentStep.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {currentStep.details}
              </p>

              <div className="mt-6">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-blue-600"
                >
                  Start With Step 01
                  <ArrowRight
                    size={15}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-5 lg:col-span-5 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Key Deliverables in This Phase
              </p>
              <ul className="mt-4 space-y-3">
                {currentStep.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-slate-200/70 bg-white px-4 py-3 text-sm font-semibold text-slate-800 shadow-2xs"
                  >
                    <CheckCircle2
                      size={17}
                      className="shrink-0 text-blue-600"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}