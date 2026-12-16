import { createFileRoute } from "@tanstack/react-router";
import { getPublicClinic } from "@/lib/clinic.functions";
import { PageHeader } from "@/components/clinic/clinic-shell";
import { EmptyState } from "@/components/clinic/public-content";
import { pageHead } from "@/lib/clinic";
export const Route = createFileRoute("/gallery")({
  loader: () => getPublicClinic(),
  head: () => pageHead("گالری تصاویر", "تصاویر تأییدشده از فضای کلینیک رشد."),
  component: Page,
  errorComponent: () => <div className="loading">دریافت تصاویر ممکن نشد.</div>,
  notFoundComponent: () => <div className="loading">صفحه یافت نشد.</div>,
});
function Page() {
  const items = Route.useLoaderData().content.filter(
    (c) => c.kind === "gallery",
  );
  return (
    <>
      <PageHeader
        title="گالری تصاویر"
        description="محیط کلینیک، اتاق‌های درمان و تجهیزات کاردرمانی"
      />
      <section className="section">
        <div className="container">
          {items.length ? (
            <div className="gallery-grid">
              {items.map((i) => (
                <figure key={i.id}>
                  <img
                    src={i.image_url}
                    alt={i.summary || i.title}
                    loading="lazy"
                  />
                  <figcaption className="text-xs mt-2">{i.title}</figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <EmptyState type="gallery" />
          )}
        </div>
      </section>
    </>
  );
}
