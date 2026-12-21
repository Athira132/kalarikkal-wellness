import { BUSINESS_INFO, SERVICES, SITE_URL, TEAM_MEMBERS } from "@/data/kalarikkal";

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function getGlobalJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "Organization"],
        "@id": ORGANIZATION_ID,
        name: BUSINESS_INFO.name,
        alternateName: BUSINESS_INFO.fullName,
        description:
          "Traditional Ayurvedic therapy, Marma therapy, Ayurvedic neuro-muscular therapy, bone alignment, fitness consultation, yoga, meditation and mental wellness counselling in Potammal, Nellikode, Calicut, Kozhikode.",
        url: SITE_URL,
        logo: `${SITE_URL}/images/logo.jpg`,
        image: `${SITE_URL}/images/sections/hero-ayurveda.jpg`,
        telephone: BUSINESS_INFO.phoneDisplay,
        sameAs: [BUSINESS_INFO.digitalCardUrl],
        address: {
          "@type": "PostalAddress",
          streetAddress: "Potammal, Kattukulangara, Nellikode P.O.",
          addressLocality: "Calicut",
          addressRegion: "Kerala",
          postalCode: "673016",
          addressCountry: "IN",
        },
        areaServed: [
          { "@type": "City", name: "Calicut" },
          { "@type": "City", name: "Kozhikode" },
          { "@type": "Place", name: "Potammal" },
          { "@type": "Place", name: "Nellikode" },
          { "@type": "AdministrativeArea", name: "Kerala" },
        ],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: BUSINESS_INFO.name,
        publisher: { "@id": ORGANIZATION_ID },
        inLanguage: "en-IN",
      },
    ],
  };
}

export function getBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function getServicesJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Kalarikkal Wellness & Therapy Services",
    itemListElement: SERVICES.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.description,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "City", name: "Calicut" },
        url: `${SITE_URL}/services#${service.category}`,
      },
    })),
  };
}

export function getTeamJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": TEAM_MEMBERS.map((member) => ({
      "@type": "Person",
      "@id": `${SITE_URL}/team#${member.id}`,
      name: member.name,
      jobTitle: member.designation,
      description: member.detailedBio,
      worksFor: { "@id": ORGANIZATION_ID },
      ...(member.photo ? { image: `${SITE_URL}${member.photo}` } : {}),
    })),
  };
}
