import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as Button } from "./button-DNa9Cg5A.mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import {
  C as Activity,
  S as ArrowLeft,
  b as BookOpen,
  m as Hand,
  n as Users,
  p as HeartHandshake,
  w as Accessibility,
  x as Baby,
  y as Brain,
} from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/public-content-DjithbJ7.js
var import_jsx_runtime = require_jsx_runtime();
var serviceIcons = [
  Baby,
  Accessibility,
  Brain,
  Hand,
  Brain,
  HeartHandshake,
  Activity,
];
function ServiceGrid({ services, limit }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className: "service-grid",
    children: services.slice(0, limit).map((s, i) => {
      const Icon = serviceIcons[i % serviceIcons.length] ?? Activity;
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        Link,
        {
          className: "service-card",
          to: "/services/$slug",
          params: { slug: s.slug },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "service-visual",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
                  src:
                    s.image_url ||
                    (s.slug === "pediatric"
                      ? "/assets/clinic-care-BEsiSNGo.jpg"
                      : s.slug === "hand" || s.slug === "physical"
                        ? "/assets/hand-therapy-CMvdynAP.jpg"
                        : "/assets/therapy-room-CZhSc3sU.jpg"),
                  alt: s.title + "؛ تصویر توضیحی",
                  loading: "lazy",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                  className: "service-icon",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
                    size: 20,
                  }),
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "service-card-body",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                  children: s.title,
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                  children: s.description,
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                  className: "service-more",
                  children: [
                    "آشنایی با این خدمت",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
                      size: 15,
                    }),
                  ],
                }),
              ],
            }),
          ],
        },
        s.id,
      );
    }),
  });
}
function EmptyState({ type = "therapist" }) {
  const Icon = type === "article" ? BookOpen : Users;
  const text = {
    therapist:
      "معرفی اعضای تیم درمانی پس از تأیید اطلاعات حرفه‌ای آن‌ها منتشر می‌شود.",
    article: "مقالات آموزشی پس از بررسی و تأیید تخصصی منتشر می‌شوند.",
    gallery:
      "تصاویر واقعی کلینیک پس از تأیید و دریافت مجوزهای لازم منتشر می‌شوند.",
    appointment: "در حال حاضر نوبتی برای نمایش وجود ندارد.",
  }[type];
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "empty",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {}),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: text }),
    ],
  });
}
function TherapistGrid({ therapists }) {
  return therapists.length
    ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className: "service-grid",
        children: therapists.map((t) =>
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            Link,
            {
              className: "service-card",
              to: "/therapists/$id",
              params: { id: t.id },
              children: [
                t.image_url &&
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className: "service-visual",
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                      "img",
                      {
                        src: t.image_url,
                        alt: t.full_name,
                      },
                    ),
                  }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className: "service-card-body",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                      children: t.full_name,
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                      children: t.title,
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                      className: "service-more",
                      children: [
                        "مشاهده معرفی",
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
                          size: 15,
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            },
            t.id,
          ),
        ),
      })
    : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {});
}
function ArticleGrid({ articles }) {
  return articles.length
    ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className: "service-grid",
        children: articles.map((a) =>
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            Link,
            {
              className: "service-card",
              to: "/articles/$slug",
              params: { slug: a.slug },
              children: [
                a.image_url &&
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className: "service-visual",
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                      "img",
                      {
                        src: a.image_url,
                        alt: a.title,
                        loading: "lazy",
                      },
                    ),
                  }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className: "service-card-body",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                      className: "section-kicker",
                      children: a.category,
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                      children: a.title,
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                      children: a.summary,
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                      className: "service-more",
                      children: [
                        "مطالعه مقاله",
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
                          size: 15,
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            },
            a.id,
          ),
        ),
      })
    : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
        type: "article",
      });
}
function AllServicesLink() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
    variant: "link",
    asChild: true,
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
      to: "/services",
      children: [
        "مشاهده همه خدمات",
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {}),
      ],
    }),
  });
}
//#endregion
export {
  TherapistGrid as a,
  ServiceGrid as i,
  ArticleGrid as n,
  EmptyState as r,
  AllServicesLink as t,
};
