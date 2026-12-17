import {
  Z as notFound,
  v as lazyRouteComponent,
  y as createFileRoute,
} from "./_libs/@tanstack/react-router+[...].mjs";
import { r as pageHead } from "./_ssr/clinic-zrZL-Tq-.mjs";
import { t as getPublicClinic } from "./_ssr/clinic.functions-BFZCWFt1.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_id-F6m_M4Hm.js
var $$splitErrorComponentImporter = () => import("./_id-B2p-doCf.mjs");
var $$splitNotFoundComponentImporter = () => import("./_id-CL2W2s9u.mjs");
var $$splitComponentImporter = () => import("./_id-Da_eEQ-w.mjs");
var Route = createFileRoute("/therapists/$id")({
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
