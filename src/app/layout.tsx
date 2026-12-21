import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StickyContactButtons } from "@/components/StickyContactButtons";
import { SITE_URL } from "@/data/kalarikkal";
import { getGlobalJsonLd } from "@/lib/schema";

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

const isPreview = process.env.VERCEL_ENV === "preview";
const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Ayurvedic Therapy & Wellness Centre in Calicut | Kalarikkal",
    template: "%s",
  },
  description:
    "Discover Ayurvedic therapy, Marma therapy, bone alignment, fitness training and mental wellness counselling at Kalarikkal in Nellikode, Calicut.",
  keywords: [
    "Ayurvedic therapy in Calicut",
    "Ayurvedic therapy in Kozhikode",
    "Marma therapy in Calicut",
    "Marma therapy in Kozhikode",
    "Bone alignment therapy in Calicut",
    "Ayurvedic neuro-muscular therapy in Calicut",
    "Wellness centre in Calicut",
    "Holistic wellness centre in Kozhikode",
    "Mental wellness counselling in Calicut",
    "Fitness consultant in Calicut",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Kalarikkal",
    title: "Ayurvedic Therapy & Wellness Centre in Calicut | Kalarikkal",
    description:
      "Discover Ayurvedic therapy, Marma therapy, bone alignment, fitness training and mental wellness counselling at Kalarikkal in Nellikode, Calicut.",
    images: [
      {
        url: "/images/sections/hero-ayurveda.jpg",
        width: 1200,
        height: 675,
        alt: "Kalarikkal wellness centre in Calicut",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ayurvedic Therapy & Wellness Centre in Calicut | Kalarikkal",
    description:
      "Discover Ayurvedic therapy, Marma therapy, bone alignment, fitness training and mental wellness counselling at Kalarikkal in Nellikode, Calicut.",
    images: ["/images/sections/hero-ayurveda.jpg"],
  },
  robots: isPreview
    ? { index: false, follow: false }
    : {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },
  ...(googleVerification ? { verification: { google: googleVerification } } : {}),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const globalJsonLd = getGlobalJsonLd();

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#1A2A21] selection:bg-[#164A32] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalJsonLd) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <StickyContactButtons />
      </body>
    </html>
  );
}
