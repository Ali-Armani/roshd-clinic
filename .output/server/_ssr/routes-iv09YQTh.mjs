import {
  v as lazyRouteComponent,
  y as createFileRoute,
} from "../_libs/@tanstack/react-router+[...].mjs";
import { r as pageHead } from "./clinic-zrZL-Tq-.mjs";
import { t as getPublicClinic } from "./clinic.functions-BFZCWFt1.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/clinic-care-BWVtBgRo.js
var clinic_care_default = "/assets/clinic-care-BEsiSNGo.jpg";
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/routes-iv09YQTh.js
var $$splitComponentImporter = () => import("./routes-CWNZl7Bp.mjs");
var Route = createFileRoute("/")({
  loader: () => getPublicClinic(),
  head: () =>
    pageHead(
      "کاردرمانی و توان‌بخشی تخصصی",
      "کلینیک رشد؛ همراه شما در مسیر رشد، استقلال و کیفیت زندگی. آشنایی با خدمات کاردرمانی و درخواست نوبت آنلاین.",
      clinic_care_default,
    ),
  component: lazyRouteComponent($$splitComponentImporter, "component"),
});
//#endregion
export { clinic_care_default as n, Route as t };
