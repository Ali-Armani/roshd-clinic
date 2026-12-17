import { n as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { t as Button } from "./button-DNa9Cg5A.mjs";
import {
  c as Phone,
  d as Mail,
  h as Clock,
  u as MapPin,
} from "../_libs/lucide-react.mjs";
import { i as PageHeader } from "./clinic-shell-CYlgMWnh.mjs";
import { n as object, r as string } from "../_libs/zod.mjs";
import { n as faNumber, s as phoneSchema } from "./clinic-zrZL-Tq-.mjs";
import { i as submitContact } from "./clinic.functions-BFZCWFt1.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Route } from "./contact-Cn0ifY9q.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-VGFPYW42.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var schema = object({
  name: string().trim().min(2, "نام را وارد کنید.").max(100),
  phone: phoneSchema,
  subject: string().trim().min(2, "موضوع پیام را وارد کنید.").max(150),
  message: string().trim().min(5, "متن پیام را کامل‌تر بنویسید.").max(2e3),
});
function Contact() {
  const settings = Route.useLoaderData().settings.find(
    (s) => s.key === "contact",
  )?.value;
  const [busy, setBusy] = (0, import_react.useState)(false);
  const pending = "پس از تأیید کلینیک درج می‌شود";
  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const parsed = schema.safeParse(Object.fromEntries(f));
    if (!parsed.success) {
      toast.error(
        parsed.error.issues[0]?.message ?? "اطلاعات فرم را بررسی کنید.",
      );
      return;
    }
    setBusy(true);
    const { error } = await submitContact({ data: parsed.data }).catch(() => ({
      error: "ارسال پیام ممکن نشد. لطفاً دوباره تلاش کنید.",
    }));
    setBusy(false);
    if (error) {
      toast.error(error);
      return;
    }
    form.reset();
    toast.success(
      "پیام شما با موفقیت ثبت شد. پذیرش کلینیک با شما تماس می‌گیرد.",
    );
  }
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_jsx_runtime.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
          title: "تماس با ما",
          description:
            "برای پرسش درباره خدمات یا رزرو نوبت، پیام خود را ارسال کنید.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
          className: "section",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "container intro-grid",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "prose",
                children: [
                  [
                    [MapPin, "نشانی", settings?.["address"]],
                    [
                      Phone,
                      "شماره تماس",
                      settings?.["phone"] ? faNumber(settings["phone"]) : "",
                    ],
                    [Mail, "رایانامه", settings?.["email"]],
                    [Clock, "ساعات کاری", settings?.["hours"]],
                  ].map(([Icon, label, value]) => {
                    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                      "p",
                      {
                        className: "flex gap-3 items-center",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
                            className: "text-primary",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                            "strong",
                            { children: [String(label), ":"] },
                          ),
                          " ",
                          String(value || pending),
                        ],
                      },
                      String(label),
                    );
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className: "empty",
                    children: "نقشه پس از ثبت نشانی کلینیک نمایش داده می‌شود.",
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
                className: "form-panel form-grid",
                onSubmit: submit,
                noValidate: true,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
                    className: "field",
                    children: [
                      "نام",
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                        name: "name",
                        autoComplete: "name",
                        required: true,
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
                    className: "field",
                    children: [
                      "شماره تماس",
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                        name: "phone",
                        inputMode: "tel",
                        placeholder: "۰۹۱۲۳۴۵۶۷۸۹",
                        required: true,
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
                    className: "field field-full",
                    children: [
                      "موضوع پیام",
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                        name: "subject",
                        required: true,
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
                    className: "field field-full",
                    children: [
                      "متن پیام",
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
                        name: "message",
                        required: true,
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                    className: "field-full text-xs text-muted-foreground",
                    children:
                      "لطفاً اطلاعات پزشکی حساس را در این فرم وارد نکنید.",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                    disabled: busy,
                    className: "field-full",
                    children: busy ? "در حال ارسال..." : "ارسال پیام",
                  }),
                ],
              }),
            ],
          }),
        }),
      ],
    },
  );
}
//#endregion
export { Contact as component };
