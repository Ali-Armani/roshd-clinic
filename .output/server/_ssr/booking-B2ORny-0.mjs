import { n as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { t as Button } from "./button-DNa9Cg5A.mjs";
import { g as CircleCheck } from "../_libs/lucide-react.mjs";
import { i as PageHeader } from "./clinic-shell-CYlgMWnh.mjs";
import {
  a as persianDate,
  i as patientSchema,
  o as persianTime,
  t as dateKey,
} from "./clinic-zrZL-Tq-.mjs";
import {
  n as getSlots,
  r as requestAppointment,
} from "./clinic.functions-BFZCWFt1.mjs";
import { t as Route } from "./booking-CD3a71ww.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/booking-B2ORny-0.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var labels = ["خدمت", "درمانگر", "تاریخ", "ساعت", "اطلاعات", "بررسی"];
function Booking() {
  const d = Route.useLoaderData();
  const search = Route.useSearch();
  const [step, setStep] = (0, import_react.useState)(search.service ? 1 : 0);
  const [service, setService] = (0, import_react.useState)(
    search.service ?? "",
  );
  const [therapist, setTherapist] = (0, import_react.useState)(
    search.therapist ?? "any",
  );
  const [slots, setSlots] = (0, import_react.useState)([]);
  const [loading, setLoading] = (0, import_react.useState)(false);
  const [day, setDay] = (0, import_react.useState)("");
  const [slot, setSlot] = (0, import_react.useState)(null);
  const [patient, setPatient] = (0, import_react.useState)({
    name: "",
    phone: "",
    visitType: "adult",
    note: "",
  });
  const [reference, setReference] = (0, import_react.useState)("");
  const [busy, setBusy] = (0, import_react.useState)(false);
  (0, import_react.useEffect)(() => {
    if (!service) return;
    setLoading(true);
    setSlot(null);
    setDay("");
    getSlots({
      data: {
        service,
        ...(therapist !== "any" ? { therapist } : {}),
      },
    })
      .then(setSlots)
      .catch(() => toast.error("دریافت زمان‌های خالی ممکن نشد."))
      .finally(() => setLoading(false));
  }, [service, therapist]);
  const names = (0, import_react.useMemo)(
    () => [
      ...new Map(
        slots.map((s) => [s.therapist_id, s.therapist_name]),
      ).entries(),
    ],
    [slots],
  );
  const days = [...new Set(slots.map((s) => dateKey(s.starts_at)))];
  const times = slots.filter((s) => dateKey(s.starts_at) === day);
  const selected = d.services.find((s) => s.id === service);
  async function submit() {
    const parsed = patientSchema.safeParse(patient);
    if (!parsed.success || !slot) {
      toast.error(
        parsed.error?.issues[0]?.message ?? "زمان نوبت را انتخاب کنید.",
      );
      return;
    }
    setBusy(true);
    const r = await requestAppointment({
      data: {
        ...parsed.data,
        service,
        therapist: slot.therapist_id,
        startsAt: slot.starts_at,
      },
    }).catch(() => ({ error: "ثبت درخواست ممکن نشد." }));
    setBusy(false);
    if ("error" in r) {
      toast.error(r.error);
      setStep(3);
      return;
    }
    setReference(r.reference);
  }
  if (reference)
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      import_jsx_runtime.Fragment,
      {
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
            title: "درخواست نوبت ثبت شد",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
            className: "section",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "container form-panel text-center",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
                  className: "mx-auto text-primary",
                  size: 48,
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                  children: "درخواست شما با موفقیت ثبت شد",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                  className: "notice",
                  children: [
                    "کد پیگیری: ",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
                      dir: "ltr",
                      children: reference,
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
                    "این درخواست پس از بررسی پذیرش تأیید می‌شود. پیامک خودکار هنوز برای کلینیک فعال نشده است.",
                  ],
                }),
              ],
            }),
          }),
        ],
      },
    );
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_jsx_runtime.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
          title: "رزرو نوبت آنلاین",
          description:
            "زمان‌ها از برنامه واقعی درمانگران نمایش داده می‌شوند و پس از تأیید پذیرش قطعی می‌شوند.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
          className: "section",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "container form-panel",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
                className: "steps",
                children: labels.map((l, i) =>
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                    "li",
                    {
                      className: "step " + (i <= step ? "current" : ""),
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                          className: "step-number",
                          children: new Intl.NumberFormat("fa-IR").format(
                            i + 1,
                          ),
                        }),
                        l,
                      ],
                    },
                    l,
                  ),
                ),
              }),
              step === 0 &&
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                      className: "mb-5",
                      children: "خدمت مورد نظر را انتخاب کنید",
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                      className: "choice-grid",
                      children: d.services.map((s) =>
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                          Button,
                          {
                            variant: service === s.id ? "default" : "outline",
                            onClick: () => {
                              setService(s.id);
                              setStep(1);
                            },
                            children: s.title,
                          },
                          s.id,
                        ),
                      ),
                    }),
                  ],
                }),
              step === 1 &&
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                      className: "mb-5",
                      children: "درمانگر را انتخاب کنید",
                    }),
                    loading
                      ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                          className: "loading",
                          children: "در حال بررسی زمان‌های خالی...",
                        })
                      : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                          className: "choice-grid",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                              Button,
                              {
                                variant:
                                  therapist === "any" ? "default" : "outline",
                                onClick: () => {
                                  setTherapist("any");
                                  setStep(2);
                                },
                                children: "اولین درمانگر در دسترس",
                              },
                            ),
                            names.map(([id, name]) =>
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                Button,
                                {
                                  variant:
                                    therapist === id ? "default" : "outline",
                                  onClick: () => {
                                    setTherapist(id);
                                    setStep(2);
                                  },
                                  children: name,
                                },
                                id,
                              ),
                            ),
                          ],
                        }),
                    !loading &&
                      !slots.length &&
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                        className: "notice",
                        children: [
                          "در حال حاضر زمان خالی برای «",
                          selected?.title,
                          "» ثبت نشده است. لطفاً بعداً دوباره بررسی کنید یا با پذیرش تماس بگیرید.",
                        ],
                      }),
                  ],
                }),
              step === 2 &&
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                      className: "mb-5",
                      children: "تاریخ را انتخاب کنید",
                    }),
                    loading
                      ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                          className: "loading",
                          children: "در حال بررسی...",
                        })
                      : days.length
                        ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                            className: "choice-grid",
                            children: days.map((k) => {
                              const first = slots.find(
                                (s) => dateKey(s.starts_at) === k,
                              );
                              return (
                                first &&
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                  Button,
                                  {
                                    variant: day === k ? "default" : "outline",
                                    onClick: () => {
                                      setDay(k);
                                      setStep(3);
                                    },
                                    children: persianDate(first.starts_at),
                                  },
                                  k,
                                )
                              );
                            }),
                          })
                        : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                            className: "notice",
                            children: "زمان خالی در سی روز آینده موجود نیست.",
                          }),
                  ],
                }),
              step === 3 &&
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                      className: "mb-5",
                      children: "ساعت را انتخاب کنید",
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                      className: "choice-grid",
                      children: times.map((s) =>
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                          Button,
                          {
                            variant: slot === s ? "default" : "outline",
                            onClick: () => {
                              setSlot(s);
                              setStep(4);
                            },
                            children: [
                              persianTime(s.starts_at),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                "br",
                                {},
                              ),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                "small",
                                { children: s.therapist_name },
                              ),
                            ],
                          },
                          s.therapist_id + s.starts_at,
                        ),
                      ),
                    }),
                  ],
                }),
              step === 4 &&
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className: "form-grid",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
                      className: "field",
                      children: [
                        "نام و نام خانوادگی",
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                          value: patient.name,
                          onChange: (e) =>
                            setPatient({
                              ...patient,
                              name: e.target.value,
                            }),
                          autoComplete: "name",
                        }),
                      ],
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
                      className: "field",
                      children: [
                        "شماره تلفن همراه",
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                          value: patient.phone,
                          onChange: (e) =>
                            setPatient({
                              ...patient,
                              phone: e.target.value,
                            }),
                          inputMode: "tel",
                          placeholder: "۰۹۱۲۳۴۵۶۷۸۹",
                        }),
                      ],
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
                      className: "field",
                      children: [
                        "نوع مراجعه",
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
                          value: patient.visitType,
                          onChange: (e) =>
                            setPatient({
                              ...patient,
                              visitType: e.target.value,
                            }),
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                              "option",
                              {
                                value: "adult",
                                children: "بزرگسال",
                              },
                            ),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                              "option",
                              {
                                value: "child",
                                children: "کودک",
                              },
                            ),
                          ],
                        }),
                      ],
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
                      className: "field field-full",
                      children: [
                        "توضیحات اختیاری",
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                          "textarea",
                          {
                            value: patient.note,
                            maxLength: 500,
                            onChange: (e) =>
                              setPatient({
                                ...patient,
                                note: e.target.value,
                              }),
                          },
                        ),
                      ],
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                      className: "field-full text-xs text-muted-foreground",
                      children:
                        "اطلاعات پزشکی حساس یا سوابق درمانی را در این فرم وارد نکنید.",
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                      className: "field-full",
                      onClick: () => {
                        const r = patientSchema.safeParse(patient);
                        if (r.success) setStep(5);
                        else
                          toast.error(
                            r.error.issues[0]?.message ??
                              "اطلاعات را بررسی کنید.",
                          );
                      },
                      children: "ادامه و بررسی",
                    }),
                  ],
                }),
              step === 5 &&
                slot &&
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                      children: "خلاصه درخواست",
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                      className: "notice",
                      children: [
                        "خدمت: ",
                        selected?.title,
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
                        "درمانگر: ",
                        slot.therapist_name,
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
                        "زمان: ",
                        persianDate(slot.starts_at),
                        "، ساعت",
                        " ",
                        persianTime(slot.starts_at),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
                        "مراجع: ",
                        patient.name,
                      ],
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                      onClick: submit,
                      disabled: busy,
                      children: busy ? "در حال ثبت..." : "ثبت درخواست نوبت",
                    }),
                  ],
                }),
              step > 0 &&
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className: "form-actions",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                    Button,
                    {
                      variant: "ghost",
                      onClick: () => setStep(step - 1),
                      children: "مرحله قبل",
                    },
                  ),
                }),
            ],
          }),
        }),
      ],
    },
  );
}
//#endregion
export { Booking as component };
