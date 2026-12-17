import { t as e } from "./jsx-runtime-BkSabwWG.js";
import { n as t, t as n } from "./button-sjC54sVt.js";
import { i as r } from "./clinic-shell-BZOVimL7.js";
import { t as i } from "./index-Dy54oHlt.js";
var a = e();
function o() {
  let e = i.useLoaderData();
  return (0, a.jsxs)(a.Fragment, {
    children: [
      (0, a.jsx)(r, { title: e.full_name, description: e.title }),
      (0, a.jsx)(`section`, {
        className: `section`,
        children: (0, a.jsxs)(`div`, {
          className: `container prose`,
          children: [
            e.image_url &&
              (0, a.jsx)(`img`, {
                src: e.image_url,
                alt: e.full_name,
                className: `w-64 rounded-lg`,
              }),
            (0, a.jsx)(`h2`, { children: `معرفی` }),
            (0, a.jsx)(`p`, { children: e.biography }),
            (0, a.jsx)(`h2`, { children: `تحصیلات و صلاحیت‌ها` }),
            (0, a.jsx)(`p`, { children: e.qualifications }),
            (0, a.jsx)(n, {
              asChild: !0,
              children: (0, a.jsx)(t, {
                to: `/booking`,
                search: { therapist: e.id },
                children: `رزرو نوبت`,
              }),
            }),
          ],
        }),
      }),
    ],
  });
}
export { o as component };
