import { t as e } from "./jsx-runtime-BkSabwWG.js";
import { i as t } from "./clinic-shell-BZOVimL7.js";
import { a as n } from "./clinic-CaXQWiC6.js";
import { a as r } from "./index-Dy54oHlt.js";
var i = e();
function a() {
  let e = r.useLoaderData();
  return (0, i.jsxs)(i.Fragment, {
    children: [
      (0, i.jsx)(t, { title: e.title, description: e.summary }),
      (0, i.jsx)(`article`, {
        className: `section`,
        children: (0, i.jsxs)(`div`, {
          className: `container prose`,
          children: [
            (0, i.jsxs)(`span`, {
              className: `badge`,
              children: [e.category, ` · `, n(e.created_at)],
            }),
            e.image_url &&
              (0, i.jsx)(`img`, {
                src: e.image_url,
                alt: e.title,
                className: `my-6 rounded-lg`,
              }),
            e.body
              .split(
                `
`,
              )
              .map((e, t) => (0, i.jsx)(`p`, { children: e }, t)),
          ],
        }),
      }),
    ],
  });
}
export { a as component };
