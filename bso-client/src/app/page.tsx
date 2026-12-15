import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";

// The page itself is a client component (live counters, tabs, calculator), so it lives in
// components/home-page.tsx. This thin server page exists so the home page can declare its own
// canonical URL. Title, description and share tags come from the root layout.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return <HomePage />;
}
