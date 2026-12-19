import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";
import { SERVICES, BUSINESS_INFO, SITE_URL } from "@/data/kalarikkal";
import { SectionHeading } from "@/components/GoldLeafOrnament";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore physical wellness, Ayurvedic therapies, Marma therapy, Ayurvedic neuro-muscular therapy, bone alignment, fitness consultation, yoga, meditation, and mental wellness counselling at Kalarikkal in Calicut.",
  alternates: {
    canonical: `${SITE_URL}/services`,
  },
};

export default function ServicesPage() {
  const physicalServices = SERVICES.filter((s) => s.category === "physical");
  const mentalServices = SERVICES.filter((s) => s.category === "mental");

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="py-14 sm:py-20 bg-[#EAF2E8]/60 border-b border-[#C5A46D]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              as="h1"
              eyebrow="Our Services"
              title="Holistic Therapies & Wellness Care"
              subtitle="Comprehensive physical wellness, traditional Ayurvedic therapies, and mental wellness counselling available at Kalarikkal."
            />
          </Reveal>
        </div>
      </section>

      {/* Physical Wellness & Ayurvedic Therapies */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Body & Movement"
              title="Physical Wellness & Ayurvedic Therapies"
              align="left"
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {physicalServices.map((service, idx) => (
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

      {/* Mental Wellness & Counselling */}
      <section className="py-16 sm:py-20 bg-[#EAF2E8]/55 border-t border-[#C5A46D]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Mind & Emotional Balance"
              title="Mental Wellness & Counselling"
              align="left"
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {mentalServices.map((service, idx) => (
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

          {/* Respectful Wellness Note */}
          <Reveal>
            <div className="mt-14 rounded-2xl bg-white p-6 sm:p-8 border border-[#C5A46D]/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-sm text-[#4A5A50] leading-relaxed">
                  Our wellness therapies, fitness guidance, and counselling sessions are
                  designed to support general physical comfort, relaxation, and mental
                  well-being, and are not a substitute for emergency or specialized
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
                  <span>Visit Us</span>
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
