import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";

// The home page is a server component in components/home-page.tsx. Only its interactive parts
// (hero picture card, stat counters, service tabs, zakat estimate, testimonials) are small client
// components, so the rest of the page ships no JavaScript. This thin page exists so the home page
// can declare its own canonical URL. Title, description and share tags come from the root layout.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return <HomePage />;
}
