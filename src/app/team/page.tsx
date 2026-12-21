import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Award, CheckCircle2, Quote, GraduationCap, User, ArrowRight } from "lucide-react";
import { TEAM_MEMBERS, SITE_URL } from "@/data/kalarikkal";
import { getBreadcrumbJsonLd, getTeamJsonLd } from "@/lib/schema";
import { SectionHeading } from "@/components/GoldLeafOrnament";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: {
    absolute: "Our Wellness Professionals in Calicut | Kalarikkal",
  },
  description:
    "Meet Renjith P.N., Dr. Narayana Prakash and Mini K., the professionals at Kalarikkal, offering Ayurvedic wellness, fitness and counselling services.",
  alternates: {
    canonical: `${SITE_URL}/team`,
  },
  openGraph: {
    title: "Our Wellness Professionals in Calicut | Kalarikkal",
    description:
      "Meet Renjith P.N., Dr. Narayana Prakash and Mini K., the professionals at Kalarikkal, offering Ayurvedic wellness, fitness and counselling services.",
    url: `${SITE_URL}/team`,
  },
};

export default function TeamPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Our Team", path: "/team" },
  ]);
  const teamJsonLd = getTeamJsonLd();

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(teamJsonLd) }}
      />
      {/* Hero Banner */}
      <PageHeroBanner
        eyebrow="Practitioners in Calicut"
        title="Meet Our Wellness Professionals"
        image="/images/sections/hero-team.jpg"
        imageAlt="Professional and peaceful wellness environment at Kalarikkal Calicut"
      />

      {/* Detailed Team Profiles */}
      <section className="py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
          {TEAM_MEMBERS.map((member, idx) => (
            <Reveal key={member.id} delay={idx * 0.05}>
              <article className="bg-white rounded-3xl overflow-hidden border border-[#C5A46D]/40 shadow-sm">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Consistent Photograph Container — uncropped with object-contain */}
                  <div className="lg:col-span-5 bg-[#EAF2E8] flex items-center justify-center p-6 sm:p-8">
                    <div className="relative w-full max-w-[340px] aspect-[4/5] rounded-2xl overflow-hidden border-2 border-[#C5A46D]/60 shadow-sm bg-white p-2">
                      {member.photo ? (
                        <Image
                          src={member.photo}
                          alt={member.photoAlt ?? member.name}
                          fill
                          sizes="(max-width: 1024px) 340px, 340px"
                          className="object-contain p-2"
                        />
                      ) : (
                        <div className="w-full h-full rounded-xl border border-dashed border-[#C5A46D]/50 bg-[#EAF2E8]/45 flex items-center justify-center p-6">
                          <div className="w-20 h-20 rounded-full bg-white border border-[#C5A46D]/40 flex items-center justify-center shadow-xs">
                            <User className="w-10 h-10 text-[#164A32]/50" aria-hidden="true" />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Profile Details */}
                  <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center space-y-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        {member.qualifications.map((q) => (
                          <span
                            key={q}
                            className="inline-block px-3 py-1 rounded-full bg-[#EAF2E8] text-[#164A32] text-xs font-semibold tracking-wide border border-[#C5A46D]/30"
                          >
                            {q}
                          </span>
                        ))}
                      </div>

                      <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#164A32]">
                        {member.name}
                      </h2>

                      <p className="mt-1.5 text-base font-medium text-[#164A32]/90">
                        {member.designation}
                      </p>
                      {member.subRole && (
                        <p className="text-sm text-[#4A5A50] mt-0.5">{member.subRole}</p>
                      )}
                    </div>

                    {(member.experience || member.registrationNo) && (
                      <div className="flex flex-wrap gap-3">
                        {member.experience && (
                          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#164A32] text-white text-xs sm:text-sm font-medium border border-[#C5A46D]/50">
                            <Award className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
                            <span>{member.experience}</span>
                          </div>
                        )}
                        {member.registrationNo && (
                          <div className="inline-flex items-center px-4 py-2 rounded-xl bg-[#EAF2E8] text-[#164A32] text-xs sm:text-sm font-medium border border-[#C5A46D]/40">
                            Registration No.: {member.registrationNo}
                          </div>
                        )}
                      </div>
                    )}

                    <p className="text-base text-[#4A5A50] leading-relaxed">
                      {member.detailedBio}
                    </p>

                    {member.specializations && (
                      <div className="pt-2">
                        <h3 className="font-serif text-lg font-semibold text-[#164A32] mb-3">
                          Areas of Specialization
                        </h3>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {member.specializations.map((spec) => (
                            <li
                              key={spec}
                              className="flex items-start gap-2 text-sm text-[#37473D]"
                            >
                              <CheckCircle2
                                className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{spec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {member.quote && (
                      <blockquote className="mt-2 pt-4 border-t border-[#EAF2E8] flex items-start gap-3">
                        <Quote
                          className="w-5 h-5 text-[#C5A46D] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <p className="font-serif text-xl italic text-[#164A32]">
                          &ldquo;{member.quote}&rdquo;
                        </p>
                      </blockquote>
                    )}

                    {member.serviceAnchor && (
                      <div className="pt-2">
                        <Link
                          href={member.serviceAnchor}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#164A32] hover:text-[#C5A46D] transition-colors"
                        >
                          <span>Learn More About Our Wellness Services</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Professional Training & Certification Programs */}
      <section className="py-16 sm:py-20 bg-[#EAF2E8]/70 border-t border-[#C5A46D]/25">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#C5A46D]/45 shadow-xs text-center space-y-5">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#EAF2E8] flex items-center justify-center border border-[#C5A46D]/50">
                <GraduationCap className="w-7 h-7 text-[#164A32]" aria-hidden="true" />
              </div>

              <SectionHeading
                eyebrow="Knowledge & Practice"
                title="Training & Certification Programs"
              />

              <p className="text-base text-[#4A5A50] leading-relaxed max-w-2xl mx-auto">
                Alongside client care, Kalarikkal offers structured professional training
                and certification programs in fitness, traditional Ayurvedic therapy, body
                alignment, and holistic wellness practices, guided by practical experience
                and traditional principles.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
