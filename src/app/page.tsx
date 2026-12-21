import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Phone, MapPin, Award, User } from "lucide-react";
import {
  BUSINESS_INFO,
  SERVICES,
  TEAM_MEMBERS,
  GALLERY_IMAGES,
  SITE_URL,
} from "@/data/kalarikkal";
import { GoldLeafOrnament, SectionHeading } from "@/components/GoldLeafOrnament";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: {
    absolute: "Ayurvedic Therapy & Wellness Centre in Calicut | Kalarikkal",
  },
  description:
    "Discover Ayurvedic therapy, Marma therapy, bone alignment, fitness training and mental wellness counselling at Kalarikkal in Nellikode, Calicut.",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "Ayurvedic Therapy & Wellness Centre in Calicut | Kalarikkal",
    description:
      "Discover Ayurvedic therapy, Marma therapy, bone alignment, fitness training and mental wellness counselling at Kalarikkal in Nellikode, Calicut.",
    url: SITE_URL,
  },
};

export default function HomePage() {
  const featuredServices = SERVICES.filter((s) => s.featured);
  const previewGallery = GALLERY_IMAGES.slice(0, 4);

  return (
    <div className="bg-white">
      {/* 1. Hero Section */}
      <section className="relative w-full min-h-[520px] sm:min-h-[75vh] lg:min-h-[87vh] flex items-center overflow-hidden">
        <Image
          src="/images/sections/hero-ayurveda.jpg"
          alt="Peaceful traditional Ayurvedic wellness sanctuary at Kalarikkal Calicut"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Subtle directional overlay behind text only — keeps natural light & greenery visible */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0F3624]/85 via-[#164A32]/55 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 w-full">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-[#C5A46D]/50 text-[#EAF2E8] text-xs font-medium tracking-wider uppercase mb-6">
              <GoldLeafOrnament className="w-4 h-4" />
              <span>Calicut, Kerala</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.1] tracking-tight">
              Ayurvedic Therapy &amp; Holistic Wellness in Calicut
            </h1>

            <p className="mt-6 text-base sm:text-lg text-white/90 leading-relaxed max-w-xl">
              Discover a balanced approach to physical and mental well-being through
              traditional Ayurvedic therapies, Marma therapy, therapeutic fitness and
              personalized wellness care in Potammal, Nellikode, Kozhikode.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#164A32] hover:bg-[#0F3624] text-white font-medium text-sm sm:text-base transition-colors border border-[#C5A46D]/60 shadow-md"
              >
                <span>Explore Our Ayurvedic Services</span>
                <ArrowRight className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/95 hover:bg-white text-[#164A32] font-medium text-sm sm:text-base transition-colors shadow-md"
              >
                <span>Contact Kalarikkal</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. About Kalarikkal */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-6">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#C5A46D]/40 shadow-sm">
                <Image
                  src="/images/sections/about-wellness.jpg"
                  alt="Traditional Ayurvedic herbs, brass oil vessel, and wellness care at Kalarikkal"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 space-y-6">
              <SectionHeading
                eyebrow="About Kalarikkal"
                title="A Holistic Approach to Better Living"
                align="left"
              />
              <p className="text-base sm:text-lg text-[#4A5A50] leading-relaxed">
                Located in Potammal, Nellikode, Calicut, Kalarikkal brings together
                traditional Ayurvedic wellness practices, therapeutic body care, fitness
                guidance and mental wellness counselling to support a healthier and more
                balanced lifestyle across Kozhikode.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#EAF2E8] hover:bg-[#164A32] text-[#164A32] hover:text-white font-medium text-sm transition-colors border border-[#C5A46D]/50"
                >
                  <span>Read More About Kalarikkal</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Experience Highlight */}
      <section className="py-12 sm:py-16 bg-[#EAF2E8] border-y border-[#C5A46D]/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="bg-white rounded-2xl px-6 py-8 sm:px-10 sm:py-10 border border-[#C5A46D]/50 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
              <div className="flex flex-col sm:flex-row items-center gap-5">
                <div className="w-16 h-16 rounded-full bg-[#164A32] flex items-center justify-center shrink-0 border-2 border-[#C5A46D]">
                  <Award className="w-8 h-8 text-[#C5A46D]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A46D]">
                    Dedicated Traditional Practice
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#164A32] mt-1">
                    28 Years of Traditional Experience
                  </h2>
                  <p className="text-sm sm:text-base text-[#4A5A50] mt-1.5">
                    Attributed to <strong className="text-[#164A32] font-semibold">Renjith P.N.</strong>{" "}
                    — Ayurvedic Neuro-Muscular &amp; Marma Therapy Professional and Fitness Consultant
                  </p>
                </div>
              </div>

              <Link
                href="/team"
                className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#164A32] text-white text-sm font-medium hover:bg-[#0F3624] transition-colors border border-[#C5A46D]/40"
              >
                <span>View Profile</span>
                <ArrowRight className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Our Services Preview */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Our Services"
              title="Traditional Care & Holistic Wellness"
              subtitle="Thoughtfully structured physical therapies, fitness guidance, and mental wellness counselling tailored to individual needs."
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredServices.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 0.06}>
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
                    <h3 className="font-serif text-xl font-semibold text-[#164A32]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#4A5A50] leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#164A32] hover:bg-[#0F3624] text-white font-medium text-sm sm:text-base transition-colors border border-[#C5A46D]/40"
            >
              <span>Explore Our Ayurvedic Services</span>
              <ArrowRight className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Meet Our Professionals */}
      <section className="py-16 sm:py-24 bg-[#EAF2E8]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Our Team"
              title="Meet Our Professionals"
              subtitle="Experienced practitioners committed to traditional Ayurvedic care, therapeutic fitness, and mental well-being."
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM_MEMBERS.map((member, idx) => (
              <Reveal key={member.id} delay={idx * 0.08}>
                <article className="h-full bg-white rounded-2xl overflow-hidden border border-[#C5A46D]/35 shadow-xs flex flex-col">
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#F7FAF6] p-3">
                    {member.photo ? (
                      <Image
                        src={member.photo}
                        alt={member.photoAlt ?? member.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-contain p-2"
                      />
                    ) : (
                      <div className="w-full h-full rounded-xl border border-dashed border-[#C5A46D]/50 bg-[#EAF2E8]/45 flex items-center justify-center p-4">
                        <div className="w-16 h-16 rounded-full bg-white border border-[#C5A46D]/40 flex items-center justify-center shadow-xs">
                          <User className="w-8 h-8 text-[#164A32]/50" aria-hidden="true" />
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="font-serif text-2xl font-semibold text-[#164A32]">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#C5A46D]">
                      {member.qualifications.join(" | ")}
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-[#164A32]/90">
                      {member.designation}
                    </p>
                    <p className="mt-3 text-sm text-[#4A5A50] leading-relaxed flex-1">
                      {member.shortBio}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/team"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-[#164A32] text-[#164A32] hover:text-white font-medium text-sm transition-colors border border-[#C5A46D]/60"
            >
              <span>Meet Our Wellness Professionals</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Gallery Preview */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Gallery"
              title="Inside Kalarikkal"
              subtitle="A glimpse into our serene wellness spaces and traditional care environment in Calicut."
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {previewGallery.map((img, idx) => (
              <Reveal key={img.id} delay={idx * 0.06}>
                <Link
                  href="/gallery"
                  className="group block relative aspect-square rounded-2xl overflow-hidden border border-[#EAF2E8] hover:border-[#C5A46D]/60 shadow-xs"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#EAF2E8] hover:bg-[#164A32] text-[#164A32] hover:text-white font-medium text-sm sm:text-base transition-colors border border-[#C5A46D]/50"
            >
              <span>View Gallery</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Contact CTA */}
      <section className="py-16 sm:py-20 bg-[#164A32] text-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <Reveal>
            <SectionHeading
              eyebrow="Visit Kalarikkal"
              title="Begin Your Wellness Journey"
              light
            />
            <div className="mt-6 flex items-center justify-center gap-2.5 text-white/90 text-sm sm:text-base">
              <MapPin className="w-5 h-5 text-[#C5A46D] shrink-0" aria-hidden="true" />
              <p>{BUSINESS_INFO.fullAddress}</p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-[#164A32] hover:bg-[#EAF2E8] font-semibold text-sm sm:text-base transition-colors shadow-md"
              >
                <Phone className="w-4 h-4 text-[#164A32]" aria-hidden="true" />
                <span>Call Now: {BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-transparent hover:bg-white/10 text-white font-medium text-sm sm:text-base transition-colors border border-[#C5A46D]/70"
              >
                <span>Contact Kalarikkal</span>
                <ArrowRight className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
