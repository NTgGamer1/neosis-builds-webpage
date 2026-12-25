import "./globals.css";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-space" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jetbrains-mono" });

export const metadata = {
  title: "NEOSIS BUILDS — Build Together. Go Beyond.",
  description:
    "A community-driven engineering collective bringing developers, students, and curious builders together through hackathons, collaborative projects, and shared learning.",
  openGraph: {
    title: "NEOSIS BUILDS — Build Together. Go Beyond.",
    description:
      "Celebrate. Compete. Learn. Together. A community-driven engineering collective founded by Nikhil Maurya.",
    type: "website",
    siteName: "NEOSIS BUILDS",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>{children}</body>
    </html>
  );
}
