import { n as require_jsx_runtime } from "./_libs/react+tanstack__react-query.mjs";
import { t as Button } from "./_ssr/button-DNa9Cg5A.mjs";
import { x as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { _ as Check, v as CalendarDays } from "./_libs/lucide-react.mjs";
import { i as PageHeader } from "./_ssr/clinic-shell-CYlgMWnh.mjs";
import { c as serviceDescriptions } from "./_ssr/clinic-zrZL-Tq-.mjs";
import { t as Route } from "./_slug-CIEQp2ud.mjs";
import { a as TherapistGrid } from "./_ssr/public-content-DjithbJ7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_slug-BqMBZtPs.js
var import_jsx_runtime = require_jsx_runtime();
function Service() {
  const { service, therapists } = Route.useLoaderData();
  const info = serviceDescriptions[service.slug];
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_jsx_runtime.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
          title: service.title,
          description: service.description,
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
          className: "section",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "container intro-grid",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "prose",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                    children: "معرفی خدمت",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                    children: service.body || info?.intro,
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                    children: "چه افرادی ممکن است بهره‌مند شوند؟",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className: "check-list",
                    children: info?.benefits.map((x) =>
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                        "span",
                        {
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                              Check,
                              {},
                            ),
                            x,
                          ],
                        },
                        x,
                      ),
                    ),
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                    children: "روند ارزیابی و درمان",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                    children:
                      "ابتدا نیازها، توانایی‌ها و اهداف مراجع بررسی می‌شود. سپس برنامه‌ای متناسب با شرایط فرد پیشنهاد و در طول مسیر بازبینی می‌شود.",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                    children: "اهداف درمانی",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className: "check-list",
                    children: info?.goals.map((x) =>
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                        "span",
                        {
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                              Check,
                              {},
                            ),
                            x,
                          ],
                        },
                        x,
                      ),
                    ),
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                    className: "notice",
                    children:
                      "نتیجه توان‌بخشی برای هر فرد متفاوت است و روند درمان پس از ارزیابی تخصصی تعیین می‌شود.",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                    asChild: true,
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                      Link,
                      {
                        to: "/booking",
                        search: { service: service.id },
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                            CalendarDays,
                            {},
                          ),
                          "رزرو نوبت این خدمت",
                        ],
                      },
                    ),
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
                src:
                  service.image_url ||
                  (service.slug === "hand" || service.slug === "physical"
                    ? "/assets/hand-therapy-CMvdynAP.jpg"
                    : "/assets/clinic-care-BEsiSNGo.jpg"),
                alt: service.title + "؛ تصویر توضیحی",
              }),
            ],
          }),
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
          className: "section intro-band",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "container",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                className: "mb-6",
                children: "درمانگران این خدمت",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TherapistGrid, {
                therapists,
              }),
            ],
          }),
        }),
      ],
    },
  );
}
//#endregion
export { Service as component };
