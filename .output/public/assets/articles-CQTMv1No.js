import { t as e } from "./jsx-runtime-BkSabwWG.js";
import { i as t } from "./clinic-shell-BZOVimL7.js";
import { n } from "./public-content-JvL_beEY.js";
import { o as r } from "./index-Dy54oHlt.js";
var i = e();
function a() {
  let e = r.useLoaderData();
  return (0, i.jsxs)(i.Fragment, {
    children: [
      (0, i.jsx)(t, {
        title: `مقالات آموزشی`,
        description: `تمامی مطالب پیش از انتشار توسط متخصص بررسی می‌شوند.`,
      }),
      (0, i.jsx)(`section`, {
        className: `section`,
        children: (0, i.jsx)(`div`, {
          className: `container`,
          children: (0, i.jsx)(n, {
            articles: e.content.filter((e) => e.kind === `article`),
          }),
        }),
      }),
    ],
  });
}
export { a as component };
