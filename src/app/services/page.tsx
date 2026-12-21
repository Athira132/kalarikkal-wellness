import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Phone, ArrowRight, GraduationCap } from "lucide-react";
import {
  SERVICES,
  SERVICE_CATEGORIES,
  BUSINESS_INFO,
  SITE_URL,
} from "@/data/kalarikkal";
import { getBreadcrumbJsonLd, getServicesJsonLd } from "@/lib/schema";
import { SectionHeading } from "@/components/GoldLeafOrnament";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: {
    absolute: "Marma Therapy & Ayurvedic Services in Calicut | Kalarikkal",
  },
  description:
    "Explore Marma therapy, Ayurvedic neuro-muscular therapy, bone alignment, Panchakarma, fitness training and counselling at Kalarikkal, Calicut.",
  alternates: {
    canonical: `${SITE_URL}/services`,
  },
  openGraph: {
    title: "Marma Therapy & Ayurvedic Services in Calicut | Kalarikkal",
    description:
      "Explore Marma therapy, Ayurvedic neuro-muscular therapy, bone alignment, Panchakarma, fitness training and counselling at Kalarikkal, Calicut.",
    url: `${SITE_URL}/services`,
  },
};

export default function ServicesPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Our Services", path: "/services" },
  ]);
  const servicesJsonLd = getServicesJsonLd();

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />

      {/* Hero Banner */}
      <PageHeroBanner
        eyebrow="Holistic Care in Calicut"
        title="Ayurvedic Therapy & Wellness Services in Calicut"
        image="/images/sections/hero-services.jpg"
        imageAlt="Ayurvedic therapy and physical wellness space at Kalarikkal Calicut"
      />

      {/* Quick Anchor Navigation */}
      <nav
        aria-label="Service Categories"
        className="bg-[#EAF2E8]/60 border-b border-[#C5A46D]/25"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center gap-2.5">
          {SERVICE_CATEGORIES.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              className="px-4 py-1.5 rounded-full bg-white hover:bg-[#164A32] text-[#164A32] hover:text-white text-xs sm:text-sm font-medium border border-[#C5A46D]/40 transition-colors"
            >
              {cat.shortLabel}
            </a>
          ))}
          <a
            href="#wellness-training"
            className="px-4 py-1.5 rounded-full bg-white hover:bg-[#164A32] text-[#164A32] hover:text-white text-xs sm:text-sm font-medium border border-[#C5A46D]/40 transition-colors"
          >
            Wellness Training
          </a>
        </div>
      </nav>

      {/* Service Categories */}
      {SERVICE_CATEGORIES.map((cat, catIdx) => {
        const items = SERVICES.filter((s) => s.category === cat.id);
        const isTinted = catIdx % 2 === 1;

        return (
          <section
            key={cat.id}
            id={cat.id}
            className={`py-14 sm:py-20 scroll-mt-24 ${
              isTinted ? "bg-[#EAF2E8]/55 border-y border-[#C5A46D]/20" : "bg-white"
            }`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Reveal>
                <SectionHeading
                  eyebrow={cat.eyebrow}
                  title={cat.title}
                  align="left"
                />
              </Reveal>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                {items.map((service, idx) => (
                  <Reveal key={service.id} delay={idx * 0.04}>
                    <article className="group h-full bg-white rounded-2xl overflow-hidden border border-[#EAF2E8] hover:border-[#C5A46D]/60 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col">
                      <div className="relative aspect-[4/3] overflow-hidden bg-[#EAF2E8]">
                        <Image
                          src={service.image}
                          alt={service.imageAlt}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-6 flex-1 flex flex-col">
                        <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#164A32]">
                          {service.title}
                        </h3>
                        <p className="mt-3 text-sm sm:text-base text-[#4A5A50] leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* Professional Wellness Training */}
      <section
        id="wellness-training"
        className="py-14 sm:py-20 bg-[#EAF2E8]/55 border-t border-[#C5A46D]/25 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal>
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#C5A46D]/45 shadow-xs flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="space-y-4 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A46D]">
                  <GraduationCap className="w-4 h-4 text-[#164A32]" aria-hidden="true" />
                  <span>Training &amp; Guidance</span>
                </div>
                <h2 className="font-serif text-3xl font-semibold text-[#164A32]">
                  Professional Wellness Training
                </h2>
                <p className="text-sm sm:text-base text-[#4A5A50] leading-relaxed">
                  Kalarikkal also offers Ayurvedic therapy training in Kerala and Marma
                  therapy training in Kerala alongside structured guidance in body
                  alignment and fitness practices at our centre in Nellikode, Calicut.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/team"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#EAF2E8] hover:bg-[#164A32] text-[#164A32] hover:text-white text-sm font-medium transition-colors border border-[#C5A46D]/40"
                >
                  <span>Meet Our Wellness Professionals</span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#164A32] hover:bg-[#0F3624] text-white text-sm font-medium transition-colors"
                >
                  <span>Contact Kalarikkal</span>
                  <ArrowRight className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Respectful Wellness Note */}
          <Reveal>
            <div className="rounded-2xl bg-white p-6 sm:p-8 border border-[#C5A46D]/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-sm text-[#4A5A50] leading-relaxed">
                  Our wellness therapies, fitness guidance, and counselling sessions in
                  Calicut are designed to support general physical comfort, relaxation, and
                  mental well-being, and are not a substitute for emergency or specialized
                  medical care.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#164A32] hover:bg-[#0F3624] text-white text-sm font-medium transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-[#EAF2E8] hover:bg-[#164A32] text-[#164A32] hover:text-white text-sm font-medium transition-colors"
                >
                  <span>Contact Kalarikkal</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
