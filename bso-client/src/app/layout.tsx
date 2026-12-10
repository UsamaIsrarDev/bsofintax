import type { Metadata } from "next";
import { Geist, Newsreader } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/lib/site";
import { DEFAULT_STYLE, STYLE_KEY, styleIds } from "@/lib/site-style";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const newsreader = Newsreader({ variable: "--font-newsreader", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.name}` },
  description:
    "Chartered Certified Accountants in Spelthorne. Tax, accounting, Islamic finance and corporate services. Demo website.",
  robots: { index: false, follow: false },
};

// Runs before first paint so a saved site style or colour never flashes the default look.
// Runs before first paint so a saved site style never flashes the default look.
const styleScript = `try{var d=document.documentElement,s=localStorage.getItem(${JSON.stringify(
  STYLE_KEY,
)});if(${JSON.stringify(styleIds)}.indexOf(s)>-1)d.dataset.style=s}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      data-style={DEFAULT_STYLE}
      suppressHydrationWarning
      className={`${geistSans.variable} ${newsreader.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: styleScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
