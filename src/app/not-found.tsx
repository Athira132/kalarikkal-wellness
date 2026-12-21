import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { GoldLeafOrnament } from "@/components/GoldLeafOrnament";

export default function NotFound() {
  return (
    <section className="py-24 sm:py-32 bg-white">
      <div className="max-w-xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#EAF2E8] border border-[#C5A46D]/40">
          <GoldLeafOrnament className="w-7 h-7" />
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#164A32]">
          Page Not Found
        </h1>
        <p className="text-base text-[#4A5A50] leading-relaxed">
          The page you are looking for could not be found. Return to Kalarikkal to
          explore our Ayurvedic therapy, fitness, and wellness services in Calicut.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#164A32] hover:bg-[#0F3624] text-white text-sm font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#EAF2E8] hover:bg-[#164A32] text-[#164A32] hover:text-white text-sm font-medium transition-colors border border-[#C5A46D]/50"
          >
            <span>Explore Our Ayurvedic Services</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
