import { breadcrumbSchema, graph } from "@/lib/schema";

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** Visible breadcrumbs + BreadcrumbList schema. */
export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <JsonLd data={graph(breadcrumbSchema(all))} />
      <nav aria-label="Breadcrumb" className="text-sm text-cream/70">
        <ol className="flex flex-wrap items-center gap-1.5">
          {all.map((it, i) => (
            <li key={it.path} className="flex items-center gap-1.5">
              {i > 0 && <span aria-hidden="true">/</span>}
              {i === all.length - 1 ? (
                <span aria-current="page" className="text-cream">
                  {it.name}
                </span>
              ) : (
                <a href={it.path} className="underline-offset-4 hover:text-gold hover:underline">
                  {it.name}
                </a>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
