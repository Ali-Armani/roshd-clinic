import { r as e, t } from "./jsx-runtime-BkSabwWG.js";
import {
  D as n,
  N as r,
  h as i,
  i as a,
  n as o,
  r as s,
} from "./matchContext-N8S3KqoB.js";
import { n as c, t as l } from "./button-sjC54sVt.js";
import { t as u } from "./useSelector-BvaEZpKL.js";
var d = e(r(), 1),
  f = {};
function p(e, t) {
  let r = d.useRef();
  return (i) => {
    let a = e?.select ? e.select(i) : i;
    return (e?.structuralSharing ?? t.options.defaultStructuralSharing)
      ? (r.current = n(r.current, a))
      : a;
  };
}
function m(e) {
  let t = a(),
    n = d.useContext(e.from ? o : s),
    r = e.from ?? n,
    c = t.stores.getMatchStore(r),
    l = p(e, t),
    m = u(c, (e) => (e ? l(e) : f));
  if (m !== f) return m;
  (e.shouldThrow ?? !0) && i();
}
function h(e) {
  let t = a({ warn: e?.router === void 0 }),
    n = e?.router || t;
  return u(n.stores.__store, p(e, n));
}
var g = (...e) =>
    e
      .filter((e, t, n) => !!e && e.trim() !== `` && n.indexOf(e) === t)
      .join(` `)
      .trim(),
  _ = (e) => e.replace(/([a-z0-9])([A-Z])/g, `$1-$2`).toLowerCase(),
  v = (e) =>
    e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, n) =>
      n ? n.toUpperCase() : t.toLowerCase(),
    ),
  y = (e) => {
    let t = v(e);
    return t.charAt(0).toUpperCase() + t.slice(1);
  },
  b = {
    xmlns: `http://www.w3.org/2000/svg`,
    width: 24,
    height: 24,
    viewBox: `0 0 24 24`,
    fill: `none`,
    stroke: `currentColor`,
    strokeWidth: 2,
    strokeLinecap: `round`,
    strokeLinejoin: `round`,
  },
  x = (e) => {
    for (let t in e)
      if (t.startsWith(`aria-`) || t === `role` || t === `title`) return !0;
    return !1;
  },
  S = (0, d.forwardRef)(
    (
      {
        color: e = `currentColor`,
        size: t = 24,
        strokeWidth: n = 2,
        absoluteStrokeWidth: r,
        className: i = ``,
        children: a,
        iconNode: o,
        ...s
      },
      c,
    ) =>
      (0, d.createElement)(
        `svg`,
        {
          ref: c,
          ...b,
          width: t,
          height: t,
          stroke: e,
          strokeWidth: r ? (Number(n) * 24) / Number(t) : n,
          className: g(`lucide`, i),
          ...(!a && !x(s) && { "aria-hidden": `true` }),
          ...s,
        },
        [
          ...o.map(([e, t]) => (0, d.createElement)(e, t)),
          ...(Array.isArray(a) ? a : [a]),
        ],
      ),
  ),
  C = (e, t) => {
    let n = (0, d.forwardRef)(({ className: n, ...r }, i) =>
      (0, d.createElement)(S, {
        ref: i,
        iconNode: t,
        className: g(`lucide-${_(y(e))}`, `lucide-${e}`, n),
        ...r,
      }),
    );
    return ((n.displayName = y(e)), n);
  },
  w = C(`arrow-left`, [
    [`path`, { d: `m12 19-7-7 7-7`, key: `1l729n` }],
    [`path`, { d: `M19 12H5`, key: `x3x0zl` }],
  ]),
  T = C(`calendar-days`, [
    [`path`, { d: `M8 2v4`, key: `1cmpym` }],
    [`path`, { d: `M16 2v4`, key: `4m81vk` }],
    [
      `rect`,
      { width: `18`, height: `18`, x: `3`, y: `4`, rx: `2`, key: `1hopcy` },
    ],
    [`path`, { d: `M3 10h18`, key: `8toen8` }],
    [`path`, { d: `M8 14h.01`, key: `6423bh` }],
    [`path`, { d: `M12 14h.01`, key: `1etili` }],
    [`path`, { d: `M16 14h.01`, key: `1gbofw` }],
    [`path`, { d: `M8 18h.01`, key: `lrp35t` }],
    [`path`, { d: `M12 18h.01`, key: `mhygvu` }],
    [`path`, { d: `M16 18h.01`, key: `kzsmim` }],
  ]),
  E = C(`heart-handshake`, [
    [
      `path`,
      {
        d: `M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762`,
        key: `17lmqv`,
      },
    ],
  ]),
  D = C(`menu`, [
    [`path`, { d: `M4 5h16`, key: `1tepv9` }],
    [`path`, { d: `M4 12h16`, key: `1lakjw` }],
    [`path`, { d: `M4 19h16`, key: `1djgab` }],
  ]),
  O = C(`phone`, [
    [
      `path`,
      {
        d: `M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384`,
        key: `9njp5v`,
      },
    ],
  ]),
  k = C(`shield-check`, [
    [
      `path`,
      {
        d: `M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,
        key: `oel41y`,
      },
    ],
    [`path`, { d: `m9 12 2 2 4-4`, key: `dzmm74` }],
  ]),
  A = C(`sprout`, [
    [
      `path`,
      {
        d: `M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3`,
        key: `139s4v`,
      },
    ],
    [`path`, { d: `M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4`, key: `1dlkgp` }],
    [`path`, { d: `M5 21h14`, key: `11awu3` }],
  ]),
  j = C(`user-round`, [
    [`circle`, { cx: `12`, cy: `8`, r: `5`, key: `1hypcn` }],
    [`path`, { d: `M20 21a8 8 0 0 0-16 0`, key: `rfgkzh` }],
  ]),
  M = C(`x`, [
    [`path`, { d: `M18 6 6 18`, key: `1bl5f8` }],
    [`path`, { d: `m6 6 12 12`, key: `d8bk6v` }],
  ]),
  N = t(),
  P = [
    { to: `/`, label: `صفحه اصلی` },
    { to: `/about`, label: `درباره کلینیک` },
    { to: `/services`, label: `خدمات درمانی` },
    { to: `/therapists`, label: `تیم درمانی` },
    { to: `/articles`, label: `مقالات آموزشی` },
    { to: `/gallery`, label: `گالری تصاویر` },
    { to: `/faq`, label: `سؤالات متداول` },
    { to: `/contact`, label: `تماس با ما` },
  ];
function F() {
  return (0, N.jsxs)(c, {
    to: `/`,
    className: `brand`,
    children: [
      (0, N.jsx)(`span`, {
        className: `brand-mark`,
        children: (0, N.jsx)(A, { strokeWidth: 1.7 }),
      }),
      (0, N.jsxs)(`span`, {
        children: [
          (0, N.jsx)(`span`, {
            className: `brand-name`,
            children: `کلینیک رشد`,
          }),
          (0, N.jsx)(`span`, {
            className: `brand-sub block`,
            children: `کاردرمانی و توان‌بخشی تخصصی`,
          }),
        ],
      }),
    ],
  });
}
function I() {
  let [e, t] = (0, d.useState)(!1),
    n = h({ select: (e) => e.location.pathname });
  return (0, N.jsxs)(N.Fragment, {
    children: [
      (0, N.jsx)(`div`, {
        className: `topbar`,
        children: (0, N.jsxs)(`div`, {
          className: `container`,
          children: [
            (0, N.jsxs)(`span`, {
              className: `flex items-center gap-2`,
              children: [
                (0, N.jsx)(E, { size: 14 }),
                ` همراه شما در مسیر رشد، استقلال و زندگی بهتر`,
              ],
            }),
            (0, N.jsx)(`span`, {
              className: `topbar-extra`,
              children: `مدیریت: محمدامین کر`,
            }),
          ],
        }),
      }),
      (0, N.jsx)(`header`, {
        className: `header`,
        children: (0, N.jsxs)(`div`, {
          className: `container header-inner`,
          children: [
            (0, N.jsx)(F, {}),
            (0, N.jsx)(`nav`, {
              className: `nav`,
              "aria-label": `منوی اصلی`,
              children: P.map((e) =>
                (0, N.jsx)(
                  c,
                  {
                    to: e.to,
                    className: n === e.to ? `active` : ``,
                    children: e.label,
                  },
                  e.to,
                ),
              ),
            }),
            (0, N.jsxs)(`div`, {
              className: `header-actions`,
              children: [
                (0, N.jsx)(l, {
                  variant: `ghost`,
                  size: `icon`,
                  asChild: !0,
                  className: `account-link`,
                  children: (0, N.jsx)(c, {
                    to: `/portal`,
                    "aria-label": `ورود به حساب کاربری`,
                    children: (0, N.jsx)(j, {}),
                  }),
                }),
                (0, N.jsx)(l, {
                  asChild: !0,
                  className: `book-link`,
                  children: (0, N.jsxs)(c, {
                    to: `/booking`,
                    children: [(0, N.jsx)(T, {}), `رزرو نوبت آنلاین`],
                  }),
                }),
                (0, N.jsx)(l, {
                  variant: `ghost`,
                  size: `icon`,
                  className: `mobile-menu`,
                  "aria-label": `باز کردن منو`,
                  onClick: () => t(!0),
                  children: (0, N.jsx)(D, {}),
                }),
              ],
            }),
          ],
        }),
      }),
      e &&
        (0, N.jsx)(`div`, {
          className: `mobile-drawer`,
          onClick: () => t(!1),
          children: (0, N.jsxs)(`div`, {
            className: `drawer-inner`,
            role: `dialog`,
            "aria-modal": `true`,
            "aria-label": `منوی اصلی`,
            onClick: (e) => e.stopPropagation(),
            children: [
              (0, N.jsxs)(`div`, {
                className: `flex items-center justify-between`,
                children: [
                  (0, N.jsx)(F, {}),
                  (0, N.jsx)(l, {
                    variant: `ghost`,
                    size: `icon`,
                    "aria-label": `بستن منو`,
                    onClick: () => t(!1),
                    children: (0, N.jsx)(M, {}),
                  }),
                ],
              }),
              P.map((e) =>
                (0, N.jsx)(
                  c,
                  { to: e.to, onClick: () => t(!1), children: e.label },
                  e.to,
                ),
              ),
              (0, N.jsx)(l, {
                asChild: !0,
                children: (0, N.jsxs)(c, {
                  to: `/booking`,
                  onClick: () => t(!1),
                  children: [(0, N.jsx)(T, {}), `رزرو نوبت آنلاین`],
                }),
              }),
              (0, N.jsx)(l, {
                variant: `outline`,
                asChild: !0,
                children: (0, N.jsxs)(c, {
                  to: `/portal`,
                  onClick: () => t(!1),
                  children: [(0, N.jsx)(j, {}), `حساب کاربری`],
                }),
              }),
            ],
          }),
        }),
    ],
  });
}
function L() {
  return (0, N.jsx)(`section`, {
    className: `appointment-band`,
    children: (0, N.jsxs)(`div`, {
      className: `container appointment-inner`,
      children: [
        (0, N.jsxs)(`div`, {
          children: [
            (0, N.jsx)(`h2`, {
              children: `برای شروع مسیر توان‌بخشی آماده‌اید؟`,
            }),
            (0, N.jsx)(`p`, {
              children: `اولین قدم را با یک ارزیابی تخصصی و برنامه‌ای متناسب با نیازهای خود بردارید.`,
            }),
          ],
        }),
        (0, N.jsx)(l, {
          variant: `secondary`,
          size: `lg`,
          asChild: !0,
          children: (0, N.jsxs)(c, {
            to: `/booking`,
            children: [(0, N.jsx)(T, {}), `درخواست نوبت`, (0, N.jsx)(w, {})],
          }),
        }),
      ],
    }),
  });
}
function R() {
  return (0, N.jsx)(`footer`, {
    className: `footer`,
    children: (0, N.jsxs)(`div`, {
      className: `container`,
      children: [
        (0, N.jsxs)(`div`, {
          className: `footer-grid`,
          children: [
            (0, N.jsxs)(`div`, {
              children: [
                (0, N.jsx)(F, {}),
                (0, N.jsxs)(`p`, {
                  className: `mt-4`,
                  children: [
                    `در کلینیک رشد، با توجه به نیازهای هر فرد،`,
                    (0, N.jsx)(`br`, {}),
                    `همراه شما در مسیر توان‌بخشی و استقلال هستیم.`,
                  ],
                }),
                (0, N.jsx)(`p`, { children: `مدیریت: محمدامین کر` }),
                (0, N.jsxs)(`span`, {
                  className: `flex gap-3 text-primary mt-3`,
                  children: [
                    (0, N.jsx)(E, { size: 19 }),
                    (0, N.jsx)(k, { size: 19 }),
                    (0, N.jsx)(A, { size: 19 }),
                  ],
                }),
              ],
            }),
            (0, N.jsxs)(`div`, {
              children: [
                (0, N.jsx)(`h3`, { children: `دسترسی سریع` }),
                (0, N.jsxs)(`ul`, {
                  children: [
                    P.slice(1, 5).map((e) =>
                      (0, N.jsx)(
                        `li`,
                        {
                          children: (0, N.jsx)(c, {
                            to: e.to,
                            children: e.label,
                          }),
                        },
                        e.to,
                      ),
                    ),
                    (0, N.jsx)(`li`, {
                      children: (0, N.jsx)(c, {
                        to: `/portal`,
                        children: `حساب کاربری و مدیریت`,
                      }),
                    }),
                  ],
                }),
              ],
            }),
            (0, N.jsxs)(`div`, {
              children: [
                (0, N.jsx)(`h3`, { children: `خدمات توان‌بخشی` }),
                (0, N.jsxs)(`ul`, {
                  children: [
                    (0, N.jsx)(`li`, {
                      children: (0, N.jsx)(c, {
                        to: `/services/$slug`,
                        params: { slug: `pediatric` },
                        children: `کاردرمانی کودکان`,
                      }),
                    }),
                    (0, N.jsx)(`li`, {
                      children: (0, N.jsx)(c, {
                        to: `/services/$slug`,
                        params: { slug: `physical` },
                        children: `کاردرمانی جسمی`,
                      }),
                    }),
                    (0, N.jsx)(`li`, {
                      children: (0, N.jsx)(c, {
                        to: `/services/$slug`,
                        params: { slug: `hand` },
                        children: `کاردرمانی دست`,
                      }),
                    }),
                    (0, N.jsx)(`li`, {
                      children: (0, N.jsx)(c, {
                        to: `/services/$slug`,
                        params: { slug: `elderly` },
                        children: `توان‌بخشی سالمندان`,
                      }),
                    }),
                  ],
                }),
              ],
            }),
            (0, N.jsxs)(`div`, {
              children: [
                (0, N.jsx)(`h3`, { children: `در ارتباط با ما` }),
                (0, N.jsxs)(`p`, {
                  children: [
                    `اطلاعات تماس و ساعات کاری`,
                    (0, N.jsx)(`br`, {}),
                    `پس از تأیید کلینیک درج می‌شود.`,
                  ],
                }),
                (0, N.jsxs)(c, {
                  to: `/contact`,
                  className: `flex items-center gap-2`,
                  children: [
                    (0, N.jsx)(O, { size: 14 }),
                    `صفحه تماس با ما`,
                    (0, N.jsx)(w, { size: 13 }),
                  ],
                }),
                (0, N.jsx)(c, { to: `/privacy`, children: `حریم خصوصی` }),
              ],
            }),
          ],
        }),
        (0, N.jsxs)(`div`, {
          className: `footer-bottom`,
          children: [
            (0, N.jsx)(`span`, {
              children: `تمامی حقوق این وب‌سایت متعلق به کلینیک رشد است.`,
            }),
            (0, N.jsx)(`span`, { children: `هر قدم کوچک، فرصتی برای رشد` }),
          ],
        }),
      ],
    }),
  });
}
function z({ title: e, description: t }) {
  return (0, N.jsx)(`section`, {
    className: `page-head`,
    children: (0, N.jsxs)(`div`, {
      className: `container`,
      children: [
        (0, N.jsxs)(`div`, {
          className: `breadcrumb`,
          children: [
            (0, N.jsx)(c, { to: `/`, children: `صفحه اصلی` }),
            ` / `,
            e,
          ],
        }),
        (0, N.jsx)(`h1`, { children: e }),
        t && (0, N.jsx)(`p`, { children: t }),
      ],
    }),
  });
}
export {
  k as a,
  T as c,
  m as d,
  z as i,
  w as l,
  R as n,
  O as o,
  I as r,
  E as s,
  L as t,
  C as u,
};
