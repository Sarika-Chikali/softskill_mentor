/**
 * Renders a JSON-LD structured-data block. Server component — safe to use
 * anywhere, no client JS required for the data to be present in the HTML.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
