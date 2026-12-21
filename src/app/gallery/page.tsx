import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GALLERY_IMAGES, SITE_URL } from "@/data/kalarikkal";
import { getBreadcrumbJsonLd } from "@/lib/schema";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { GalleryGrid } from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: {
    absolute: "Wellness Centre Gallery | Kalarikkal Calicut",
  },
  description:
    "Explore photographs from Kalarikkal showcasing its wellness environment and professional activities in Nellikode, Calicut.",
  alternates: {
    canonical: `${SITE_URL}/gallery`,
  },
  openGraph: {
    title: "Wellness Centre Gallery | Kalarikkal Calicut",
    description:
      "Explore photographs from Kalarikkal showcasing its wellness environment and professional activities in Nellikode, Calicut.",
    url: `${SITE_URL}/gallery`,
  },
};

export default function GalleryPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Gallery", path: "/gallery" },
  ]);

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHeroBanner
        eyebrow="Inside Kalarikkal"
        title="Kalarikkal Gallery"
        image="/images/sections/hero-gallery.jpg"
        imageAlt="Natural Ayurvedic wellness ambience at Kalarikkal in Nellikode, Calicut"
      />

      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <GalleryGrid images={GALLERY_IMAGES} />

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#EAF2E8] hover:bg-[#164A32] text-[#164A32] hover:text-white text-sm font-medium transition-colors border border-[#C5A46D]/50"
            >
              <span>Learn More About Our Wellness Services</span>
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
      </section>
    </div>
  );
}
