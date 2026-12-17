import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as Button } from "./button-DNa9Cg5A.mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import {
  S as ArrowLeft,
  _ as Check,
  a as Stethoscope,
  i as UserRoundCheck,
  p as HeartHandshake,
  s as ShieldCheck,
  v as CalendarDays,
} from "../_libs/lucide-react.mjs";
import { t as AppointmentBand } from "./clinic-shell-CYlgMWnh.mjs";
import { n as clinic_care_default, t as Route } from "./routes-iv09YQTh.mjs";
import { t as therapy_room_default } from "./therapy-room-Bmrxefbo.mjs";
import {
  a as TherapistGrid,
  i as ServiceGrid,
  n as ArticleGrid,
  t as AllServicesLink,
} from "./public-content-DjithbJ7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CWNZl7Bp.js
var import_jsx_runtime = require_jsx_runtime();
function Home() {
  const data = Route.useLoaderData();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_jsx_runtime.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
          className: "hero",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
              className: "hero-image",
              src: clinic_care_default,
              alt: "تصویر توضیحی از همراهی درمانگر با کودک در تمرین مهارت‌های ظریف",
              fetchPriority: "high",
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
              className: "container hero-content",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "hero-copy",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className: "eyebrow",
                    children: "کلینیک رشد، همراه مسیر توانایی شما",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
                    children: [
                      "هر قدم به سوی توانایی،",
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                        children: "یک شروع تازه است",
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                    children:
                      "در کلینیک رشد، با همراهی تیم تخصصی کاردرمانی و توان‌بخشی، برای بهبود عملکرد، افزایش استقلال و ارتقای کیفیت زندگی شما تلاش می‌کنیم.",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "hero-buttons",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                        size: "lg",
                        asChild: true,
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
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                ArrowLeft,
                                {},
                              ),
                            ],
                          },
                        ),
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                        variant: "outline",
                        size: "lg",
                        asChild: true,
                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                          Link,
                          {
                            to: "/services",
                            children: [
                              "آشنایی با خدمات ما",
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                ArrowLeft,
                                {},
                              ),
                            ],
                          },
                        ),
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "hero-reassurance",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                            ShieldCheck,
                            { size: 15 },
                          ),
                          "مراقبت فردمحور و تخصصی",
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                            HeartHandshake,
                            { size: 15 },
                          ),
                          "همراه کودک، بزرگسال و سالمند",
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
              className: "image-caption",
              children: "تصویر توضیحی؛ نمای واقعی کلینیک نیست",
            }),
          ],
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
          className: "values-strip",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            className: "container values-inner",
            children: [
              {
                icon: Stethoscope,
                title: "ارزیابی تخصصی و جامع",
                text: "شناخت دقیق نیازها و توانایی‌ها",
              },
              {
                icon: UserRoundCheck,
                title: "برنامه درمانی فردمحور",
                text: "متناسب با شرایط هر فرد",
              },
              {
                icon: HeartHandshake,
                title: "همراهی با شما و خانواده",
                text: "در تمام مسیر توان‌بخشی",
              },
              {
                icon: ShieldCheck,
                title: "محیطی امن و آرام",
                text: "با توجه به آسایش مراجعان",
              },
            ].map((v) =>
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                "div",
                {
                  className: "value",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                      className: "value-icon",
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                        v.icon,
                        { size: 22 },
                      ),
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
                          children: v.title,
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                          children: v.text,
                        }),
                      ],
                    }),
                  ],
                },
                v.title,
              ),
            ),
          }),
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
          className: "section",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "container",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "section-heading",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                        className: "section-kicker",
                        children: "خدمات تخصصی کلینیک رشد",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                        children: "برای هر نیاز، یک مسیر رشد",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        children:
                          "مراقبتی متناسب با نیازهای شما، در هر مرحله از زندگی",
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                    AllServicesLink,
                    {},
                  ),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceGrid, {
                services: data.services,
                limit: 4,
              }),
            ],
          }),
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
          className: "section intro-band",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "container intro-grid",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "intro-copy",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                    className: "section-kicker",
                    children: "درباره کلینیک رشد",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                    children: "با هم، به سوی استقلال بیشتر",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                    children:
                      "به کلینیک رشد خوش آمدید. باور داریم هر فرد مسیر منحصربه‌فردی برای رشد و توانایی دارد. با ارزیابی دقیق، برنامه‌ریزی فردمحور و همراهی خانواده، برای مشارکت بهتر شما در فعالیت‌های روزمره تلاش می‌کنیم.",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className: "check-list",
                    children: [
                      "رویکرد علمی و مبتنی بر شواهد",
                      "توجه به کیفیت زندگی",
                      "همراهی خانواده در درمان",
                      "احترام به نیازهای هر فرد",
                    ].map((t) =>
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                        "span",
                        {
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                              Check,
                              {},
                            ),
                            t,
                          ],
                        },
                        t,
                      ),
                    ),
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                    variant: "outline",
                    asChild: true,
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                      Link,
                      {
                        to: "/about",
                        children: [
                          "بیشتر با ما آشنا شوید",
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                            ArrowLeft,
                            {},
                          ),
                        ],
                      },
                    ),
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "relative",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
                    src: therapy_room_default,
                    alt: "تصویر توضیحی از فضای مناسب کاردرمانی کودکان",
                    loading: "lazy",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                    className: "image-caption",
                    children: "تصویر توضیحی",
                  }),
                ],
              }),
            ],
          }),
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
          className: "section",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "container",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "section-heading",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                        className: "section-kicker",
                        children: "همراهان مسیر توان‌بخشی",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                        children: "تیم درمانی کلینیک رشد",
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                    variant: "link",
                    asChild: true,
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                      Link,
                      {
                        to: "/therapists",
                        children: [
                          "آشنایی با تیم درمانی",
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                            ArrowLeft,
                            {},
                          ),
                        ],
                      },
                    ),
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TherapistGrid, {
                therapists: data.therapists,
              }),
            ],
          }),
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppointmentBand, {}),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
          className: "section",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "container",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "section-heading",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                        className: "section-kicker",
                        children: "آگاهی، اولین قدم رشد",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                        children: "مطالب آموزشی و تازه‌ها",
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                    variant: "link",
                    asChild: true,
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                      Link,
                      {
                        to: "/articles",
                        children: [
                          "همه مقالات",
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                            ArrowLeft,
                            {},
                          ),
                        ],
                      },
                    ),
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArticleGrid, {
                articles: data.content
                  .filter((c) => c.kind === "article")
                  .slice(0, 3),
              }),
            ],
          }),
        }),
      ],
    },
  );
}
//#endregion
export { Home as component };
