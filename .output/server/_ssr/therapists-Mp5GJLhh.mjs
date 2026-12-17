import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { i as PageHeader } from "./clinic-shell-CYlgMWnh.mjs";
import { a as TherapistGrid } from "./public-content-DjithbJ7.mjs";
import { t as Route } from "./therapists-BdeV8Ol3.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/therapists-Mp5GJLhh.js
var import_jsx_runtime = require_jsx_runtime();
function Page() {
  const d = Route.useLoaderData();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_jsx_runtime.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
          title: "تیم درمانی",
          description:
            "اطلاعات حرفه‌ای درمانگران تنها پس از بررسی و تأیید کلینیک منتشر می‌شود.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
          className: "section",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            className: "container",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              TherapistGrid,
              { therapists: d.therapists },
            ),
          }),
        }),
      ],
    },
  );
}
//#endregion
export { Page as component };
