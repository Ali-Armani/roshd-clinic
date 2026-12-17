import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as Button } from "./button-DNa9Cg5A.mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-CGPEKrzd.js
var import_jsx_runtime = require_jsx_runtime();
function Auth() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
    className: "section",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className: "auth-panel",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
          children: "ورود به حساب کاربری",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
          className: "text-sm text-muted-foreground leading-8",
          children: "ورود به حساب در نسخه آفلاین فعال نیست.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
          variant: "outline",
          asChild: true,
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
            to: "/",
            children: "بازگشت به صفحه اصلی",
          }),
        }),
      ],
    }),
  });
}
//#endregion
export { Auth as component };
