import { createFileRoute, notFound } from "@tanstack/react-router";
import { getPublicClinic } from "@/lib/clinic.functions";
import { PageHeader } from "@/components/clinic/clinic-shell";
import { pageHead, persianDate } from "@/lib/clinic";
export const Route = createFileRoute("/articles/$slug")({
  loader: async ({ params }) => {
    const a = (await getPublicClinic()).content.find(
      (x) => x.kind === "article" && x.slug === params.slug,
    );
    if (!a) throw notFound();
    return a;
  },
  head: ({ loaderData }) =>
    loaderData
      ? pageHead(
          loaderData.title,
          loaderData.summary,
          loaderData.image_url.startsWith("https://")
            ? loaderData.image_url
            : undefined,
        )
      : {
          meta: [
            { title: "مقاله یافت نشد" },
            { name: "robots", content: "noindex" },
          ],
        },
  component: Page,
  notFoundComponent: () => <div className="loading">این مقاله یافت نشد.</div>,
  errorComponent: () => <div className="loading">دریافت مقاله ممکن نشد.</div>,
});
function Page() {
  const a = Route.useLoaderData();
  return (
    <>
      <PageHeader title={a.title} description={a.summary} />
      <article className="section">
        <div className="container prose">
          <span className="badge">
            {a.category} · {persianDate(a.created_at)}
          </span>
          {a.image_url && (
            <img src={a.image_url} alt={a.title} className="my-6 rounded-lg" />
          )}
          {a.body.split("\n").map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </article>
    </>
  );
}
