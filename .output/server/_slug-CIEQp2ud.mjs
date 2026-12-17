import {
  Z as notFound,
  v as lazyRouteComponent,
  y as createFileRoute,
} from "./_libs/@tanstack/react-router+[...].mjs";
import { r as pageHead } from "./_ssr/clinic-zrZL-Tq-.mjs";
import { t as getPublicClinic } from "./_ssr/clinic.functions-BFZCWFt1.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_slug-CIEQp2ud.js
var $$splitErrorComponentImporter = () => import("./_slug-DMdFKZ0s.mjs");
var $$splitNotFoundComponentImporter = () => import("./_slug-EExUdnqW.mjs");
var $$splitComponentImporter = () => import("./_slug-BqMBZtPs.mjs");
var Route = createFileRoute("/services/$slug")({
  loader: async ({ params }) => {
    const d = await getPublicClinic();
    const service = d.services.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return {
      service,
      therapists: d.therapists,
    };
  },
  head: ({ loaderData }) =>
    loaderData
      ? pageHead(loaderData.service.title, loaderData.service.description)
      : {
          meta: [
            { title: "خدمت یافت نشد | کلینیک رشد" },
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
