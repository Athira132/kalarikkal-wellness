"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { BUSINESS_INFO } from "@/data/kalarikkal";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Our Services" },
  { href: "/team", label: "Our Team" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact Us" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-[#EAF2E8]"
          : "bg-white border-b border-[#EAF2E8]/80"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4"
      >
        <Link
          href="/"
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#164A32] rounded-lg"
        >
          <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#C5A46D]/60 shrink-0 shadow-xs bg-[#EAF2E8]">
            <Image
              src="/images/logo.jpg"
              alt="Kalarikkal Wellness & Therapy Centre Logo"
              fill
              sizes="48px"
              className="object-cover"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-2xl font-semibold tracking-tight text-[#164A32] leading-none">
              Kalarikkal
            </span>
            <span className="text-[11px] uppercase tracking-[0.16em] text-[#C5A46D] font-medium mt-1">
              Wellness &amp; Therapy
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 ${
                  isActive
                    ? "text-[#164A32] bg-[#EAF2E8]"
                    : "text-[#37473D] hover:text-[#164A32] hover:bg-[#EAF2E8]/60"
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    className="absolute bottom-1 left-1/2 -translate-x-1/2 w-5 h-[2px] rounded-full bg-[#C5A46D]"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Desktop Call CTA */}
        <div className="hidden lg:flex items-center">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#164A32] text-white text-sm font-medium hover:bg-[#0F3624] transition-colors shadow-xs border border-[#C5A46D]/30"
          >
            <Phone className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
            <span>{BUSINESS_INFO.phoneDisplay}</span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="lg:hidden p-2.5 rounded-lg text-[#164A32] hover:bg-[#EAF2E8] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#164A32]"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="lg:hidden overflow-hidden bg-white border-t border-[#EAF2E8]"
          >
            <div className="px-4 py-4 space-y-1.5">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                      isActive
                        ? "bg-[#164A32] text-white"
                        : "text-[#1E2B24] hover:bg-[#EAF2E8]"
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-[#C5A46D]" aria-hidden="true" />
                    )}
                  </Link>
                );
              })}

              <div className="pt-3 mt-3 border-t border-[#EAF2E8]">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#EAF2E8] text-[#164A32] font-semibold text-sm border border-[#C5A46D]/40"
                >
                  <Phone className="w-4 h-4 text-[#164A32]" aria-hidden="true" />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
