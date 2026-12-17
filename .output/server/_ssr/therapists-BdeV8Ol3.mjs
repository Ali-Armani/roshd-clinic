import {
  v as lazyRouteComponent,
  y as createFileRoute,
} from "../_libs/@tanstack/react-router+[...].mjs";
import { r as pageHead } from "./clinic-zrZL-Tq-.mjs";
import { t as getPublicClinic } from "./clinic.functions-BFZCWFt1.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/therapists-BdeV8Ol3.js
var $$splitNotFoundComponentImporter = () =>
  import("./therapists-CYKfiGr2.mjs");
var $$splitErrorComponentImporter = () => import("./therapists-V_UCTqzh.mjs");
var $$splitComponentImporter = () => import("./therapists-Mp5GJLhh.mjs");
var Route = createFileRoute("/therapists/")({
  loader: () => getPublicClinic(),
  head: () => pageHead("تیم درمانی", "آشنایی با تیم درمانی کلینیک رشد."),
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
