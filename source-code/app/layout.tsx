import type { Metadata, Viewport } from "next";
import "@fontsource-variable/funnel-display/wght.css";
import "@fontsource-variable/funnel-sans/wght.css";
import "./globals.css";
import { site } from "@/lib/content";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://your-domain.example"; // set the real domain when deploying
export const metadata: Metadata = {
  metadataBase: new URL(base), title: site.title, description: site.description,
  openGraph: { title: site.title, description: site.description, siteName: site.name, type: "website", images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };
export default function Layout({ children }: { children: React.ReactNode }) {
  const ld = { "@context": "https://schema.org", "@type": "Organization", name: site.name, url: base, logo: `${base}/brand/emmx-logo.png`, description: site.description };
  return <html lang="en"><body>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} /></body></html>;
}
