import { n as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { t as Button } from "./button-DNa9Cg5A.mjs";
import {
  m as useRouterState,
  x as Link,
} from "../_libs/@tanstack/react-router+[...].mjs";
import {
  S as ArrowLeft,
  c as Phone,
  l as Menu,
  o as Sprout,
  p as HeartHandshake,
  r as UserRound,
  s as ShieldCheck,
  t as X,
  v as CalendarDays,
} from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/clinic-shell-CYlgMWnh.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var navigation = [
  {
    to: "/",
    label: "صفحه اصلی",
  },
  {
    to: "/about",
    label: "درباره کلینیک",
  },
  {
    to: "/services",
    label: "خدمات درمانی",
  },
  {
    to: "/therapists",
    label: "تیم درمانی",
  },
  {
    to: "/articles",
    label: "مقالات آموزشی",
  },
  {
    to: "/gallery",
    label: "گالری تصاویر",
  },
  {
    to: "/faq",
    label: "سؤالات متداول",
  },
  {
    to: "/contact",
    label: "تماس با ما",
  },
];
function Brand() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
    to: "/",
    className: "brand",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
        className: "brand-mark",
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sprout, {
          strokeWidth: 1.7,
        }),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
            className: "brand-name",
            children: "کلینیک رشد",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
            className: "brand-sub block",
            children: "کاردرمانی و توان‌بخشی تخصصی",
          }),
        ],
      }),
    ],
  });
}
function ClinicHeader() {
  const [open, setOpen] = (0, import_react.useState)(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_jsx_runtime.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
          className: "topbar",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "container",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                className: "flex items-center gap-2",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeartHandshake, {
                    size: 14,
                  }),
                  " همراه شما در مسیر رشد، استقلال و زندگی بهتر",
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                className: "topbar-extra",
                children: "مدیریت: محمدامین کر",
              }),
            ],
          }),
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
          className: "header",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "container header-inner",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
                className: "nav",
                "aria-label": "منوی اصلی",
                children: navigation.map((n) =>
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                    Link,
                    {
                      to: n.to,
                      className: path === n.to ? "active" : "",
                      children: n.label,
                    },
                    n.to,
                  ),
                ),
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "header-actions",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                    variant: "ghost",
                    size: "icon",
                    asChild: true,
                    className: "account-link",
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                      Link,
                      {
                        to: "/portal",
                        "aria-label": "ورود به حساب کاربری",
                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                          UserRound,
                          {},
                        ),
                      },
                    ),
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                    asChild: true,
                    className: "book-link",
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                      Link,
                      {
                        to: "/booking",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                            CalendarDays,
                            {},
                          ),
                          "رزرو نوبت آنلاین",
                        ],
                      },
                    ),
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                    variant: "ghost",
                    size: "icon",
                    className: "mobile-menu",
                    "aria-label": "باز کردن منو",
                    onClick: () => setOpen(true),
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                      Menu,
                      {},
                    ),
                  }),
                ],
              }),
            ],
          }),
        }),
        open &&
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            className: "mobile-drawer",
            onClick: () => setOpen(false),
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "drawer-inner",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": "منوی اصلی",
              onClick: (e) => e.stopPropagation(),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className: "flex items-center justify-between",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                      variant: "ghost",
                      size: "icon",
                      "aria-label": "بستن منو",
                      onClick: () => setOpen(false),
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                        X,
                        {},
                      ),
                    }),
                  ],
                }),
                navigation.map((n) =>
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                    Link,
                    {
                      to: n.to,
                      onClick: () => setOpen(false),
                      children: n.label,
                    },
                    n.to,
                  ),
                ),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                  asChild: true,
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
                    to: "/booking",
                    onClick: () => setOpen(false),
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                        CalendarDays,
                        {},
                      ),
                      "رزرو نوبت آنلاین",
                    ],
                  }),
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                  variant: "outline",
                  asChild: true,
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
                    to: "/portal",
                    onClick: () => setOpen(false),
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                        UserRound,
                        {},
                      ),
                      "حساب کاربری",
                    ],
                  }),
                }),
              ],
            }),
          }),
      ],
    },
  );
}
function AppointmentBand() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
    className: "appointment-band",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className: "container appointment-inner",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
              children: "برای شروع مسیر توان‌بخشی آماده‌اید؟",
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
              children:
                "اولین قدم را با یک ارزیابی تخصصی و برنامه‌ای متناسب با نیازهای خود بردارید.",
            }),
          ],
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
          variant: "secondary",
          size: "lg",
          asChild: true,
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
            to: "/booking",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, {}),
              "درخواست نوبت",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {}),
            ],
          }),
        }),
      ],
    }),
  });
}
function ClinicFooter() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
    className: "footer",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className: "container",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "footer-grid",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                  className: "mt-4",
                  children: [
                    "در کلینیک رشد، با توجه به نیازهای هر فرد،",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
                    "همراه شما در مسیر توان‌بخشی و استقلال هستیم.",
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                  children: "مدیریت: محمدامین کر",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                  className: "flex gap-3 text-primary mt-3",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                      HeartHandshake,
                      { size: 19 },
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
                      size: 19,
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sprout, {
                      size: 19,
                    }),
                  ],
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                  children: "دسترسی سریع",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
                  children: [
                    navigation.slice(1, 5).map((n) =>
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                        "li",
                        {
                          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                            Link,
                            {
                              to: n.to,
                              children: n.label,
                            },
                          ),
                        },
                        n.to,
                      ),
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                        Link,
                        {
                          to: "/portal",
                          children: "حساب کاربری و مدیریت",
                        },
                      ),
                    }),
                  ],
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                  children: "خدمات توان‌بخشی",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                        Link,
                        {
                          to: "/services/$slug",
                          params: { slug: "pediatric" },
                          children: "کاردرمانی کودکان",
                        },
                      ),
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                        Link,
                        {
                          to: "/services/$slug",
                          params: { slug: "physical" },
                          children: "کاردرمانی جسمی",
                        },
                      ),
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                        Link,
                        {
                          to: "/services/$slug",
                          params: { slug: "hand" },
                          children: "کاردرمانی دست",
                        },
                      ),
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                        Link,
                        {
                          to: "/services/$slug",
                          params: { slug: "elderly" },
                          children: "توان‌بخشی سالمندان",
                        },
                      ),
                    }),
                  ],
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                  children: "در ارتباط با ما",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                  children: [
                    "اطلاعات تماس و ساعات کاری",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
                    "پس از تأیید کلینیک درج می‌شود.",
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
                  to: "/contact",
                  className: "flex items-center gap-2",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
                      size: 14,
                    }),
                    "صفحه تماس با ما",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
                      size: 13,
                    }),
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
                  to: "/privacy",
                  children: "حریم خصوصی",
                }),
              ],
            }),
          ],
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "footer-bottom",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
              children: "تمامی حقوق این وب‌سایت متعلق به کلینیک رشد است.",
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
              children: "هر قدم کوچک، فرصتی برای رشد",
            }),
          ],
        }),
      ],
    }),
  });
}
function PageHeader({ title, description }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
    className: "page-head",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className: "container",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "breadcrumb",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
              to: "/",
              children: "صفحه اصلی",
            }),
            " / ",
            title,
          ],
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: title }),
        description &&
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
            children: description,
          }),
      ],
    }),
  });
}
//#endregion
export {
  PageHeader as i,
  ClinicFooter as n,
  ClinicHeader as r,
  AppointmentBand as t,
};
