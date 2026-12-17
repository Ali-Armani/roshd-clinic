import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as Button } from "./button-DNa9Cg5A.mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { S as ArrowLeft, _ as Check } from "../_libs/lucide-react.mjs";
import {
  i as PageHeader,
  t as AppointmentBand,
} from "./clinic-shell-CYlgMWnh.mjs";
import { t as therapy_room_default } from "./therapy-room-Bmrxefbo.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/about-Bk3yvp24.js
var import_jsx_runtime = require_jsx_runtime();
function About() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_jsx_runtime.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
          title: "درباره کلینیک",
          description:
            "کلینیک رشد با مدیریت محمدامین کر، با هدف ارتقای استقلال، مشارکت و کیفیت زندگی مراجعان فعالیت می‌کند.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
          className: "section",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "container intro-grid",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "intro-copy",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                    className: "section-kicker",
                    children: "مأموریت ما",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                    children: "همراهی تخصصی، متناسب با نیاز هر فرد",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                    children:
                      "در کلینیک رشد، توان‌بخشی با شناخت توانایی‌ها، چالش‌ها و اهداف هر مراجع آغاز می‌شود. برنامه درمانی پس از ارزیابی و با مشارکت مراجع و خانواده طراحی می‌شود.",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className: "check-list",
                    children: [
                      "ارزیابی تخصصی و جامع",
                      "برنامه درمانی فردمحور",
                      "همراهی خانواده",
                      "رویکرد مبتنی بر شواهد",
                      "محیط مناسب و ایمن",
                      "توجه به کیفیت زندگی",
                    ].map((x) =>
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
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                    asChild: true,
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                      Link,
                      {
                        to: "/services",
                        children: [
                          "آشنایی با خدمات",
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
                    alt: "تصویر توضیحی از اتاق کاردرمانی",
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
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppointmentBand, {}),
      ],
    },
  );
}
//#endregion
export { About as component };
