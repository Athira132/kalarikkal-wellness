import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { OBJECTIVES, SITE_URL } from "@/data/kalarikkal";
import { getBreadcrumbJsonLd } from "@/lib/schema";
import { SectionHeading } from "@/components/GoldLeafOrnament";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: {
    absolute: "About Kalarikkal | Holistic Wellness Centre in Kozhikode",
  },
  description:
    "Learn about Kalarikkal's approach to traditional Ayurvedic therapy, physical wellness, therapeutic fitness and mental well-being in Kozhikode.",
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    title: "About Kalarikkal | Holistic Wellness Centre in Kozhikode",
    description:
      "Learn about Kalarikkal's approach to traditional Ayurvedic therapy, physical wellness, therapeutic fitness and mental well-being in Kozhikode.",
    url: `${SITE_URL}/about`,
  },
};

export default function AboutPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
  ]);

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {/* Hero Banner */}
      <PageHeroBanner
        eyebrow="Kalarikkal"
        title="About Kalarikkal"
        image="/images/sections/hero-about.jpg"
        imageAlt="Traditional Ayurvedic wellness and natural surroundings at Kalarikkal"
      />

      {/* Introduction & Philosophy */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <SectionHeading
                eyebrow="Our Philosophy"
                title="Traditional Wisdom & Personalized Care"
                align="left"
              />
              <div className="space-y-4 text-base text-[#4A5A50] leading-relaxed">
                <p>
                  Kalarikkal is a holistic wellness centre in Potammal, Nellikode,
                  Calicut, rooted in traditional Ayurvedic wellness practices,
                  therapeutic body care, and mindful living.
                </p>
                <p>
                  We believe true well-being brings together both physical comfort and
                  mental balance. Our approach in Kozhikode combines traditional Ayurvedic
                  therapies, neuro-muscular and bone alignment techniques, therapeutic
                  fitness training, and supportive psychological counselling.
                </p>
                <p>
                  Every individual has unique physical and emotional needs. At Kalarikkal,
                  sessions are thoughtfully guided with personal attention, calm
                  surroundings, and a respectful focus on sustainable everyday well-being.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#C5A46D]/40 shadow-sm">
                <Image
                  src="/images/sections/about-wellness.jpg"
                  alt="Traditional Ayurvedic wellness herbs and brass oil vessel at Kalarikkal"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-16 sm:py-20 bg-[#164A32] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <SectionHeading
              eyebrow="Purpose"
              title="Our Vision"
              light
            />
            <p className="mt-6 font-serif text-2xl sm:text-3xl text-[#EAF2E8] leading-relaxed">
              &ldquo;To contribute to holistic health and wellness by integrating
              traditional Ayurvedic knowledge, therapeutic practices, functional fitness
              and personalized care.&rdquo;
            </p>
          </Reveal>
        </div>
      </section>

      {/* Therapeutic Objectives */}
      <section className="py-16 sm:py-24 bg-[#EAF2E8]/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="What Guides Our Practice"
              title="Our Objectives"
              subtitle="Focused on supporting physical comfort, movement, relaxation, and overall quality of life."
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {OBJECTIVES.map((objective, idx) => (
              <Reveal key={objective} delay={idx * 0.05}>
                <div className="h-full bg-white rounded-xl p-5 border border-[#C5A46D]/35 shadow-xs flex items-start gap-3.5">
                  <CheckCircle2
                    className="w-5 h-5 text-[#164A32] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="text-sm sm:text-base text-[#1A2A21] font-medium leading-relaxed">
                    {objective}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#164A32] hover:bg-[#0F3624] text-white font-medium text-sm sm:text-base transition-colors border border-[#C5A46D]/40"
            >
              <span>Explore Our Ayurvedic Services</span>
              <ArrowRight className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-[#164A32] text-[#164A32] hover:text-white font-medium text-sm sm:text-base transition-colors border border-[#C5A46D]/60"
            >
              <span>Contact Kalarikkal</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
