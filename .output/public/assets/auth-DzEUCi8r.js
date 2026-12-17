import { t as e } from "./jsx-runtime-BkSabwWG.js";
import { n as t, t as n } from "./button-sjC54sVt.js";
var r = e();
function i() {
  return (0, r.jsx)(`section`, {
    className: `section`,
    children: (0, r.jsxs)(`div`, {
      className: `auth-panel`,
      children: [
        (0, r.jsx)(`h2`, { children: `ورود به حساب کاربری` }),
        (0, r.jsx)(`p`, {
          className: `text-sm text-muted-foreground leading-8`,
          children: `ورود به حساب در نسخه آفلاین فعال نیست.`,
        }),
        (0, r.jsx)(n, {
          variant: `outline`,
          asChild: !0,
          children: (0, r.jsx)(t, { to: `/`, children: `بازگشت به صفحه اصلی` }),
        }),
      ],
    }),
  });
}
export { i as component };
