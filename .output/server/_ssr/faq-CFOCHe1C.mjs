import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { i as PageHeader } from "./clinic-shell-CYlgMWnh.mjs";
import { t as Route } from "./faq-bBt_LPAT.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/faq-CFOCHe1C.js
var import_jsx_runtime = require_jsx_runtime();
var defaults = [
  [
    "کاردرمانی چیست؟",
    "کاردرمانی به افراد کمک می‌کند در فعالیت‌های روزمره، یادگیری، کار، بازی و مراقبت از خود مشارکت بیشتری داشته باشند.",
  ],
  [
    "چه افرادی به کاردرمانی نیاز دارند؟",
    "کودکان، بزرگسالان و سالمندانی که در انجام فعالیت‌های روزمره با دشواری روبه‌رو هستند ممکن است از ارزیابی کاردرمانی بهره‌مند شوند.",
  ],
  [
    "تفاوت کاردرمانی و فیزیوتراپی چیست؟",
    "کاردرمانی بر توانایی فرد در انجام فعالیت‌های معنادار و روزمره تمرکز دارد. نیاز هر فرد پس از ارزیابی مشخص می‌شود.",
  ],
  [
    "اولین جلسه کاردرمانی چگونه انجام می‌شود؟",
    "در جلسه نخست، نیازها، توانایی‌ها و اهداف مراجع بررسی می‌شود.",
  ],
  [
    "چگونه می‌توان نوبت رزرو کرد؟",
    "از بخش رزرو نوبت آنلاین، خدمت و زمان خالی را انتخاب کنید. درخواست پس از بررسی پذیرش تأیید می‌شود.",
  ],
  [
    "چگونه می‌توان نوبت را تغییر داد؟",
    "برای تغییر نوبت با پذیرش کلینیک تماس بگیرید یا از حساب کاربری خود درخواست لغو ثبت کنید.",
  ],
  [
    "هزینه خدمات چگونه محاسبه می‌شود؟",
    "اطلاعات هزینه‌ها پس از تأیید کلینیک اعلام می‌شود.",
  ],
];
function Page() {
  const items = Route.useLoaderData().content.filter((c) => c.kind === "faq");
  const list = items.length ? items.map((i) => [i.title, i.body]) : defaults;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_jsx_runtime.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
          title: "سؤالات متداول",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
          className: "section",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            className: "container prose",
            children: list.map(([q, a]) =>
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                "details",
                {
                  className: "faq-item",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
                      children: q,
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                      children: a,
                    }),
                  ],
                },
                q,
              ),
            ),
          }),
        }),
      ],
    },
  );
}
//#endregion
export { Page as component };
