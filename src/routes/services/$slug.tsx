import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getPublicClinic } from "@/lib/clinic.functions";
import { PageHeader } from "@/components/clinic/clinic-shell";
import { TherapistGrid } from "@/components/clinic/public-content";
import { pageHead, serviceDescriptions } from "@/lib/clinic";
import care from "@/assets/clinic-care.webp";
import hand from "@/assets/hand-therapy.webp";
export const Route = createFileRoute("/services/$slug")({
  loader: async ({ params }) => {
    const d = await getPublicClinic();
    const service = d.services.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return { service, therapists: d.therapists };
  },
  head: ({ loaderData }) =>
    loaderData
      ? pageHead(loaderData.service.title, loaderData.service.description)
      : {
          meta: [
            { title: "خدمت یافت نشد | کلینیک رشد" },
            { name: "robots", content: "noindex" },
          ],
        },
  component: Service,
  notFoundComponent: () => <div className="loading">این خدمت یافت نشد.</div>,
  errorComponent: () => (
    <div className="loading">دریافت اطلاعات خدمت ممکن نشد.</div>
  ),
});
function Service() {
  const { service, therapists } = Route.useLoaderData();
  const info = serviceDescriptions[service.slug];
  return (
    <>
      <PageHeader title={service.title} description={service.description} />
      <section className="section">
        <div className="container intro-grid">
          <div className="prose">
            <h2>معرفی خدمت</h2>
            <p>{service.body || info?.intro}</p>
            <h2>چه افرادی ممکن است بهره‌مند شوند؟</h2>
            <div className="check-list">
              {info?.benefits.map((x) => (
                <span key={x}>
                  <Check />
                  {x}
                </span>
              ))}
            </div>
            <h2>روند ارزیابی و درمان</h2>
            <p>
              ابتدا نیازها، توانایی‌ها و اهداف مراجع بررسی می‌شود. سپس برنامه‌ای
              متناسب با شرایط فرد پیشنهاد و در طول مسیر بازبینی می‌شود.
            </p>
            <h2>اهداف درمانی</h2>
            <div className="check-list">
              {info?.goals.map((x) => (
                <span key={x}>
                  <Check />
                  {x}
                </span>
              ))}
            </div>
            <p className="notice">
              نتیجه توان‌بخشی برای هر فرد متفاوت است و روند درمان پس از ارزیابی
              تخصصی تعیین می‌شود.
            </p>
            <Button asChild>
              <Link to="/booking" search={{ service: service.id }}>
                <CalendarDays />
                رزرو نوبت این خدمت
              </Link>
            </Button>
          </div>
          <img
            src={
              service.image_url ||
              (service.slug === "hand" || service.slug === "physical"
                ? hand
                : care)
            }
            alt={service.title + "؛ تصویر توضیحی"}
          />
        </div>
      </section>
      <section className="section intro-band">
        <div className="container">
          <h2 className="mb-6">درمانگران این خدمت</h2>
          <TherapistGrid therapists={therapists} />
        </div>
      </section>
    </>
  );
}
