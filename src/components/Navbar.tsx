"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  ChevronDown,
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
} from "lucide-react";

const services = [
  {
    name: "Web Development",
    description: "Fast, scalable websites built for growth.",
    icon: Code2,
  },
  {
    name: "Web Design & UI/UX",
    description: "Beautiful experiences your customers love.",
    icon: Palette,
  },
  {
    name: "SEO Optimization",
    description: "Get discovered and rank higher on Google.",
    icon: Search,
  },
  {
    name: "Digital Marketing",
    description: "Marketing strategies that drive results.",
    icon: Megaphone,
  },
  {
    name: "E-commerce Development",
    description: "Online stores designed to sell more.",
    icon: ShoppingBag,
  },
  {
    name: "Mobile App Development",
    description: "Powerful mobile experiences for your brand.",
    icon: Smartphone,
  },
  {
    name: "Social Media Management",
    description: "Build your brand and engage your audience.",
    icon: Share2,
  },
  {
    name: "Branding & Graphic Design",
    description: "Create a memorable brand identity.",
    icon: PenTool,
  },
  {
    name: "Website Maintenance",
    description: "Keep your website secure and updated.",
    icon: Settings,
  },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-200/80 bg-white/85 shadow-lg shadow-slate-900/[0.04] backdrop-blur-xl"
          : "border-b border-slate-200/60 bg-[#F8FAFC]/80 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-500 p-[1.5px] shadow-md shadow-blue-600/20">
            <div className="flex h-full w-full items-center justify-center rounded-[10.5px] bg-slate-950 transition group-hover:bg-transparent">
              <span className="text-xl font-black tracking-tight text-white">
                T
              </span>
            </div>
          </div>
          <span className="text-2xl font-extrabold tracking-tight text-slate-950">
            TROVIK<span className="text-blue-600">.</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex">
          <Link
            href="/"
            className="text-sm font-medium text-slate-600 transition hover:text-slate-950"
          >
            Home
          </Link>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen(!servicesOpen)}
              className="flex items-center gap-1.5 py-2 text-sm font-medium text-slate-600 transition hover:text-slate-950"
            >
              Services
              <ChevronDown
                size={15}
                className={`transition-transform duration-200 ${
                  servicesOpen ? "rotate-180 text-blue-600" : ""
                }`}
              />
            </button>

            {servicesOpen && (
              <div className="absolute left-1/2 top-full z-50 w-[660px] -translate-x-1/2 pt-3">
                <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 shadow-2xl shadow-slate-900/10 backdrop-blur-2xl">
                  <div className="grid grid-cols-2 gap-1.5 p-5">
                    {services.map((service) => {
                      const Icon = service.icon;
                      return (
                        <Link
                          key={service.name}
                          href={`/services/${service.name
                            .toLowerCase()
                            .replaceAll(" ", "-")
                            .replaceAll("&", "and")}`}
                          onClick={() => setServicesOpen(false)}
                          className="group/item flex gap-3.5 rounded-xl p-3 transition hover:bg-blue-50/80"
                        >
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 bg-slate-50 text-blue-600 transition group-hover/item:border-blue-600 group-hover/item:bg-blue-600 group-hover/item:text-white">
                            <Icon size={18} />
                          </div>
                          <div>
                            <h3 className="text-sm font-semibold text-slate-900 transition group-hover/item:text-blue-600">
                              {service.name}
                            </h3>
                            <p className="mt-0.5 text-xs leading-5 text-slate-500">
                              {service.description}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/90 px-6 py-3.5">
                    <span className="text-xs font-medium text-slate-500">
                      Need a custom multi-service roadmap?
                    </span>
                    <Link
                      href="/contact"
                      onClick={() => setServicesOpen(false)}
                      className="flex items-center gap-1 text-xs font-semibold text-blue-600 transition hover:text-blue-700"
                    >
                      Book a discovery call <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/about"
            className="text-sm font-medium text-slate-600 transition hover:text-slate-950"
          >
            About Us
          </Link>

          <Link
            href="/portfolio"
            className="text-sm font-medium text-slate-600 transition hover:text-slate-950"
          >
            Our Work
          </Link>

          <Link
            href="/industries"
            className="text-sm font-medium text-slate-600 transition hover:text-slate-950"
          >
            Industries
          </Link>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-slate-950/15 transition hover:bg-blue-600 hover:shadow-blue-600/25"
          >
            Let&apos;s Talk
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-900 shadow-sm hover:bg-slate-50 lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-slate-200 bg-white px-5 py-5 shadow-xl lg:hidden">
          <nav className="flex flex-col gap-1">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-3.5 py-3 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              Home
            </Link>

            <button
              type="button"
              onClick={() => setServicesOpen(!servicesOpen)}
              className="flex w-full items-center justify-between rounded-xl px-3.5 py-3 text-left text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              Services
              <ChevronDown
                size={16}
                className={`transition ${
                  servicesOpen ? "rotate-180 text-blue-600" : ""
                }`}
              />
            </button>

            {servicesOpen && (
              <div className="ml-3 mt-1 flex flex-col border-l-2 border-blue-500 pl-3">
                {services.map((service) => (
                  <Link
                    key={service.name}
                    href={`/services/${service.name
                      .toLowerCase()
                      .replaceAll(" ", "-")
                      .replaceAll("&", "and")}`}
                    onClick={() => {
                      setMenuOpen(false);
                      setServicesOpen(false);
                    }}
                    className="rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                  >
                    {service.name}
                  </Link>
                ))}
              </div>
            )}

            <Link
              href="/about"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-3.5 py-3 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              About Us
            </Link>

            <Link
              href="/portfolio"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-3.5 py-3 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              Our Work
            </Link>

            <Link
              href="/industries"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-3.5 py-3 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              Industries
            </Link>

            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="mt-4 flex items-center justify-center gap-2 rounded-full bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 hover:bg-blue-700"
            >
              Let&apos;s Talk <ArrowUpRight size={17} />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}