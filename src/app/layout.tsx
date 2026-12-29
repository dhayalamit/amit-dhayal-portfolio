import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { portfolioConfig } from "@/config/portfolio";
import { ExperienceProvider } from "@/hooks/useQualityMode";
import { LenisProvider } from "@/animations/LenisProvider";
import { ExperienceCanvas } from "@/scenes/ExperienceCanvas";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#050608",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(portfolioConfig.seo.siteUrl),
  title: portfolioConfig.seo.title,
  description: portfolioConfig.seo.description,
  keywords: portfolioConfig.seo.keywords,
  authors: [{ name: portfolioConfig.personal.name }],
  creator: portfolioConfig.personal.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: portfolioConfig.seo.siteUrl,
    title: portfolioConfig.seo.title,
    description: portfolioConfig.seo.description,
    siteName: portfolioConfig.personal.name,
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioConfig.seo.title,
    description: portfolioConfig.seo.description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { personal, education, contact, seo } = portfolioConfig;

  const sameAs = [contact.githubUrl, contact.linkedinUrl].filter(
    (url): url is string => Boolean(url)
  );

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personal.name,
    jobTitle: personal.title,
    url: seo.siteUrl,
    address: {
      "@type": "PostalAddress",
      addressCountry: personal.location,
    },
    alumniOf: education.map((edu) => ({
      "@type": "CollegeOrUniversity",
      name: `${edu.institution}, ${edu.university}`,
    })),
    knowsAbout: personal.interests,
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="flex min-h-dvh flex-col bg-[#050608] text-slate-50 antialiased selection:bg-sky-400/30 selection:text-sky-100">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />

        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <ExperienceProvider>
          <LenisProvider>
            <ExperienceCanvas />
            <Navbar />
            <main id="main-content" className="relative z-10 flex-1">
              {children}
            </main>
            <Footer />
          </LenisProvider>
        </ExperienceProvider>
      </body>
    </html>
  );
}
