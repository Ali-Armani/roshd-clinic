import { r as e, t } from "./jsx-runtime-BkSabwWG.js";
import { N as n } from "./matchContext-N8S3KqoB.js";
import { i as r, r as i } from "./preload-helper-Dy6nZ-FD.js";
import { t as a } from "./button-sjC54sVt.js";
import { i as o, u as s } from "./clinic-shell-BZOVimL7.js";
import { a as c, i as l, o as u, t as d } from "./clinic-CaXQWiC6.js";
import { f, u as p } from "./index-Dy54oHlt.js";
var m = s(`circle-check`, [
    [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
    [`path`, { d: `m9 12 2 2 4-4`, key: `dzmm74` }],
  ]),
  h = e(n()),
  g = t(),
  _ = [`خدمت`, `درمانگر`, `تاریخ`, `ساعت`, `اطلاعات`, `بررسی`];
function v() {
  let e = p.useLoaderData(),
    t = p.useSearch(),
    [n, s] = (0, h.useState)(+!!t.service),
    [v, y] = (0, h.useState)(t.service ?? ``),
    [b, x] = (0, h.useState)(t.therapist ?? `any`),
    [S, C] = (0, h.useState)([]),
    [w, T] = (0, h.useState)(!1),
    [E, D] = (0, h.useState)(``),
    [O, k] = (0, h.useState)(null),
    [A, j] = (0, h.useState)({
      name: ``,
      phone: ``,
      visitType: `adult`,
      note: ``,
    }),
    [M, N] = (0, h.useState)(``),
    [P, F] = (0, h.useState)(!1);
  (0, h.useEffect)(() => {
    v &&
      (T(!0),
      k(null),
      D(``),
      i({ data: { service: v, ...(b === `any` ? {} : { therapist: b }) } })
        .then(C)
        .catch(() => f.error(`دریافت زمان‌های خالی ممکن نشد.`))
        .finally(() => T(!1)));
  }, [v, b]);
  let I = (0, h.useMemo)(
      () => [
        ...new Map(S.map((e) => [e.therapist_id, e.therapist_name])).entries(),
      ],
      [S],
    ),
    L = [...new Set(S.map((e) => d(e.starts_at)))],
    R = S.filter((e) => d(e.starts_at) === E),
    z = e.services.find((e) => e.id === v);
  async function B() {
    let e = l.safeParse(A);
    if (!e.success || !O) {
      f.error(e.error?.issues[0]?.message ?? `زمان نوبت را انتخاب کنید.`);
      return;
    }
    F(!0);
    let t = await r({
      data: {
        ...e.data,
        service: v,
        therapist: O.therapist_id,
        startsAt: O.starts_at,
      },
    }).catch(() => ({ error: `ثبت درخواست ممکن نشد.` }));
    if ((F(!1), `error` in t)) {
      (f.error(t.error), s(3));
      return;
    }
    N(t.reference);
  }
  return M
    ? (0, g.jsxs)(g.Fragment, {
        children: [
          (0, g.jsx)(o, { title: `درخواست نوبت ثبت شد` }),
          (0, g.jsx)(`section`, {
            className: `section`,
            children: (0, g.jsxs)(`div`, {
              className: `container form-panel text-center`,
              children: [
                (0, g.jsx)(m, { className: `mx-auto text-primary`, size: 48 }),
                (0, g.jsx)(`h2`, { children: `درخواست شما با موفقیت ثبت شد` }),
                (0, g.jsxs)(`p`, {
                  className: `notice`,
                  children: [
                    `کد پیگیری: `,
                    (0, g.jsx)(`strong`, { dir: `ltr`, children: M }),
                    (0, g.jsx)(`br`, {}),
                    `این درخواست پس از بررسی پذیرش تأیید می‌شود. پیامک خودکار هنوز برای کلینیک فعال نشده است.`,
                  ],
                }),
              ],
            }),
          }),
        ],
      })
    : (0, g.jsxs)(g.Fragment, {
        children: [
          (0, g.jsx)(o, {
            title: `رزرو نوبت آنلاین`,
            description: `زمان‌ها از برنامه واقعی درمانگران نمایش داده می‌شوند و پس از تأیید پذیرش قطعی می‌شوند.`,
          }),
          (0, g.jsx)(`section`, {
            className: `section`,
            children: (0, g.jsxs)(`div`, {
              className: `container form-panel`,
              children: [
                (0, g.jsx)(`ol`, {
                  className: `steps`,
                  children: _.map((e, t) =>
                    (0, g.jsxs)(
                      `li`,
                      {
                        className: `step ` + (t <= n ? `current` : ``),
                        children: [
                          (0, g.jsx)(`span`, {
                            className: `step-number`,
                            children: new Intl.NumberFormat(`fa-IR`).format(
                              t + 1,
                            ),
                          }),
                          e,
                        ],
                      },
                      e,
                    ),
                  ),
                }),
                n === 0 &&
                  (0, g.jsxs)(`div`, {
                    children: [
                      (0, g.jsx)(`h2`, {
                        className: `mb-5`,
                        children: `خدمت مورد نظر را انتخاب کنید`,
                      }),
                      (0, g.jsx)(`div`, {
                        className: `choice-grid`,
                        children: e.services.map((e) =>
                          (0, g.jsx)(
                            a,
                            {
                              variant: v === e.id ? `default` : `outline`,
                              onClick: () => {
                                (y(e.id), s(1));
                              },
                              children: e.title,
                            },
                            e.id,
                          ),
                        ),
                      }),
                    ],
                  }),
                n === 1 &&
                  (0, g.jsxs)(`div`, {
                    children: [
                      (0, g.jsx)(`h2`, {
                        className: `mb-5`,
                        children: `درمانگر را انتخاب کنید`,
                      }),
                      w
                        ? (0, g.jsx)(`p`, {
                            className: `loading`,
                            children: `در حال بررسی زمان‌های خالی...`,
                          })
                        : (0, g.jsxs)(`div`, {
                            className: `choice-grid`,
                            children: [
                              (0, g.jsx)(a, {
                                variant: b === `any` ? `default` : `outline`,
                                onClick: () => {
                                  (x(`any`), s(2));
                                },
                                children: `اولین درمانگر در دسترس`,
                              }),
                              I.map(([e, t]) =>
                                (0, g.jsx)(
                                  a,
                                  {
                                    variant: b === e ? `default` : `outline`,
                                    onClick: () => {
                                      (x(e), s(2));
                                    },
                                    children: t,
                                  },
                                  e,
                                ),
                              ),
                            ],
                          }),
                      !w &&
                        !S.length &&
                        (0, g.jsxs)(`p`, {
                          className: `notice`,
                          children: [
                            `در حال حاضر زمان خالی برای «`,
                            z?.title,
                            `» ثبت نشده است. لطفاً بعداً دوباره بررسی کنید یا با پذیرش تماس بگیرید.`,
                          ],
                        }),
                    ],
                  }),
                n === 2 &&
                  (0, g.jsxs)(`div`, {
                    children: [
                      (0, g.jsx)(`h2`, {
                        className: `mb-5`,
                        children: `تاریخ را انتخاب کنید`,
                      }),
                      w
                        ? (0, g.jsx)(`p`, {
                            className: `loading`,
                            children: `در حال بررسی...`,
                          })
                        : L.length
                          ? (0, g.jsx)(`div`, {
                              className: `choice-grid`,
                              children: L.map((e) => {
                                let t = S.find((t) => d(t.starts_at) === e);
                                return (
                                  t &&
                                  (0, g.jsx)(
                                    a,
                                    {
                                      variant: E === e ? `default` : `outline`,
                                      onClick: () => {
                                        (D(e), s(3));
                                      },
                                      children: c(t.starts_at),
                                    },
                                    e,
                                  )
                                );
                              }),
                            })
                          : (0, g.jsx)(`p`, {
                              className: `notice`,
                              children: `زمان خالی در سی روز آینده موجود نیست.`,
                            }),
                    ],
                  }),
                n === 3 &&
                  (0, g.jsxs)(`div`, {
                    children: [
                      (0, g.jsx)(`h2`, {
                        className: `mb-5`,
                        children: `ساعت را انتخاب کنید`,
                      }),
                      (0, g.jsx)(`div`, {
                        className: `choice-grid`,
                        children: R.map((e) =>
                          (0, g.jsxs)(
                            a,
                            {
                              variant: O === e ? `default` : `outline`,
                              onClick: () => {
                                (k(e), s(4));
                              },
                              children: [
                                u(e.starts_at),
                                (0, g.jsx)(`br`, {}),
                                (0, g.jsx)(`small`, {
                                  children: e.therapist_name,
                                }),
                              ],
                            },
                            e.therapist_id + e.starts_at,
                          ),
                        ),
                      }),
                    ],
                  }),
                n === 4 &&
                  (0, g.jsxs)(`div`, {
                    className: `form-grid`,
                    children: [
                      (0, g.jsxs)(`label`, {
                        className: `field`,
                        children: [
                          `نام و نام خانوادگی`,
                          (0, g.jsx)(`input`, {
                            value: A.name,
                            onChange: (e) => j({ ...A, name: e.target.value }),
                            autoComplete: `name`,
                          }),
                        ],
                      }),
                      (0, g.jsxs)(`label`, {
                        className: `field`,
                        children: [
                          `شماره تلفن همراه`,
                          (0, g.jsx)(`input`, {
                            value: A.phone,
                            onChange: (e) => j({ ...A, phone: e.target.value }),
                            inputMode: `tel`,
                            placeholder: `۰۹۱۲۳۴۵۶۷۸۹`,
                          }),
                        ],
                      }),
                      (0, g.jsxs)(`label`, {
                        className: `field`,
                        children: [
                          `نوع مراجعه`,
                          (0, g.jsxs)(`select`, {
                            value: A.visitType,
                            onChange: (e) =>
                              j({ ...A, visitType: e.target.value }),
                            children: [
                              (0, g.jsx)(`option`, {
                                value: `adult`,
                                children: `بزرگسال`,
                              }),
                              (0, g.jsx)(`option`, {
                                value: `child`,
                                children: `کودک`,
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, g.jsxs)(`label`, {
                        className: `field field-full`,
                        children: [
                          `توضیحات اختیاری`,
                          (0, g.jsx)(`textarea`, {
                            value: A.note,
                            maxLength: 500,
                            onChange: (e) => j({ ...A, note: e.target.value }),
                          }),
                        ],
                      }),
                      (0, g.jsx)(`p`, {
                        className: `field-full text-xs text-muted-foreground`,
                        children: `اطلاعات پزشکی حساس یا سوابق درمانی را در این فرم وارد نکنید.`,
                      }),
                      (0, g.jsx)(a, {
                        className: `field-full`,
                        onClick: () => {
                          let e = l.safeParse(A);
                          e.success
                            ? s(5)
                            : f.error(
                                e.error.issues[0]?.message ??
                                  `اطلاعات را بررسی کنید.`,
                              );
                        },
                        children: `ادامه و بررسی`,
                      }),
                    ],
                  }),
                n === 5 &&
                  O &&
                  (0, g.jsxs)(`div`, {
                    children: [
                      (0, g.jsx)(`h2`, { children: `خلاصه درخواست` }),
                      (0, g.jsxs)(`div`, {
                        className: `notice`,
                        children: [
                          `خدمت: `,
                          z?.title,
                          (0, g.jsx)(`br`, {}),
                          `درمانگر: `,
                          O.therapist_name,
                          (0, g.jsx)(`br`, {}),
                          `زمان: `,
                          c(O.starts_at),
                          `، ساعت`,
                          ` `,
                          u(O.starts_at),
                          (0, g.jsx)(`br`, {}),
                          `مراجع: `,
                          A.name,
                        ],
                      }),
                      (0, g.jsx)(a, {
                        onClick: B,
                        disabled: P,
                        children: P ? `در حال ثبت...` : `ثبت درخواست نوبت`,
                      }),
                    ],
                  }),
                n > 0 &&
                  (0, g.jsx)(`div`, {
                    className: `form-actions`,
                    children: (0, g.jsx)(a, {
                      variant: `ghost`,
                      onClick: () => s(n - 1),
                      children: `مرحله قبل`,
                    }),
                  }),
              ],
            }),
          }),
        ],
      });
}
export { v as component };
