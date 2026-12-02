import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "@/app/globals.css";
import { SITE_CONFIG } from "@/data/portfolio";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: `${SITE_CONFIG.name} | ${SITE_CONFIG.role}`,
  description:
    "Systems & Backend Software Engineer specialized in high-throughput asynchronous backend systems, low-latency API architectures, and concurrent data pipelines. Founding Software Engineer at GarageBy Technologies (STPI / MeitY Pre-Incubated).",
  keywords: [
    "Systems Software Engineer",
    "Backend Software Engineer",
    "Python FastAPI",
    "Distributed Systems",
    "Redis Lua",
    "Celery",
    "PostgreSQL Asyncpg",
    "Remote Backend Engineer",
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.domain }],
  openGraph: {
    title: `${SITE_CONFIG.name} | ${SITE_CONFIG.role}`,
    description:
      "High-throughput asynchronous backend systems, non-blocking database infrastructure, and concurrent data pipelines.",
    url: SITE_CONFIG.domain,
    siteName: `${SITE_CONFIG.name} | Engineering Portfolio`,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `${SITE_CONFIG.name} | ${SITE_CONFIG.role}`,
    description:
      "High-throughput asynchronous backend systems, low-latency API architectures, and concurrent data pipelines.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="font-sans bg-slate-950 text-slate-100 antialiased selection:bg-blue-500/30 selection:text-blue-200 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
