import {
  v as lazyRouteComponent,
  y as createFileRoute,
} from "../_libs/@tanstack/react-router+[...].mjs";
import { r as pageHead } from "./clinic-zrZL-Tq-.mjs";
import { t as getPublicClinic } from "./clinic.functions-BFZCWFt1.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/faq-bBt_LPAT.js
var $$splitNotFoundComponentImporter = () => import("./faq-Q5L413_x.mjs");
var $$splitErrorComponentImporter = () => import("./faq-CTJfkqbq.mjs");
var $$splitComponentImporter = () => import("./faq-CFOCHe1C.mjs");
var Route = createFileRoute("/faq")({
  loader: () => getPublicClinic(),
  head: () =>
    pageHead(
      "سؤالات متداول",
      "پاسخ پرسش‌های رایج درباره کاردرمانی و رزرو نوبت در کلینیک رشد.",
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
