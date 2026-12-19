import type { Metadata } from "next";
import { GALLERY_IMAGES, SITE_URL } from "@/data/kalarikkal";
import { SectionHeading } from "@/components/GoldLeafOrnament";
import { GalleryGrid } from "@/components/GalleryGrid";
import { Reveal } from "@/components/MotionPrimitives";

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
      <section className="py-14 sm:py-20 bg-[#EAF2E8]/60 border-b border-[#C5A46D]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              as="h1"
              eyebrow="Gallery"
              title="Our Wellness Space"
              subtitle="Photographs from Kalarikkal Wellness & Therapy Centre in Calicut."
            />
          </Reveal>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <GalleryGrid images={GALLERY_IMAGES} />
        </div>
      </section>
    </div>
  );
}
