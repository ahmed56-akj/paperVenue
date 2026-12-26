import type { Metadata } from "next";
import type { ReactNode } from "react";
import { site } from "@/lib/guides";
import "./globals.css";

const title = "PaperVenue: Research Publication Finder";
const description = "Find source-linked research publication websites by department, topic and free or paid preference.";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: title, template: "%s | PaperVenue" },
  description,
  openGraph: { title, description, siteName: "PaperVenue", type: "website" },
  twitter: { card: "summary", title, description },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const ld = { "@context": "https://schema.org", "@type": "WebSite", name: "PaperVenue", url: site, description };
  return <html lang="en"><body>{children}
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
  </body></html>;
}
