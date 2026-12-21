import type { Metadata } from "next";
import { MapPin, Phone, MessageCircle, Navigation, CreditCard } from "lucide-react";
import { BUSINESS_INFO, SITE_URL } from "@/data/kalarikkal";
import { getBreadcrumbJsonLd } from "@/lib/schema";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: {
    absolute: "Contact Kalarikkal | Potammal, Nellikode, Calicut",
  },
  description:
    "Contact Kalarikkal in Potammal, Nellikode, Calicut for Ayurvedic therapy, fitness and wellness enquiries. Call +91 97472 46344.",
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    title: "Contact Kalarikkal | Potammal, Nellikode, Calicut",
    description:
      "Contact Kalarikkal in Potammal, Nellikode, Calicut for Ayurvedic therapy, fitness and wellness enquiries. Call +91 97472 46344.",
    url: `${SITE_URL}/contact`,
  },
};

export default function ContactPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact Us", path: "/contact" },
  ]);

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {/* Hero Banner */}
      <PageHeroBanner
        eyebrow="Visit Us in Potammal, Nellikode"
        title="Contact Kalarikkal"
        image="/images/sections/hero-contact.jpg"
        imageAlt="Welcoming wellness centre atmosphere at Kalarikkal Calicut"
      />

      {/* Contact Details + Map */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            {/* Contact Info Card */}
            <Reveal className="lg:col-span-5">
              <div className="h-full bg-[#EAF2E8]/60 rounded-3xl p-8 sm:p-10 border border-[#C5A46D]/45 flex flex-col justify-between space-y-8">
                <div className="space-y-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A46D]">
                      Wellness Centre
                    </p>
                    <h2 className="font-serif text-3xl font-semibold text-[#164A32] mt-1">
                      {BUSINESS_INFO.name}
                    </h2>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center shrink-0 border border-[#C5A46D]/40">
                      <MapPin className="w-5 h-5 text-[#164A32]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-[#164A32]">
                        Address
                      </h3>
                      <address className="not-italic text-sm sm:text-base text-[#4A5A50] leading-relaxed mt-1">
                        {BUSINESS_INFO.addressLines.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </address>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center shrink-0 border border-[#C5A46D]/40">
                      <Phone className="w-5 h-5 text-[#164A32]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-[#164A32]">
                        Phone
                      </h3>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="text-base sm:text-lg font-semibold text-[#164A32] hover:text-[#C5A46D] transition-colors mt-1 inline-block"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3 pt-4 border-t border-[#C5A46D]/30">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#164A32] hover:bg-[#0F3624] text-white font-medium text-sm sm:text-base transition-colors shadow-xs"
                  >
                    <Phone className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
                    <span>Call Now: {BUSINESS_INFO.phoneDisplay}</span>
                  </a>

                  <a
                    href={BUSINESS_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5b] text-white font-medium text-sm sm:text-base transition-colors shadow-xs"
                  >
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                    <span>Message on WhatsApp</span>
                  </a>

                  <a
                    href={BUSINESS_INFO.mapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-white hover:bg-[#164A32] text-[#164A32] hover:text-white font-medium text-sm sm:text-base transition-colors border border-[#C5A46D]/60"
                  >
                    <Navigation className="w-4 h-4" aria-hidden="true" />
                    <span>Get Directions</span>
                  </a>

                  <a
                    href={BUSINESS_INFO.digitalCardUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#164A32]/5 hover:bg-[#164A32] text-[#164A32] hover:text-white font-medium text-sm sm:text-base transition-colors border border-[#C5A46D]"
                  >
                    <CreditCard className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
                    <span>View Digital Business Card</span>
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Google Maps Location Section */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="h-full min-h-[380px] sm:min-h-[460px] rounded-3xl overflow-hidden border border-[#C5A46D]/45 shadow-xs bg-[#EAF2E8] flex flex-col">
                <iframe
                  title="Kalarikkal Wellness Centre Location in Calicut"
                  src={BUSINESS_INFO.mapsEmbedUrl}
                  className="w-full flex-1 min-h-[380px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
