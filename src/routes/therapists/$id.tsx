import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { getPublicClinic } from "@/lib/clinic.functions";
import { PageHeader } from "@/components/clinic/clinic-shell";
import { pageHead } from "@/lib/clinic";
export const Route = createFileRoute("/therapists/$id")({
  loader: async ({ params }) => {
    const t = (await getPublicClinic()).therapists.find(
      (x) => x.id === params.id,
    );
    if (!t) throw notFound();
    return t;
  },
  head: ({ loaderData }) =>
    loaderData
      ? pageHead(loaderData.full_name, loaderData.title)
      : {
          meta: [
            { title: "درمانگر یافت نشد" },
            { name: "robots", content: "noindex" },
          ],
        },
  component: Page,
  notFoundComponent: () => <div className="loading">این درمانگر یافت نشد.</div>,
  errorComponent: () => <div className="loading">دریافت اطلاعات ممکن نشد.</div>,
});
function Page() {
  const t = Route.useLoaderData();
  return (
    <>
      <PageHeader title={t.full_name} description={t.title} />
      <section className="section">
        <div className="container prose">
          {t.image_url && (
            <img
              src={t.image_url}
              alt={t.full_name}
              className="w-64 rounded-lg"
            />
          )}
          <h2>معرفی</h2>
          <p>{t.biography}</p>
          <h2>تحصیلات و صلاحیت‌ها</h2>
          <p>{t.qualifications}</p>
          <Button asChild>
            <Link to="/booking" search={{ therapist: t.id }}>
              رزرو نوبت
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
