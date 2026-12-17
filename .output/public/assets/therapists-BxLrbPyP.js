import { t as e } from "./jsx-runtime-BkSabwWG.js";
import { i as t } from "./clinic-shell-BZOVimL7.js";
import { a as n } from "./public-content-JvL_beEY.js";
import { n as r } from "./index-Dy54oHlt.js";
var i = e();
function a() {
  let e = r.useLoaderData();
  return (0, i.jsxs)(i.Fragment, {
    children: [
      (0, i.jsx)(t, {
        title: `تیم درمانی`,
        description: `اطلاعات حرفه‌ای درمانگران تنها پس از بررسی و تأیید کلینیک منتشر می‌شود.`,
      }),
      (0, i.jsx)(`section`, {
        className: `section`,
        children: (0, i.jsx)(`div`, {
          className: `container`,
          children: (0, i.jsx)(n, { therapists: e.therapists }),
        }),
      }),
    ],
  });
}
export { a as component };
