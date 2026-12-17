import {
  v as lazyRouteComponent,
  y as createFileRoute,
} from "../_libs/@tanstack/react-router+[...].mjs";
import { r as pageHead } from "./clinic-zrZL-Tq-.mjs";
import { t as getPublicClinic } from "./clinic.functions-BFZCWFt1.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-Cn0ifY9q.js
var $$splitNotFoundComponentImporter = () => import("./contact-DOpU_7Av.mjs");
var $$splitErrorComponentImporter = () => import("./contact-CyTiTUj72.mjs");
var $$splitComponentImporter = () => import("./contact-VGFPYW42.mjs");
var Route = createFileRoute("/contact")({
  loader: () => getPublicClinic(),
  head: () =>
    pageHead("تماس با ما", "راه‌های ارتباط با کلینیک رشد و ارسال پیام."),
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
