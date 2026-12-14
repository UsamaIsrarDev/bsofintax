import type { Metadata } from "next";
import { Geist, Newsreader } from "next/font/google";
import { JsonLd } from "@/components/json-ld";
import { SimpleHeader } from "@/components/header-simple";
import { SiteFooter } from "@/components/site-footer";
import { indexingEnabled } from "@/lib/seo";
import { site } from "@/lib/site";
import { siteJsonLd } from "@/lib/structured-data";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const newsreader = Newsreader({ variable: "--font-newsreader", subsets: ["latin"] });

const homeTitle = `${site.tagline} in Spelthorne | ${site.name}`;
const homeDescription =
  "Accountants in Spelthorne and across the UK: tax, VAT, bookkeeping, company formation and Islamic finance. Book a free 30-minute consultation.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // The home page is a client component and cannot export its own metadata, so it uses this
  // default. Every other page sets its own title through buildMetadata() in lib/seo.ts.
  title: { default: homeTitle, template: `%s | ${site.name}` },
  description: homeDescription,
  applicationName: site.name,
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: site.name,
    url: "/",
    title: homeTitle,
    description: homeDescription,
  },
  twitter: { card: "summary_large_image", title: homeTitle, description: homeDescription },
  // Hidden from search until ALLOW_INDEXING=true (see lib/seo.ts).
  robots: indexingEnabled
    ? {
        index: true,
        follow: true,
        googleBot: { "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
      }
    : { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      data-style="simple"
      className={`${geistSans.variable} ${newsreader.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <JsonLd data={siteJsonLd()} />
        <SimpleHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
