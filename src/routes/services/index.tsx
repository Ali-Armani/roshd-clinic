import { createFileRoute } from "@tanstack/react-router";
import { getPublicClinic } from "@/lib/clinic.functions";
import { PageHeader, AppointmentBand } from "@/components/clinic/clinic-shell";
import { ServiceGrid } from "@/components/clinic/public-content";
import { pageHead } from "@/lib/clinic";
export const Route = createFileRoute("/services/")({
  loader: () => getPublicClinic(),
  head: () =>
    pageHead(
      "خدمات درمانی",
      "خدمات تخصصی کاردرمانی و توان‌بخشی کلینیک رشد برای کودکان، بزرگسالان و سالمندان.",
    ),
  component: Services,
  errorComponent: () => <div className="loading">دریافت خدمات ممکن نشد.</div>,
  notFoundComponent: () => <div className="loading">صفحه یافت نشد.</div>,
});
function Services() {
  const d = Route.useLoaderData();
  return (
    <>
      <PageHeader
        title="خدمات درمانی"
        description="هر برنامه درمانی پس از ارزیابی و بر اساس نیازها و اهداف مراجع تنظیم می‌شود."
      />
      <section className="section">
        <div className="container">
          <ServiceGrid services={d.services} />
        </div>
      </section>
      <AppointmentBand />
    </>
  );
}
