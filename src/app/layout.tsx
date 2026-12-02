import type { Metadata } from "next";
import { Montserrat, Lato } from "next/font/google";
import "./globals.css";
import { BUNDLE_PRODUCT, BUSINESS_INFO, FAQS } from "@/data/catalog";
import { LibraryUIProvider } from "@/components/CheckoutContext";
import { BookLoader } from "@/components/BookLoader";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingSalesWidgets } from "@/components/FloatingSalesWidgets";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS_INFO.domain),
  title: {
    default: "Divy Library — New Year 2027 Reading Campaign | 12,000+ eBook Mega Bundle",
    template: "%s | Divy Library",
  },
  description:
    "Start 2027 with a book that changes the way you think. Access 12,000+ eBooks across 16+ categories in English & Hindi plus 500GB Premium Audiobooks — one-time ₹199.",
  keywords: [
    "Divy Library",
    "12000 eBooks bundle",
    "digital library India",
    "eBooks in Hindi and English",
    "self development eBooks",
    "business and AI eBooks",
    "New Year 2027 reading",
  ],
  openGraph: {
    type: "website",
    url: BUSINESS_INFO.domain,
    siteName: BUSINESS_INFO.brandName,
    title: "Divy Library — New Year. New Mindset. New You.",
    description:
      "Unlock 12,000+ eBooks across 16+ categories plus 500GB Premium Audiobooks bonus. One-time ₹199 digital access.",
    images: [
      {
        url: "/images/editorial-reading.jpg",
        width: 1200,
        height: 800,
        alt: "Divy Library 2027 Editorial Reading Campaign",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Divy Library — 12,000+ eBook Mega Bundle",
    description:
      "Start 2027 with a book that changes the way you think. One-time ₹199 digital library access.",
    images: ["/images/editorial-reading.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: BUNDLE_PRODUCT.name,
    description:
      "Digital access to 12,000+ eBooks across 16+ categories in English & Hindi, plus 500GB Premium Audiobooks bonus via Google Drive.",
    brand: {
      "@type": "Brand",
      name: BUSINESS_INFO.brandName,
    },
    offers: {
      "@type": "Offer",
      price: String(BUNDLE_PRODUCT.priceInr),
      priceCurrency: BUNDLE_PRODUCT.currency,
      availability: "https://schema.org/InStock",
      url: `${BUSINESS_INFO.domain}/bundle`,
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${lato.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-[#F7F3EA] text-[#252525] selection:bg-[#183B32] selection:text-[#F7F3EA]"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <LibraryUIProvider>
          <BookLoader />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingSalesWidgets />
        </LibraryUIProvider>
      </body>
    </html>
  );
}
