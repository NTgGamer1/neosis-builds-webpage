import "./globals.css";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-space" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jetbrains-mono" });

export const metadata = {
  metadataBase: new URL("https://neosis-builds-webpage.vercel.app"),
  title: "NEOSIS BUILDS — Build Together. Go Beyond.",
  description:
    "A college-first engineering collective bringing student developers and curious builders together to ship real projects, compete in hackathons, and learn together.",
  applicationName: "NEOSIS BUILDS",
  category: "Engineering community",
  creator: "NEOSIS BUILDS",
  publisher: "NEOSIS BUILDS",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/assets/brand/neosis-symbol-dark.svg", media: "(prefers-color-scheme: light)" },
      { url: "/assets/brand/neosis-symbol-light.svg", media: "(prefers-color-scheme: dark)" },
    ],
  },
  openGraph: {
    title: "NEOSIS BUILDS — Build Together. Go Beyond.",
    description:
      "Celebrate. Compete. Learn. Together. A college-first engineering collective founded by Nikhil Maurya.",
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
    title: "NEOSIS BUILDS — Build Together. Go Beyond.",
    description:
      "A college-first engineering collective building together through hackathons, real projects, and shared learning.",
    images: ["/assets/brand/neosis-social-card.png"],
  },
};

export default function RootLayout({ children }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://neosis-builds-webpage.vercel.app/#organization",
        name: "NEOSIS BUILDS",
        url: "https://neosis-builds-webpage.vercel.app/",
        logo: "https://neosis-builds-webpage.vercel.app/assets/brand/neosis-symbol-dark.svg",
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
        "@id": "https://neosis-builds-webpage.vercel.app/#website",
        name: "NEOSIS BUILDS",
        url: "https://neosis-builds-webpage.vercel.app/",
        inLanguage: "en-IN",
        publisher: {
          "@id": "https://neosis-builds-webpage.vercel.app/#organization",
        },
      },
    ],
  };

  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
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
