import "./globals.css";
import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { FloatingButtons } from "@/components/floating-buttons";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pestcontrolindia.com"),
  title: {
    default: "Pest Control India | Professional Pest Control Services for Homes & Businesses",
    template: "%s | Pest Control India",
  },
  description:
    "India's leading pest control service provider. Safe, eco-friendly & government approved treatments for termites, cockroaches, rodents, bed bugs & more. Same day service available with warranty.",
  keywords: [
    "pest control india",
    "termite control",
    "cockroach treatment",
    "rodent control",
    "bed bug removal",
    "mosquito control",
    "home pest control",
    "commercial pest control",
    "pest control services",
    "pest control near me",
  ],
  authors: [{ name: "Pest Control India" }],
  creator: "Pest Control India",
  publisher: "Pest Control India",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://pestcontrolindia.com",
    siteName: "Pest Control India",
    title: "Professional Pest Control Services | Safe, Fast & Guaranteed",
    description:
      "India's leading pest control service with 15,000+ happy customers. Government approved chemicals, certified technicians, and service warranty.",
    images: [
      {
        url: "https://images.pexels.com/photos/6843972/pexels-photo-6843972.jpeg",
        width: 1200,
        height: 630,
        alt: "Pest Control India Professional Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pest Control India | Professional Pest Control Services",
    description:
      "Safe, eco-friendly & government approved pest control treatments. Same day service with warranty.",
    images: [
      "https://images.pexels.com/photos/6843972/pexels-photo-6843972.jpeg",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
  alternates: {
    canonical: "https://pestcontrolindia.com",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#166534" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "PestControlService",
              name: "Pest Control India",
              description:
                "Professional pest control services for homes and businesses across India",
              url: "https://pestcontrolindia.com",
              logo: "https://pestcontrolindia.com/logo.png",
              telephone: "+91-XXXXX-XXXXX",
              email: "info@pestcontrolindia.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: "123, Industrial Area, Sector 18",
                addressLocality: "Gurgaon",
                addressRegion: "Haryana",
                postalCode: "122015",
                addressCountry: "IN",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 28.4595,
                longitude: 77.0266,
              },
              openingHoursSpecification: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                ],
                opens: "08:00",
                closes: "20:00",
              },
              priceRange: "$$",
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.8",
                reviewCount: "2150",
              },
              areaServed: {
                "@type": "Country",
                name: "India",
              },
              serviceType: [
                "Termite Control",
                "Cockroach Control",
                "Rodent Control",
                "Bed Bug Control",
                "Mosquito Control",
                "Ant Control",
                "General Pest Control",
              ],
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  );
}
