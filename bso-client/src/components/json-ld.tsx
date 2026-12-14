/**
 * Renders structured data (JSON-LD) for search engines. Server component, no client JS.
 * "<" is escaped so a stray "</script>" inside any text can never break out of the tag.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
