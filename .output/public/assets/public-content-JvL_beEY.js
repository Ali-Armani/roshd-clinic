import { t as e } from "./jsx-runtime-BkSabwWG.js";
import { n as t, t as n } from "./button-sjC54sVt.js";
import { l as r, s as i, u as a } from "./clinic-shell-BZOVimL7.js";
import "./clinic-care-CCzUMyPU.js";
import "./therapy-room-DPkD0kWB.js";
var o = a(`accessibility`, [
    [`circle`, { cx: `16`, cy: `4`, r: `1`, key: `1grugj` }],
    [`path`, { d: `m18 19 1-7-6 1`, key: `r0i19z` }],
    [`path`, { d: `m5 8 3-3 5.5 3-2.36 3.5`, key: `9ptxx2` }],
    [`path`, { d: `M4.24 14.5a5 5 0 0 0 6.88 6`, key: `10kmtu` }],
    [`path`, { d: `M13.76 17.5a5 5 0 0 0-6.88-6`, key: `2qq6rc` }],
  ]),
  s = a(`activity`, [
    [
      `path`,
      {
        d: `M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2`,
        key: `169zse`,
      },
    ],
  ]),
  c = a(`baby`, [
    [`path`, { d: `M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5`, key: `1u7htd` }],
    [`path`, { d: `M15 12h.01`, key: `1k8ypt` }],
    [
      `path`,
      {
        d: `M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1`,
        key: `11xh7x`,
      },
    ],
    [`path`, { d: `M9 12h.01`, key: `157uk2` }],
  ]),
  l = a(`book-open`, [
    [`path`, { d: `M12 7v14`, key: `1akyts` }],
    [
      `path`,
      {
        d: `M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z`,
        key: `ruj8y`,
      },
    ],
  ]),
  u = a(`brain`, [
    [`path`, { d: `M12 18V5`, key: `adv99a` }],
    [
      `path`,
      { d: `M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4`, key: `1e3is1` },
    ],
    [
      `path`,
      { d: `M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5`, key: `1gqd8o` },
    ],
    [`path`, { d: `M17.997 5.125a4 4 0 0 1 2.526 5.77`, key: `iwvgf7` }],
    [`path`, { d: `M18 18a4 4 0 0 0 2-7.464`, key: `efp6ie` }],
    [
      `path`,
      {
        d: `M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517`,
        key: `1gq6am`,
      },
    ],
    [`path`, { d: `M6 18a4 4 0 0 1-2-7.464`, key: `k1g0md` }],
    [`path`, { d: `M6.003 5.125a4 4 0 0 0-2.526 5.77`, key: `q97ue3` }],
  ]),
  d = a(`hand`, [
    [`path`, { d: `M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2`, key: `1fvzgz` }],
    [`path`, { d: `M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2`, key: `1kc0my` }],
    [`path`, { d: `M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8`, key: `10h0bg` }],
    [
      `path`,
      {
        d: `M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15`,
        key: `1s1gnw`,
      },
    ],
  ]),
  f = a(`users`, [
    [`path`, { d: `M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2`, key: `1yyitq` }],
    [`path`, { d: `M16 3.128a4 4 0 0 1 0 7.744`, key: `16gr8j` }],
    [`path`, { d: `M22 21v-2a4 4 0 0 0-3-3.87`, key: `kshegd` }],
    [`circle`, { cx: `9`, cy: `7`, r: `4`, key: `nufk8` }],
  ]),
  p = `/assets/hand-therapy-CMvdynAP.jpg`,
  m = e(),
  h = [c, o, u, d, u, i, s];
function g({ services: e, limit: n }) {
  return (0, m.jsx)(`div`, {
    className: `service-grid`,
    children: e.slice(0, n).map((e, n) => {
      let i = h[n % h.length] ?? s;
      return (0, m.jsxs)(
        t,
        {
          className: `service-card`,
          to: `/services/$slug`,
          params: { slug: e.slug },
          children: [
            (0, m.jsxs)(`div`, {
              className: `service-visual`,
              children: [
                (0, m.jsx)(`img`, {
                  src:
                    e.image_url ||
                    (e.slug === `pediatric`
                      ? `/assets/clinic-care-BEsiSNGo.jpg`
                      : e.slug === `hand` || e.slug === `physical`
                        ? `/assets/hand-therapy-CMvdynAP.jpg`
                        : `/assets/therapy-room-CZhSc3sU.jpg`),
                  alt: e.title + `؛ تصویر توضیحی`,
                  loading: `lazy`,
                }),
                (0, m.jsx)(`span`, {
                  className: `service-icon`,
                  children: (0, m.jsx)(i, { size: 20 }),
                }),
              ],
            }),
            (0, m.jsxs)(`div`, {
              className: `service-card-body`,
              children: [
                (0, m.jsx)(`h3`, { children: e.title }),
                (0, m.jsx)(`p`, { children: e.description }),
                (0, m.jsxs)(`span`, {
                  className: `service-more`,
                  children: [`آشنایی با این خدمت`, (0, m.jsx)(r, { size: 15 })],
                }),
              ],
            }),
          ],
        },
        e.id,
      );
    }),
  });
}
function _({ type: e = `therapist` }) {
  let t = e === `article` ? l : f,
    n = {
      therapist: `معرفی اعضای تیم درمانی پس از تأیید اطلاعات حرفه‌ای آن‌ها منتشر می‌شود.`,
      article: `مقالات آموزشی پس از بررسی و تأیید تخصصی منتشر می‌شوند.`,
      gallery: `تصاویر واقعی کلینیک پس از تأیید و دریافت مجوزهای لازم منتشر می‌شوند.`,
      appointment: `در حال حاضر نوبتی برای نمایش وجود ندارد.`,
    }[e];
  return (0, m.jsxs)(`div`, {
    className: `empty`,
    children: [(0, m.jsx)(t, {}), (0, m.jsx)(`p`, { children: n })],
  });
}
function v({ therapists: e }) {
  return e.length
    ? (0, m.jsx)(`div`, {
        className: `service-grid`,
        children: e.map((e) =>
          (0, m.jsxs)(
            t,
            {
              className: `service-card`,
              to: `/therapists/$id`,
              params: { id: e.id },
              children: [
                e.image_url &&
                  (0, m.jsx)(`div`, {
                    className: `service-visual`,
                    children: (0, m.jsx)(`img`, {
                      src: e.image_url,
                      alt: e.full_name,
                    }),
                  }),
                (0, m.jsxs)(`div`, {
                  className: `service-card-body`,
                  children: [
                    (0, m.jsx)(`h3`, { children: e.full_name }),
                    (0, m.jsx)(`p`, { children: e.title }),
                    (0, m.jsxs)(`span`, {
                      className: `service-more`,
                      children: [`مشاهده معرفی`, (0, m.jsx)(r, { size: 15 })],
                    }),
                  ],
                }),
              ],
            },
            e.id,
          ),
        ),
      })
    : (0, m.jsx)(_, {});
}
function y({ articles: e }) {
  return e.length
    ? (0, m.jsx)(`div`, {
        className: `service-grid`,
        children: e.map((e) =>
          (0, m.jsxs)(
            t,
            {
              className: `service-card`,
              to: `/articles/$slug`,
              params: { slug: e.slug },
              children: [
                e.image_url &&
                  (0, m.jsx)(`div`, {
                    className: `service-visual`,
                    children: (0, m.jsx)(`img`, {
                      src: e.image_url,
                      alt: e.title,
                      loading: `lazy`,
                    }),
                  }),
                (0, m.jsxs)(`div`, {
                  className: `service-card-body`,
                  children: [
                    (0, m.jsx)(`span`, {
                      className: `section-kicker`,
                      children: e.category,
                    }),
                    (0, m.jsx)(`h3`, { children: e.title }),
                    (0, m.jsx)(`p`, { children: e.summary }),
                    (0, m.jsxs)(`span`, {
                      className: `service-more`,
                      children: [`مطالعه مقاله`, (0, m.jsx)(r, { size: 15 })],
                    }),
                  ],
                }),
              ],
            },
            e.id,
          ),
        ),
      })
    : (0, m.jsx)(_, { type: `article` });
}
function b() {
  return (0, m.jsx)(n, {
    variant: `link`,
    asChild: !0,
    children: (0, m.jsxs)(t, {
      to: `/services`,
      children: [`مشاهده همه خدمات`, (0, m.jsx)(r, {})],
    }),
  });
}
export { v as a, g as i, y as n, p as o, _ as r, b as t };
