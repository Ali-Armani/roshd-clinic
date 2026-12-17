import {
  v as lazyRouteComponent,
  y as createFileRoute,
} from "../_libs/@tanstack/react-router+[...].mjs";
import { r as pageHead } from "./clinic-zrZL-Tq-.mjs";
import { t as getPublicClinic } from "./clinic.functions-BFZCWFt1.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/services-Bi3s8G7_.js
var $$splitNotFoundComponentImporter = () => import("./services-Bl1pqHUL.mjs");
var $$splitErrorComponentImporter = () => import("./services-C70Kxsxr.mjs");
var $$splitComponentImporter = () => import("./services-DKBfBndT.mjs");
var Route = createFileRoute("/services/")({
  loader: () => getPublicClinic(),
  head: () =>
    pageHead(
      "خدمات درمانی",
      "خدمات تخصصی کاردرمانی و توان‌بخشی کلینیک رشد برای کودکان، بزرگسالان و سالمندان.",
    ),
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
