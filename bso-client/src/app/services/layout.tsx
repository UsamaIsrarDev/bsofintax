import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

// /services is a client component (live search and filters), so it cannot export metadata
// itself. A layout can, and the category and service pages below it override this with their own.
//
// The title is an object with its own template on purpose. In Next.js a plain-string title in a
// middle layout clears the "%s | BSO Fintax" template for every page beneath it, which would
// leave all category and service titles without the site name.
export const metadata: Metadata = {
  ...buildMetadata({
    title: "Accounting, Tax & Corporate Services",
    description:
      "Browse accounting, tax, Islamic finance, compliance, corporate and global services from BSO Fintax, grouped by what you are trying to achieve.",
    path: "/services",
  }),
  title: { default: "Accounting, Tax & Corporate Services", template: `%s | ${site.name}` },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
