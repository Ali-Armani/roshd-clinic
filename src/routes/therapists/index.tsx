import { createFileRoute } from "@tanstack/react-router";
import { getPublicClinic } from "@/lib/clinic.functions";
import { PageHeader } from "@/components/clinic/clinic-shell";
import { TherapistGrid } from "@/components/clinic/public-content";
import { pageHead } from "@/lib/clinic";
export const Route = createFileRoute("/therapists/")({
  loader: () => getPublicClinic(),
  head: () => pageHead("تیم درمانی", "آشنایی با تیم درمانی کلینیک رشد."),
  component: Page,
  errorComponent: () => <div className="loading">دریافت اطلاعات ممکن نشد.</div>,
  notFoundComponent: () => <div className="loading">صفحه یافت نشد.</div>,
});
function Page() {
  const d = Route.useLoaderData();
  return (
    <>
      <PageHeader
        title="تیم درمانی"
        description="اطلاعات حرفه‌ای درمانگران تنها پس از بررسی و تأیید کلینیک منتشر می‌شود."
      />
      <section className="section">
        <div className="container">
          <TherapistGrid therapists={d.therapists} />
        </div>
      </section>
    </>
  );
}
