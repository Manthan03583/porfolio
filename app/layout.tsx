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

const SITE_DESCRIPTION =
  "Backend Software Engineer specializing in Python, FastAPI, SQL, PostgreSQL, automated document pipelines, and Dockerized CI/CD workflows.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: `${SITE_CONFIG.name} | ${SITE_CONFIG.role}`,
  description: SITE_DESCRIPTION,
  keywords: [
    "Backend Software Engineer",
    "Python",
    "FastAPI",
    "SQL",
    "PostgreSQL",
    "Asyncpg",
    "RAG Pipelines",
    "LLM APIs",
    "Docker",
    "Pytest",
    "Remote Backend Engineer",
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.domain }],
  openGraph: {
    title: `${SITE_CONFIG.name} | ${SITE_CONFIG.role}`,
    description: SITE_DESCRIPTION,
    url: SITE_CONFIG.domain,
    siteName: `${SITE_CONFIG.name} | Engineering Portfolio`,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `${SITE_CONFIG.name} | ${SITE_CONFIG.role}`,
    description: SITE_DESCRIPTION,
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
