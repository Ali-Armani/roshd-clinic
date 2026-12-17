import {
  v as lazyRouteComponent,
  y as createFileRoute,
} from "../_libs/@tanstack/react-router+[...].mjs";
import { r as pageHead } from "./clinic-zrZL-Tq-.mjs";
import { t as getPublicClinic } from "./clinic.functions-BFZCWFt1.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/gallery-B10iIot5.js
var $$splitNotFoundComponentImporter = () => import("./gallery-BmEzw9k1.mjs");
var $$splitErrorComponentImporter = () => import("./gallery-BNVBWucI.mjs");
var $$splitComponentImporter = () => import("./gallery-DKBUVXWe.mjs");
var Route = createFileRoute("/gallery")({
  loader: () => getPublicClinic(),
  head: () => pageHead("گالری تصاویر", "تصاویر تأییدشده از فضای کلینیک رشد."),
  component: lazyRouteComponent($$splitComponentImporter, "component"),
  errorComponent: lazyRouteComponent(
    $$splitErrorComponentImporter,
    "errorComponent",
  ),
  notFoundComponent: lazyRouteComponent(
    $$splitNotFoundComponentImporter,
    "notFoundComponent",
  ),
});
//#endregion
export { Route as t };
