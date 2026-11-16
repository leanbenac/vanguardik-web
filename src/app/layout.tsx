import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { siteConfig } from "@/config/site";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-sans-loaded",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display-loaded",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} — Software de Vanguardia, Extensiones B2B & Growth`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "agencia de software",
    "extensiones de navegador corporativas",
    "chrome extensions manifest v3",
    "desarrollo web moderno",
    "growth marketing",
    "diseño ui ux vanguardia",
    "agentes de inteligencia artificial",
    "automatización de procesos b2b",
    siteConfig.name.toLowerCase(),
  ],
  authors: [
    { name: "Leandro Benac" },
    { name: "Facundo Rodriguez Sabia" },
    { name: siteConfig.name },
  ],
  creator: siteConfig.name,
  metadataBase: new URL(siteConfig.domain),
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: siteConfig.domain,
    title: `${siteConfig.name} — Software de Vanguardia, Extensiones B2B & Growth`,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: "/images/vanguardik_logo.jpg",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — Software de Vanguardia & Extensiones Corporativas`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Software, Extensiones & Growth`,
    description: siteConfig.description,
    images: ["/images/vanguardik_logo.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#06070a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    description: siteConfig.description,
    url: siteConfig.domain,
    logo: `${siteConfig.domain}${siteConfig.logoPath}`,
    image: `${siteConfig.domain}/images/vanguardik_logo.jpg`,
    email: siteConfig.contactEmail,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Buenos Aires",
      addressCountry: "AR",
    },
    founder: siteConfig.founders.map((name) => ({
      "@type": "Person",
      name,
    })),
    sameAs: [
      siteConfig.socials.github,
      siteConfig.socials.linkedin,
      siteConfig.socials.twitter,
      siteConfig.socials.instagram,
    ],
    areaServed: "Worldwide",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicios de Ingeniería & Growth Vanguardik",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Extensiones de Navegador Corporativas (Manifest V3)",
            description: "Desarrollo de herramientas de automatización, validación QA y flujos internos en Chrome y Edge.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Ingeniería Web & Software Escalable",
            description: "Desarrollo de aplicaciones modernas y plataformas con Next.js, TypeScript y arquitectura sub-segundo.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Agentes de IA & Automatización de Procesos",
            description: "Integración de flujos autónomos y modelos de lenguaje con CRMs, bases de datos y APIs corporativas.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Growth Marketing & Optimización de Conversión (CRO)",
            description: "Arquitectura orientada a adquisición acelerada y maximización de retorno de inversión.",
          },
        },
      ],
    },
  };

  return (
    <html
      lang="es"
      className={`${jakartaSans.variable} ${spaceGrotesk.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll>
          {children}
        </SmoothScroll>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
