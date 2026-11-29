"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  Send,
  Globe,
} from "lucide-react";

const serviceLinks = [
  "Web Development",
  "Web Design & UI/UX",
  "SEO Optimization",
  "Digital Marketing",
  "E-commerce Development",
  "Mobile App Development",
  "Social Media Management",
  "Branding & Graphic Design",
  "Website Maintenance",
];

const companyLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Work", href: "/portfolio" },
  { label: "Industries", href: "/industries" },
  { label: "Contact", href: "/contact" },
];

export default function ClosingCtaAndFooter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <div className="bg-white text-slate-950">
      {/* ================= HIGH-IMPACT CLOSING CTA BANNER ================= */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-950 px-6 py-14 text-white shadow-2xl shadow-slate-950/20 sm:px-12 lg:px-16 lg:py-20">
            {/* Ambient Gradient Glows & Grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 right-0 h-[420px] w-[420px] rounded-full bg-blue-600/30 blur-[110px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 left-10 h-[360px] w-[360px] rounded-full bg-indigo-600/25 blur-[110px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:36px_36px] [mask-image:radial-gradient(ellipse_75%_75%_at_50%_50%,#000_55%,transparent_100%)]"
            />

            <div className="relative grid items-center gap-12 lg:grid-cols-12">
              {/* LEFT: Headline & Dual CTAs */}
              <div className="lg:col-span-7">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-blue-500/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-300">
                  <Sparkles size={14} />
                  Ready When You Are
                </div>

                <h2 className="text-3xl font-black tracking-tight text-white sm:text-5xl lg:leading-[1.08]">
                  Let&apos;s build something your{" "}
                  <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                    competitors can&apos;t ignore.
                  </span>
                </h2>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  Tell us what you&apos;re launching or scaling. We&apos;ll reply
                  within 24 hours with a tailored scope, timeline, and growth
                  roadmap—zero fluff.
                </p>

                {/* Primary & Secondary Action Buttons */}
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500"
                  >
                    Start Your Project
                    <ArrowRight
                      size={17}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>

                  <Link
                    href="/portfolio"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-7 py-4 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-white/30 hover:bg-white/10"
                  >
                    See Recent Results
                    <ArrowUpRight size={16} />
                  </Link>
                </div>

                {/* Quick Trust Notes */}
                <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 size={15} className="text-emerald-400" />
                    Free 30-min discovery call
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 size={15} className="text-emerald-400" />
                    NDA protected on request
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 size={15} className="text-emerald-400" />
                    100% IP &amp; code ownership
                  </span>
                </div>
              </div>

              {/* RIGHT: Instant Callback / Proposal Card */}
              <div className="lg:col-span-5">
                <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-xl sm:p-8">
                  <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">
                    Fast-Track Proposal
                  </p>
                  <h3 className="mt-2 text-xl font-extrabold text-white">
                    Get a custom quote in your inbox
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                    Drop your work email and our lead strategist will reach out
                    with next steps.
                  </p>

                  {submitted ? (
                    <div className="mt-6 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4 text-sm text-emerald-200">
                      <p className="flex items-center gap-2 font-bold text-emerald-300">
                        <CheckCircle2 size={17} />
                        Request received!
                      </p>
                      <p className="mt-1 text-xs text-emerald-100/80">
                        We&apos;ll send a calendar link and quick brief to your
                        inbox shortly.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleQuickSubmit} className="mt-6 space-y-3">
                      <label htmlFor="cta-email" className="sr-only">
                        Work Email
                      </label>
                      <input
                        id="cta-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-white/15 bg-white/[0.07] px-4 py-3.5 text-sm text-white placeholder-slate-400 outline-none transition focus:border-blue-400 focus:bg-white/[0.1]"
                      />
                      <button
                        type="submit"
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-blue-500 hover:text-white"
                      >
                        Request Free Roadmap
                        <Send size={15} />
                      </button>
                    </form>
                  )}

                  <div className="mt-5 border-t border-white/10 pt-4 text-center text-xs text-slate-400">
                    Prefer direct email?{" "}
                    <a
                      href="mailto:hello@trovik.agency"
                      className="font-semibold text-white underline decoration-blue-400 underline-offset-4 hover:text-blue-300"
                    >
                      hello@trovik.agency
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MULTI-COLUMN FOOTER ================= */}
      <footer className="border-t border-slate-200/90 bg-[#F8FAFC] pt-16 pb-12">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-12 pb-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* COLUMN 1: Brand Bio & Contact Details */}
            <div className="lg:col-span-4">
              <Link href="/" className="inline-flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950 text-white shadow-sm">
                  <span className="text-xl font-black">T</span>
                </div>
                <span className="text-2xl font-extrabold tracking-tight text-slate-950">
                  TROVIK<span className="text-blue-600">.</span>
                </span>
              </Link>

              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
                Full-service digital product, design, and growth agency helping
                ambitious brands turn attention into measurable revenue.
              </p>

              {/* Direct Contact Info */}
              <div className="mt-6 space-y-2.5 text-sm text-slate-600">
                <a
                  href="mailto:hello@trovik.agency"
                  className="flex items-center gap-2.5 transition hover:text-blue-600"
                >
                  <Mail size={16} className="text-blue-600" />
                  <span>hello@trovik.agency</span>
                </a>
                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-2.5 transition hover:text-blue-600"
                >
                  <Phone size={16} className="text-blue-600" />
                  <span>+91 98765 43210</span>
                </a>
                <div className="flex items-center gap-2.5">
                  <MapPin size={16} className="shrink-0 text-blue-600" />
                  <span>New Delhi &amp; Bengaluru, India • Serving Worldwide</span>
                </div>
              </div>
            </div>

            {/* COLUMN 2 & 3: All 9 Services Split Cleanly */}
            <div className="lg:col-span-5">
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-950">
                Services
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {serviceLinks.map((service) => (
                  <li key={service}>
                    <Link
                      href={`/services/${service
                        .toLowerCase()
                        .replaceAll(" ", "-")
                        .replaceAll("&", "and")}`}
                      className="text-sm text-slate-600 transition hover:text-blue-600"
                    >
                      {service}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* COLUMN 4: Company & Socials */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-950">
                Company
              </h3>
              <ul className="mt-4 space-y-2.5">
                {companyLinks.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-sm text-slate-600 transition hover:text-blue-600"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Social Links */}
              <div className="mt-6">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Follow Us
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[
                    { name: "LinkedIn", href: "https://linkedin.com" },
                    { name: "X / Twitter", href: "https://x.com" },
                    { name: "Instagram", href: "https://instagram.com" },
                  ].map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-600"
                    >
                      {social.name}
                      <ArrowUpRight size={12} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ================= BOTTOM COPYRIGHT & LEGAL BAR ================= */}
          <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-200/90 pt-8 text-xs text-slate-500 sm:flex-row">
            <p>© {new Date().getFullYear()} TROVIK Digital Agency. All rights reserved.</p>

            <div className="flex flex-wrap items-center gap-6">
              <Link href="/privacy-policy" className="hover:text-slate-900">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-slate-900">
                Terms of Service
              </Link>
              <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                <Globe size={13} className="text-blue-600" />
                Global Delivery
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}