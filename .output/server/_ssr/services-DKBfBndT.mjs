import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import {
  i as PageHeader,
  t as AppointmentBand,
} from "./clinic-shell-CYlgMWnh.mjs";
import { i as ServiceGrid } from "./public-content-DjithbJ7.mjs";
import { t as Route } from "./services-Bi3s8G7_.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/services-DKBfBndT.js
var import_jsx_runtime = require_jsx_runtime();
function Services() {
  const d = Route.useLoaderData();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_jsx_runtime.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
          title: "خدمات درمانی",
          description:
            "هر برنامه درمانی پس از ارزیابی و بر اساس نیازها و اهداف مراجع تنظیم می‌شود.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
          className: "section",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            className: "container",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceGrid, {
              services: d.services,
            }),
          }),
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppointmentBand, {}),
      ],
    },
  );
}
//#endregion
export { Services as component };
