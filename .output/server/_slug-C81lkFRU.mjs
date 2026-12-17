import {
  Z as notFound,
  v as lazyRouteComponent,
  y as createFileRoute,
} from "./_libs/@tanstack/react-router+[...].mjs";
import { r as pageHead } from "./_ssr/clinic-zrZL-Tq-.mjs";
import { t as getPublicClinic } from "./_ssr/clinic.functions-BFZCWFt1.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_slug-C81lkFRU.js
var $$splitErrorComponentImporter = () => import("./_slug-BxUM8daB.mjs");
var $$splitNotFoundComponentImporter = () => import("./_slug-DLpoIrQj.mjs");
var $$splitComponentImporter = () => import("./_slug-BIkVZMYm.mjs");
var Route = createFileRoute("/articles/$slug")({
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
            : void 0,
        )
      : {
          meta: [
            { title: "مقاله یافت نشد" },
            {
              name: "robots",
              content: "noindex",
            },
          ],
        },
  component: lazyRouteComponent($$splitComponentImporter, "component"),
  notFoundComponent: lazyRouteComponent(
    $$splitNotFoundComponentImporter,
    "notFoundComponent",
  ),
  errorComponent: lazyRouteComponent(
    $$splitErrorComponentImporter,
    "errorComponent",
  ),
});
//#endregion
export { Route as t };
