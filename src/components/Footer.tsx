"use client";

import React, { useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, ArrowUpRight } from "lucide-react";
import { BUSINESS_INFO } from "@/data/kalarikkal";
import { GoldLeafOrnament } from "./GoldLeafOrnament";

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Our Services" },
  { href: "/team", label: "Our Team" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact Us" },
];

const MAIN_SERVICES = [
  "Ayurvedic Therapy",
  "Ayurvedic Neuro-Muscular Therapy",
  "Marma Therapy",
  "Bone Alignment Therapy",
  "Fitness Consultant & Trainer",
  "Mental Wellness Counselling",
  "Yoga & Meditation",
];

export function Footer() {
  const currentYear = useSyncExternalStore(
    () => () => {},
    () => new Date().getFullYear(),
    () => 2026
  );

  return (
    <footer className="bg-[#164A32] text-white border-t border-[#C5A46D]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3.5 group">
              <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-[#C5A46D]/80 shrink-0 bg-white">
                <Image
                  src="/images/logo.jpg"
                  alt="Kalarikkal Circular Logo"
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div>
                <span className="font-serif text-2xl font-semibold tracking-tight text-white block leading-none">
                  Kalarikkal
                </span>
                <span className="text-xs uppercase tracking-[0.16em] text-[#C5A46D] mt-1 block">
                  Wellness &amp; Therapy
                </span>
              </div>
            </Link>

            <p className="text-sm text-white/80 leading-relaxed max-w-sm">
              Bringing together traditional Ayurvedic wellness practices, therapeutic body
              care, fitness guidance, and mental wellness counselling in Calicut.
            </p>

            <div className="inline-flex items-center gap-2.5 pt-1 border-t border-white/15">
              <GoldLeafOrnament className="w-5 h-5 shrink-0" />
              <p className="text-xs sm:text-sm font-medium text-[#C5A46D] tracking-wide">
                {BUSINESS_INFO.tagline}
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-lg font-semibold text-white mb-4 pb-2 border-b border-[#C5A46D]/30">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/80 hover:text-[#C5A46D] transition-colors inline-flex items-center gap-1"
                  >
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Main Services */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-lg font-semibold text-white mb-4 pb-2 border-b border-[#C5A46D]/30">
              Main Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {MAIN_SERVICES.map((service) => (
                <li key={service}>
                  <Link
                    href="/services"
                    className="text-white/80 hover:text-[#C5A46D] transition-colors"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Address & Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-lg font-semibold text-white mb-4 pb-2 border-b border-[#C5A46D]/30">
              Visit &amp; Contact
            </h3>

            <div className="flex items-start gap-3 text-sm text-white/85">
              <MapPin className="w-4 h-4 text-[#C5A46D] shrink-0 mt-1" aria-hidden="true" />
              <address className="not-italic leading-relaxed">
                {BUSINESS_INFO.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>

            <div className="flex items-center gap-3 text-sm">
              <Phone className="w-4 h-4 text-[#C5A46D] shrink-0" aria-hidden="true" />
              <a
                href={BUSINESS_INFO.phoneHref}
                className="text-white font-medium hover:text-[#C5A46D] transition-colors"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>

            <div className="pt-2">
              <a
                href={BUSINESS_INFO.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C5A46D] hover:text-white transition-colors border border-[#C5A46D]/40 rounded-full px-4 py-2"
              >
                <span>Get Directions</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/15 bg-[#0F3624]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/75 pb-20 sm:pb-5">
          <p>
            &copy; {currentYear} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p className="text-[#C5A46D]/90">{BUSINESS_INFO.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
