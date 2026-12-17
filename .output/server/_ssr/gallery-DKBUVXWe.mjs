import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { i as PageHeader } from "./clinic-shell-CYlgMWnh.mjs";
import { r as EmptyState } from "./public-content-DjithbJ7.mjs";
import { t as Route } from "./gallery-B10iIot5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/gallery-DKBUVXWe.js
var import_jsx_runtime = require_jsx_runtime();
function Page() {
  const items = Route.useLoaderData().content.filter(
    (c) => c.kind === "gallery",
  );
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_jsx_runtime.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
          title: "گالری تصاویر",
          description: "محیط کلینیک، اتاق‌های درمان و تجهیزات کاردرمانی",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
          className: "section",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            className: "container",
            children: items.length
              ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className: "gallery-grid",
                  children: items.map((i) =>
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                      "figure",
                      {
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
                            src: i.image_url,
                            alt: i.summary || i.title,
                            loading: "lazy",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                            "figcaption",
                            {
                              className: "text-xs mt-2",
                              children: i.title,
                            },
                          ),
                        ],
                      },
                      i.id,
                    ),
                  ),
                })
              : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
                  type: "gallery",
                }),
          }),
        }),
      ],
    },
  );
}
//#endregion
export { Page as component };
