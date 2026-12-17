import { t as e } from "./jsx-runtime-BkSabwWG.js";
import { i as t, t as n } from "./clinic-shell-BZOVimL7.js";
import { i as r } from "./public-content-JvL_beEY.js";
import { i } from "./index-Dy54oHlt.js";
var a = e();
function o() {
  let e = i.useLoaderData();
  return (0, a.jsxs)(a.Fragment, {
    children: [
      (0, a.jsx)(t, {
        title: `خدمات درمانی`,
        description: `هر برنامه درمانی پس از ارزیابی و بر اساس نیازها و اهداف مراجع تنظیم می‌شود.`,
      }),
      (0, a.jsx)(`section`, {
        className: `section`,
        children: (0, a.jsx)(`div`, {
          className: `container`,
          children: (0, a.jsx)(r, { services: e.services }),
        }),
      }),
      (0, a.jsx)(n, {}),
    ],
  });
}
export { o as component };
