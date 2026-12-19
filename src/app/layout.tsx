import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import { profile } from "@/data/portfolio";

// Fonts are bundled locally (src/app/fonts) so builds never depend on reaching Google Fonts.
const jakarta = localFont({
  src: "./fonts/PlusJakartaSans-Variable.woff2",
  variable: "--font-jakarta",
  weight: "200 800",
  display: "swap",
});

const jetbrains = localFont({
  src: "./fonts/JetBrainsMono-Variable.woff2",
  variable: "--font-jetbrains",
  weight: "100 800",
  display: "swap",
});

const title = `${profile.name} — ${profile.role} & ${profile.roleAccent}`;
const description =
  "Senior Mobile Software Engineer and Android Team Lead with 5+ years shipping native Android and cross-platform apps — including a 10M+ download banking app and e-government apps in 180+ countries. Kotlin, Jetpack Compose, Clean Architecture, security and CI/CD.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "Supun Sulakshana",
    "Android Team Lead",
    "Senior Android Engineer",
    "Kotlin",
    "Jetpack Compose",
    "Flutter",
    "Kotlin Multiplatform",
    "Mobile Software Engineer",
    "Sri Lanka",
  ],
  authors: [{ name: profile.name, url: profile.links.linkedin }],
  creator: profile.name,
  openGraph: {
    type: "profile",
    title,
    description,
    siteName: profile.name,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0B0F17" },
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
  ],
};

// Applies the saved theme before paint to avoid a flash of the wrong theme.
const themeScript = `try{var t=localStorage.getItem('theme');if(t==='light')document.documentElement.setAttribute('data-theme','light')}catch(e){}`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: `${profile.role} – ${profile.roleAccent}`,
  worksFor: { "@type": "Organization", name: "Treinetic (Private) Limited" },
  address: { "@type": "PostalAddress", addressLocality: "Mathugama", addressCountry: "LK" },
  alumniOf: "Cardiff Metropolitan University",
  sameAs: [profile.links.github, profile.links.linkedin, profile.links.medium].filter(Boolean),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jakarta.variable} ${jetbrains.variable} antialiased`}
    >
      <head>
        <Script id="theme-init" strategy="beforeInteractive">
          {themeScript}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
