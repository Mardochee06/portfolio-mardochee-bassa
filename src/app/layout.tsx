import type { Metadata, Viewport } from "next";
import { Manrope, JetBrains_Mono } from "next/font/google";
import { Providers } from "@/components/providers";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Mardochée BASSA — Développeur Full Stack Web & Mobile",
    template: "%s · Mardochée BASSA",
  },
  description:
    "Portfolio professionnel de Mardochée BASSA, développeur Full Stack (Web & Mobile) basé à Brazzaville. Conception d'applications métier, digitalisation d'activités, Next.js, Laravel, React Native et déploiement cloud.",
  keywords: [
    "Mardochée BASSA",
    "Développeur Full Stack",
    "Développeur Web Brazzaville",
    "Développeur Mobile Congo",
    "Laravel",
    "Next.js",
    "React Native",
    "Freelance",
    "Digitalisation",
  ],
  authors: [{ name: "Mardochée Christogone BASSA" }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteUrl,
    siteName: "Mardochée BASSA — Portfolio",
    title: "Mardochée BASSA — Développeur Full Stack Web & Mobile",
    description:
      "Conception, développement et maintenance d'applications web et mobiles sur mesure.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mardochée BASSA — Développeur Full Stack Web & Mobile",
    description:
      "Conception, développement et maintenance d'applications web et mobiles sur mesure.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F7F5" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0B0D" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${manrope.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
