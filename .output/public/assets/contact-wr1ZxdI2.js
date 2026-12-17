import { r as e, t } from "./jsx-runtime-BkSabwWG.js";
import { N as n } from "./matchContext-N8S3KqoB.js";
import { a as r } from "./preload-helper-Dy6nZ-FD.js";
import { t as i } from "./button-sjC54sVt.js";
import { i as a, o, u as s } from "./clinic-shell-BZOVimL7.js";
import { d as c, n as l, s as u, u as d } from "./clinic-CaXQWiC6.js";
import { f, l as p } from "./index-Dy54oHlt.js";
var m = s(`clock`, [
    [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
    [`path`, { d: `M12 6v6l4 2`, key: `mmk7yg` }],
  ]),
  h = s(`mail`, [
    [`path`, { d: `m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7`, key: `132q7q` }],
    [
      `rect`,
      { x: `2`, y: `4`, width: `20`, height: `16`, rx: `2`, key: `izxlao` },
    ],
  ]),
  g = s(`map-pin`, [
    [
      `path`,
      {
        d: `M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0`,
        key: `1r0f0z`,
      },
    ],
    [`circle`, { cx: `12`, cy: `10`, r: `3`, key: `ilqhr7` }],
  ]),
  _ = e(n()),
  v = t(),
  y = d({
    name: c().trim().min(2, `نام را وارد کنید.`).max(100),
    phone: u,
    subject: c().trim().min(2, `موضوع پیام را وارد کنید.`).max(150),
    message: c().trim().min(5, `متن پیام را کامل‌تر بنویسید.`).max(2e3),
  });
function b() {
  let e = p.useLoaderData().settings.find((e) => e.key === `contact`)?.value,
    [t, n] = (0, _.useState)(!1);
  async function s(e) {
    e.preventDefault();
    let t = e.currentTarget,
      i = new FormData(t),
      a = y.safeParse(Object.fromEntries(i));
    if (!a.success) {
      f.error(a.error.issues[0]?.message ?? `اطلاعات فرم را بررسی کنید.`);
      return;
    }
    n(!0);
    let { error: o } = await r({ data: a.data }).catch(() => ({
      error: `ارسال پیام ممکن نشد. لطفاً دوباره تلاش کنید.`,
    }));
    if ((n(!1), o)) {
      f.error(o);
      return;
    }
    (t.reset(),
      f.success(
        `پیام شما با موفقیت ثبت شد. پذیرش کلینیک با شما تماس می‌گیرد.`,
      ));
  }
  return (0, v.jsxs)(v.Fragment, {
    children: [
      (0, v.jsx)(a, {
        title: `تماس با ما`,
        description: `برای پرسش درباره خدمات یا رزرو نوبت، پیام خود را ارسال کنید.`,
      }),
      (0, v.jsx)(`section`, {
        className: `section`,
        children: (0, v.jsxs)(`div`, {
          className: `container intro-grid`,
          children: [
            (0, v.jsxs)(`div`, {
              className: `prose`,
              children: [
                [
                  [g, `نشانی`, e?.address],
                  [o, `شماره تماس`, e?.phone ? l(e.phone) : ``],
                  [h, `رایانامه`, e?.email],
                  [m, `ساعات کاری`, e?.hours],
                ].map(([e, t, n]) =>
                  (0, v.jsxs)(
                    `p`,
                    {
                      className: `flex gap-3 items-center`,
                      children: [
                        (0, v.jsx)(e, { className: `text-primary` }),
                        (0, v.jsxs)(`strong`, { children: [String(t), `:`] }),
                        ` `,
                        String(n || `پس از تأیید کلینیک درج می‌شود`),
                      ],
                    },
                    String(t),
                  ),
                ),
                (0, v.jsx)(`div`, {
                  className: `empty`,
                  children: `نقشه پس از ثبت نشانی کلینیک نمایش داده می‌شود.`,
                }),
              ],
            }),
            (0, v.jsxs)(`form`, {
              className: `form-panel form-grid`,
              onSubmit: s,
              noValidate: !0,
              children: [
                (0, v.jsxs)(`label`, {
                  className: `field`,
                  children: [
                    `نام`,
                    (0, v.jsx)(`input`, {
                      name: `name`,
                      autoComplete: `name`,
                      required: !0,
                    }),
                  ],
                }),
                (0, v.jsxs)(`label`, {
                  className: `field`,
                  children: [
                    `شماره تماس`,
                    (0, v.jsx)(`input`, {
                      name: `phone`,
                      inputMode: `tel`,
                      placeholder: `۰۹۱۲۳۴۵۶۷۸۹`,
                      required: !0,
                    }),
                  ],
                }),
                (0, v.jsxs)(`label`, {
                  className: `field field-full`,
                  children: [
                    `موضوع پیام`,
                    (0, v.jsx)(`input`, { name: `subject`, required: !0 }),
                  ],
                }),
                (0, v.jsxs)(`label`, {
                  className: `field field-full`,
                  children: [
                    `متن پیام`,
                    (0, v.jsx)(`textarea`, { name: `message`, required: !0 }),
                  ],
                }),
                (0, v.jsx)(`p`, {
                  className: `field-full text-xs text-muted-foreground`,
                  children: `لطفاً اطلاعات پزشکی حساس را در این فرم وارد نکنید.`,
                }),
                (0, v.jsx)(i, {
                  disabled: t,
                  className: `field-full`,
                  children: t ? `در حال ارسال...` : `ارسال پیام`,
                }),
              ],
            }),
          ],
        }),
      }),
    ],
  });
}
export { b as component };
