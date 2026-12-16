import { createFileRoute } from "@tanstack/react-router";
import { getPublicClinic } from "@/lib/clinic.functions";
import { PageHeader } from "@/components/clinic/clinic-shell";
import { ArticleGrid } from "@/components/clinic/public-content";
import { pageHead } from "@/lib/clinic";
export const Route = createFileRoute("/articles/")({
  loader: () => getPublicClinic(),
  head: () =>
    pageHead(
      "مقالات آموزشی",
      "مطالب آموزشی بررسی‌شده درباره کاردرمانی و توان‌بخشی.",
    ),
  component: Page,
  errorComponent: () => <div className="loading">دریافت مقالات ممکن نشد.</div>,
  notFoundComponent: () => <div className="loading">صفحه یافت نشد.</div>,
});
function Page() {
  const d = Route.useLoaderData();
  return (
    <>
      <PageHeader
        title="مقالات آموزشی"
        description="تمامی مطالب پیش از انتشار توسط متخصص بررسی می‌شوند."
      />
      <section className="section">
        <div className="container">
          <ArticleGrid
            articles={d.content.filter((c) => c.kind === "article")}
          />
        </div>
      </section>
    </>
  );
}
