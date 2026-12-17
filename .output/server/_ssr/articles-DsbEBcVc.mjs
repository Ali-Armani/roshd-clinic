import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { i as PageHeader } from "./clinic-shell-CYlgMWnh.mjs";
import { n as ArticleGrid } from "./public-content-DjithbJ7.mjs";
import { t as Route } from "./articles-Bg34yJYU.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/articles-DsbEBcVc.js
var import_jsx_runtime = require_jsx_runtime();
function Page() {
  const d = Route.useLoaderData();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_jsx_runtime.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
          title: "مقالات آموزشی",
          description: "تمامی مطالب پیش از انتشار توسط متخصص بررسی می‌شوند.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
          className: "section",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            className: "container",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArticleGrid, {
              articles: d.content.filter((c) => c.kind === "article"),
            }),
          }),
        }),
      ],
    },
  );
}
//#endregion
export { Page as component };
