import type { Metadata } from "next";
import { GALLERY_IMAGES, SITE_URL } from "@/data/kalarikkal";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { GalleryGrid } from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore photographs of Kalarikkal Wellness & Therapy Centre in Calicut, showcasing our calm spaces and traditional Ayurvedic wellness environment.",
  alternates: {
    canonical: `${SITE_URL}/gallery`,
  },
};

export default function GalleryPage() {
  return (
    <div className="bg-white">
      <PageHeroBanner
        eyebrow="Inside Kalarikkal"
        title="Gallery"
        image="/images/sections/hero-gallery.jpg"
        imageAlt="Natural Ayurvedic wellness ambience at Kalarikkal"
      />

      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <GalleryGrid images={GALLERY_IMAGES} />
        </div>
      </section>
    </div>
  );
}
