import { t as e } from "./jsx-runtime-BkSabwWG.js";
import { n as t, t as n } from "./button-sjC54sVt.js";
import { c as r, i } from "./clinic-shell-BZOVimL7.js";
import { c as a } from "./clinic-CaXQWiC6.js";
import { a as o } from "./public-content-JvL_beEY.js";
import { t as s } from "./check-Ceqj47xd.js";
import "./clinic-care-CCzUMyPU.js";
import { r as c } from "./index-Dy54oHlt.js";
var l = e();
function u() {
  let { service: e, therapists: u } = c.useLoaderData(),
    d = a[e.slug];
  return (0, l.jsxs)(l.Fragment, {
    children: [
      (0, l.jsx)(i, { title: e.title, description: e.description }),
      (0, l.jsx)(`section`, {
        className: `section`,
        children: (0, l.jsxs)(`div`, {
          className: `container intro-grid`,
          children: [
            (0, l.jsxs)(`div`, {
              className: `prose`,
              children: [
                (0, l.jsx)(`h2`, { children: `معرفی خدمت` }),
                (0, l.jsx)(`p`, { children: e.body || d?.intro }),
                (0, l.jsx)(`h2`, {
                  children: `چه افرادی ممکن است بهره‌مند شوند؟`,
                }),
                (0, l.jsx)(`div`, {
                  className: `check-list`,
                  children: d?.benefits.map((e) =>
                    (0, l.jsxs)(
                      `span`,
                      { children: [(0, l.jsx)(s, {}), e] },
                      e,
                    ),
                  ),
                }),
                (0, l.jsx)(`h2`, { children: `روند ارزیابی و درمان` }),
                (0, l.jsx)(`p`, {
                  children: `ابتدا نیازها، توانایی‌ها و اهداف مراجع بررسی می‌شود. سپس برنامه‌ای متناسب با شرایط فرد پیشنهاد و در طول مسیر بازبینی می‌شود.`,
                }),
                (0, l.jsx)(`h2`, { children: `اهداف درمانی` }),
                (0, l.jsx)(`div`, {
                  className: `check-list`,
                  children: d?.goals.map((e) =>
                    (0, l.jsxs)(
                      `span`,
                      { children: [(0, l.jsx)(s, {}), e] },
                      e,
                    ),
                  ),
                }),
                (0, l.jsx)(`p`, {
                  className: `notice`,
                  children: `نتیجه توان‌بخشی برای هر فرد متفاوت است و روند درمان پس از ارزیابی تخصصی تعیین می‌شود.`,
                }),
                (0, l.jsx)(n, {
                  asChild: !0,
                  children: (0, l.jsxs)(t, {
                    to: `/booking`,
                    search: { service: e.id },
                    children: [(0, l.jsx)(r, {}), `رزرو نوبت این خدمت`],
                  }),
                }),
              ],
            }),
            (0, l.jsx)(`img`, {
              src:
                e.image_url ||
                (e.slug === `hand` || e.slug === `physical`
                  ? `/assets/hand-therapy-CMvdynAP.jpg`
                  : `/assets/clinic-care-BEsiSNGo.jpg`),
              alt: e.title + `؛ تصویر توضیحی`,
            }),
          ],
        }),
      }),
      (0, l.jsx)(`section`, {
        className: `section intro-band`,
        children: (0, l.jsxs)(`div`, {
          className: `container`,
          children: [
            (0, l.jsx)(`h2`, {
              className: `mb-6`,
              children: `درمانگران این خدمت`,
            }),
            (0, l.jsx)(o, { therapists: u }),
          ],
        }),
      }),
    ],
  });
}
export { u as component };
