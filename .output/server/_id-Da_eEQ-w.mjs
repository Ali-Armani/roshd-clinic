import { n as require_jsx_runtime } from "./_libs/react+tanstack__react-query.mjs";
import { t as Button } from "./_ssr/button-DNa9Cg5A.mjs";
import { x as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { i as PageHeader } from "./_ssr/clinic-shell-CYlgMWnh.mjs";
import { t as Route } from "./_id-F6m_M4Hm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_id-Da_eEQ-w.js
var import_jsx_runtime = require_jsx_runtime();
function Page() {
  const t = Route.useLoaderData();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_jsx_runtime.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
          title: t.full_name,
          description: t.title,
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
          className: "section",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "container prose",
            children: [
              t.image_url &&
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
                  src: t.image_url,
                  alt: t.full_name,
                  className: "w-64 rounded-lg",
                }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                children: "معرفی",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                children: t.biography,
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                children: "تحصیلات و صلاحیت‌ها",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                children: t.qualifications,
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                asChild: true,
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
                  to: "/booking",
                  search: { therapist: t.id },
                  children: "رزرو نوبت",
                }),
              }),
            ],
          }),
        }),
      ],
    },
  );
}
//#endregion
export { Page as component };
