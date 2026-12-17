import {
  v as lazyRouteComponent,
  y as createFileRoute,
} from "../_libs/@tanstack/react-router+[...].mjs";
import { n as object, r as string } from "../_libs/zod.mjs";
import { r as pageHead } from "./clinic-zrZL-Tq-.mjs";
import { t as getPublicClinic } from "./clinic.functions-BFZCWFt1.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/booking-CD3a71ww.js
var $$splitNotFoundComponentImporter = () => import("./booking-TzmsYDAc.mjs");
var $$splitErrorComponentImporter = () => import("./booking-CARzOYgS.mjs");
var $$splitComponentImporter = () => import("./booking-B2ORny-0.mjs");
var Route = createFileRoute("/booking")({
  validateSearch: object({
    service: string().optional(),
    therapist: string().optional(),
  }),
  loader: () => getPublicClinic(),
  head: () =>
    pageHead(
      "رزرو نوبت آنلاین",
      "درخواست نوبت کاردرمانی و توان‌بخشی در کلینیک رشد.",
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
