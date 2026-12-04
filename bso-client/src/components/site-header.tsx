"use client";

import { AdvancedHeader } from "@/components/header-advanced";
import { ModerateHeader } from "@/components/header-moderate";
import { SimpleHeader } from "@/components/header-simple";
import { useSiteStyle } from "@/hooks/use-site-style";

/** Picks the header that belongs to the active site style (footer switcher). */
export function SiteHeader() {
  const style = useSiteStyle();
  if (style === "simple") return <SimpleHeader />;
  if (style === "moderate") return <ModerateHeader />;
  return <AdvancedHeader />;
}
