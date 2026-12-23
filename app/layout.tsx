import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import { contactEmail, githubUrl, linkedinUrl } from "@/lib/contact";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-figtree",
  display: "swap",
});

const siteUrl = process.env.SITE_URL?.trim();
const validSiteUrl = siteUrl && /^https?:\/\//.test(siteUrl) ? siteUrl.replace(/\/$/, "") : undefined;
const title = "Akash Meena | Full Stack Developer & AI Engineer";
const description =
  "Akash Meena is a full stack developer in Jaipur building web platforms, admin dashboards, APIs, and practical AI systems.";

export const metadata: Metadata = {
  metadataBase: validSiteUrl ? new URL(validSiteUrl) : undefined,
  title,
  description,
  applicationName: "Akash Meena Portfolio",
  authors: [{ name: "Akash Meena" }],
  creator: "Akash Meena",
  keywords: ["Akash Meena", "Full Stack Developer", "Next.js", "React", "AI Engineer", "Jaipur"],
  alternates: validSiteUrl ? { canonical: "/" } : undefined,
  openGraph: { title, description, type: "website", locale: "en_IN", siteName: "Akash Meena Portfolio", url: validSiteUrl },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

const themeScript = `(function(){try{if(localStorage.getItem('akash-portfolio-theme')==='light')document.documentElement.classList.remove('dark')}catch(e){}})();`;
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Akash Meena",
  jobTitle: "Full Stack Developer",
  description,
  ...(contactEmail ? { email: `mailto:${contactEmail}` } : {}),
  ...((githubUrl || linkedinUrl) ? { sameAs: [githubUrl, linkedinUrl].filter(Boolean) } : {}),
  address: { "@type": "PostalAddress", addressLocality: "Jaipur", addressRegion: "Rajasthan", addressCountry: "IN" },
  ...(validSiteUrl ? { url: validSiteUrl } : {}),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${figtree.variable} dark h-full antialiased motion-safe:scroll-smooth`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
