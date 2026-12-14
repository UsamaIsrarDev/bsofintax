import { ImageResponse } from "next/og";
import { OgCard } from "@/components/og-card";

export const alt = "BSO Fintax, Chartered Certified Accountants";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(<OgCard />, { ...size });
}
