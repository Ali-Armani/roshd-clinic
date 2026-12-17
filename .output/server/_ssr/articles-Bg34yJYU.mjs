import {
  v as lazyRouteComponent,
  y as createFileRoute,
} from "../_libs/@tanstack/react-router+[...].mjs";
import { r as pageHead } from "./clinic-zrZL-Tq-.mjs";
import { t as getPublicClinic } from "./clinic.functions-BFZCWFt1.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/articles-Bg34yJYU.js
var $$splitNotFoundComponentImporter = () => import("./articles-B2FEdHwH.mjs");
var $$splitErrorComponentImporter = () => import("./articles-DrxB6wLq.mjs");
var $$splitComponentImporter = () => import("./articles-DsbEBcVc.mjs");
var Route = createFileRoute("/articles/")({
  loader: () => getPublicClinic(),
  head: () =>
    pageHead(
      "مقالات آموزشی",
      "مطالب آموزشی بررسی‌شده درباره کاردرمانی و توان‌بخشی.",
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
