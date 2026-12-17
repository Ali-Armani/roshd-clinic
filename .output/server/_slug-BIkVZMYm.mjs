import { n as require_jsx_runtime } from "./_libs/react+tanstack__react-query.mjs";
import { i as PageHeader } from "./_ssr/clinic-shell-CYlgMWnh.mjs";
import { a as persianDate } from "./_ssr/clinic-zrZL-Tq-.mjs";
import { t as Route } from "./_slug-C81lkFRU.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_slug-BIkVZMYm.js
var import_jsx_runtime = require_jsx_runtime();
function Page() {
  const a = Route.useLoaderData();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_jsx_runtime.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
          title: a.title,
          description: a.summary,
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
          className: "section",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "container prose",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                className: "badge",
                children: [a.category, " · ", persianDate(a.created_at)],
              }),
              a.image_url &&
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
                  src: a.image_url,
                  alt: a.title,
                  className: "my-6 rounded-lg",
                }),
              a.body
                .split("\n")
                .map((p, i) =>
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                    "p",
                    { children: p },
                    i,
                  ),
                ),
            ],
          }),
        }),
      ],
    },
  );
}
//#endregion
export { Page as component };
