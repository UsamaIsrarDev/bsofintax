import { site } from "@/lib/site";

/**
 * The 1200x630 share image used by opengraph-image.tsx and twitter-image.tsx.
 * Only flexbox and inline styles work inside ImageResponse, so it is written that way on purpose.
 */
export function OgCard() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#0e2f29",
        color: "#ffffff",
        padding: 72,
      }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            width: 76,
            height: 76,
            padding: 14,
            borderRadius: 16,
            background: "#0e5a4d",
          }}
        >
          <div style={{ width: 12, height: 22, marginRight: 8, background: "#a9c9c1" }} />
          <div style={{ width: 12, height: 34, marginRight: 8, background: "#ffffff" }} />
          <div style={{ width: 12, height: 48, background: "#b8893b" }} />
        </div>
        <div style={{ display: "flex", marginLeft: 22, fontSize: 44, fontWeight: 700 }}>
          {site.name}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 78, fontWeight: 700, lineHeight: 1.08 }}>
          {site.tagline}
        </div>
        <div style={{ display: "flex", marginTop: 26, fontSize: 34, color: "#e0b565" }}>
          Tax, VAT, accounting and Islamic finance
        </div>
      </div>

      <div style={{ display: "flex", fontSize: 28, color: "#b9c9c4" }}>{site.area}</div>
    </div>
  );
}
