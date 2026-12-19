import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StickyContactButtons } from "@/components/StickyContactButtons";
import { BUSINESS_INFO, SITE_URL } from "@/data/kalarikkal";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Kalarikkal | Ayurvedic Wellness & Therapy Centre in Calicut",
    template: "%s | Kalarikkal Wellness Centre, Calicut",
  },
  description:
    "Kalarikkal is a traditional Ayurvedic wellness centre in Calicut offering Marma therapy, Ayurvedic neuro-muscular therapy, bone alignment, fitness consultation, yoga, meditation, and mental wellness counselling.",
  keywords: [
    "Ayurvedic wellness centre in Calicut",
    "Marma therapy in Kozhikode",
    "Ayurvedic neuro-muscular therapy in Calicut",
    "Fitness consultant in Calicut",
    "Bone alignment therapy in Kozhikode",
    "Mental wellness counselling in Calicut",
    "Yoga and meditation in Kozhikode",
    "Kalarikkal wellness centre",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Kalarikkal",
    title: "Kalarikkal | Traditional Wisdom. Holistic Wellness.",
    description:
      "Traditional Ayurvedic therapies, neuro-muscular care, bone alignment, fitness guidance, and mental wellness counselling in Calicut, Kerala.",
    images: [
      {
        url: "/images/sections/hero-ayurveda.jpg",
        width: 1200,
        height: 675,
        alt: "Kalarikkal Wellness & Therapy Centre in Calicut",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  name: BUSINESS_INFO.fullName,
  description:
    "Traditional Ayurvedic wellness practices, therapeutic body care, fitness guidance, yoga, meditation, and mental wellness counselling in Calicut, Kerala.",
  url: SITE_URL,
  telephone: BUSINESS_INFO.phoneDisplay,
  image: `${SITE_URL}/images/logo.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Potammal, Kattukulangara, Nellikod P.O.",
    addressLocality: "Calicut",
    addressRegion: "Kerala",
    postalCode: "673016",
    addressCountry: "IN",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#1A2A21] selection:bg-[#164A32] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <StickyContactButtons />
      </body>
    </html>
  );
}
