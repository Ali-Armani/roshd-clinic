import { t as e } from "./jsx-runtime-BkSabwWG.js";
import { i as t } from "./clinic-shell-BZOVimL7.js";
import { r as n } from "./public-content-JvL_beEY.js";
import { s as r } from "./index-Dy54oHlt.js";
var i = e();
function a() {
  let e = r.useLoaderData().content.filter((e) => e.kind === `gallery`);
  return (0, i.jsxs)(i.Fragment, {
    children: [
      (0, i.jsx)(t, {
        title: `گالری تصاویر`,
        description: `محیط کلینیک، اتاق‌های درمان و تجهیزات کاردرمانی`,
      }),
      (0, i.jsx)(`section`, {
        className: `section`,
        children: (0, i.jsx)(`div`, {
          className: `container`,
          children: e.length
            ? (0, i.jsx)(`div`, {
                className: `gallery-grid`,
                children: e.map((e) =>
                  (0, i.jsxs)(
                    `figure`,
                    {
                      children: [
                        (0, i.jsx)(`img`, {
                          src: e.image_url,
                          alt: e.summary || e.title,
                          loading: `lazy`,
                        }),
                        (0, i.jsx)(`figcaption`, {
                          className: `text-xs mt-2`,
                          children: e.title,
                        }),
                      ],
                    },
                    e.id,
                  ),
                ),
              })
            : (0, i.jsx)(n, { type: `gallery` }),
        }),
      }),
    ],
  });
}
export { a as component };
