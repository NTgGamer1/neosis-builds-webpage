import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-space",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
});

const SITE_URL = "https://neosis-builds-webpage.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "NEOSIS BUILDS — Coming Soon",
    template: "%s | NEOSIS BUILDS",
  },
  description:
    "NEOSIS BUILDS is coming soon. Celebrate. Compete. Learn. Together. A college-first engineering collective building together through hackathons, software projects, and shared learning.",
  applicationName: "NEOSIS BUILDS",
  category: "Engineering community",
  creator: "NEOSIS BUILDS",
  publisher: "NEOSIS BUILDS",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      {
        url: "/assets/brand/neosis-symbol-dark.svg",
        media: "(prefers-color-scheme: light)",
        type: "image/svg+xml",
      },
      {
        url: "/assets/brand/neosis-symbol-light.svg",
        media: "(prefers-color-scheme: dark)",
        type: "image/svg+xml",
      },
      {
        url: "/assets/brand/neosis-symbol-dark.png",
        type: "image/png",
      },
    ],
    apple: "/assets/brand/neosis-symbol-dark.png",
  },
  openGraph: {
    title: "NEOSIS BUILDS — Coming Soon",
    description:
      "Celebrate. Compete. Learn. Together. The NEOSIS BUILDS community platform is in development.",
    type: "website",
    siteName: "NEOSIS BUILDS",
    url: "/",
    locale: "en_IN",
    images: [
      {
        url: "/assets/brand/neosis-social-card.png",
        width: 1200,
        height: 630,
        alt: "NEOSIS BUILDS — Build Together. Go Beyond.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NEOSIS BUILDS — Coming Soon",
    description:
      "Celebrate. Compete. Learn. Together. The NEOSIS BUILDS community platform is in development.",
    images: ["/assets/brand/neosis-social-card.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "NEOSIS BUILDS",
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/assets/brand/neosis-symbol-dark.svg`,
        description:
          "A college-first engineering collective bringing student developers and curious builders together through hackathons, software projects, and shared learning.",
        areaServed: {
          "@type": "Place",
          name: "Delhi NCR, India",
        },
        founder: {
          "@type": "Person",
          name: "Nikhil Maurya",
          url: "https://ntggamer1.me/",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "NEOSIS BUILDS",
        url: `${SITE_URL}/`,
        inLanguage: "en-IN",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-surface text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
