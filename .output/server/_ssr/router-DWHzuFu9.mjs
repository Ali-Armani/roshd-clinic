import { n as __toESM } from "../_runtime.mjs";
import {
  n as require_jsx_runtime,
  t as QueryClientProvider,
} from "../_libs/react+tanstack__react-query.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import {
  C as useRouter,
  J as redirect,
  _ as Outlet,
  b as createRootRouteWithContext,
  f as Scripts,
  g as createRouter,
  p as HeadContent,
  v as lazyRouteComponent,
  x as Link,
  y as createFileRoute,
} from "../_libs/@tanstack/react-router+[...].mjs";
import {
  n as ClinicFooter,
  r as ClinicHeader,
} from "./clinic-shell-CYlgMWnh.mjs";
import { r as pageHead } from "./clinic-zrZL-Tq-.mjs";
import { t as Route$6 } from "../_id-F6m_M4Hm.mjs";
import { t as Route$7 } from "../_slug-C81lkFRU.mjs";
import { t as Route$8 } from "./routes-iv09YQTh.mjs";
import { t as Route$9 } from "../_slug-CIEQp2ud.mjs";
import { t as Route$10 } from "./articles-Bg34yJYU.mjs";
import { t as Route$11 } from "./booking-CD3a71ww.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { t as Route$12 } from "./contact-Cn0ifY9q.mjs";
import { t as Route$13 } from "./faq-bBt_LPAT.mjs";
import { t as Route$14 } from "./gallery-B10iIot5.mjs";
import { t as Route$15 } from "./services-Bi3s8G7_.mjs";
import { t as Route$16 } from "./therapists-BdeV8Ol3.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-DWHzuFu9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Toaster$1 = ({ ...props }) => {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
    className: "toaster group",
    toastOptions: {
      classNames: {
        toast:
          "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
        description: "group-[.toast]:text-muted-foreground",
        actionButton:
          "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
        cancelButton:
          "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
      },
    },
    ...props,
  });
};
var styles_default = "/assets/styles-Dj1Udh7U.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context,
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error",
    },
  );
  const stack = error instanceof Error ? error.stack : void 0;
  window.__lovableReportRuntimeError?.({
    message: describeThrown(error),
    ...(stack !== void 0 && { stack }),
    filename: window.location.pathname,
  });
}
var MAX_SERIALIZED_LENGTH = 2e3;
function describeThrown(error) {
  if (error instanceof Response)
    return `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`;
  if (error instanceof Error) return error.message;
  if (typeof error === "string") return error;
  const { message } = error ?? {};
  if (typeof message === "string" && message.length > 0) return message;
  try {
    return (
      JSON.stringify(error)?.slice(0, MAX_SERIALIZED_LENGTH) ?? String(error)
    );
  } catch {
    return String(error);
  }
}
function NotFoundComponent() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className:
      "flex min-h-screen items-center justify-center bg-background px-4",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className: "max-w-md text-center",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
          className: "text-7xl font-bold text-foreground",
          children: "۴۰۴",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
          className: "mt-4 text-xl font-semibold text-foreground",
          children: "صفحه یافت نشد",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
          className: "mt-2 text-sm text-muted-foreground",
          children: "صفحه‌ای که به دنبال آن هستید وجود ندارد یا منتقل شده است.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
          className: "mt-6",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
            to: "/",
            className:
              "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
            children: "بازگشت به صفحه اصلی",
          }),
        }),
      ],
    }),
  });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router = useRouter();
  (0, import_react.useEffect)(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className:
      "flex min-h-screen items-center justify-center bg-background px-4",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className: "max-w-md text-center",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
          className: "text-xl font-semibold tracking-tight text-foreground",
          children: "بارگذاری صفحه ممکن نشد",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
          className: "mt-2 text-sm text-muted-foreground",
          children: "مشکلی پیش آمد. دوباره تلاش کنید یا به صفحه اصلی بازگردید.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "mt-6 flex flex-wrap justify-center gap-2",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
              onClick: () => {
                router.invalidate();
                reset();
              },
              className:
                "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
              children: "تلاش دوباره",
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
              href: "/",
              className:
                "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
              children: "بازگشت به صفحه اصلی",
            }),
          ],
        }),
      ],
    }),
  });
}
var Route$5 = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      { title: "کلینیک رشد | کاردرمانی و توان‌بخشی" },
      {
        name: "description",
        content:
          "کلینیک رشد؛ مرکز کاردرمانی و توان‌بخشی برای کودکان، بزرگسالان و سالمندان.",
      },
      {
        property: "og:title",
        content: "کلینیک رشد | کاردرمانی و توان‌بخشی",
      },
      {
        property: "og:description",
        content:
          "کلینیک رشد؛ مرکز کاردرمانی و توان‌بخشی برای کودکان، بزرگسالان و سالمندان.",
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: styles_default,
      },
      {
        rel: "icon",
        href: "/favicon.svg",
        type: "image/svg+xml",
      },
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700;800&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});
function RootShell({ children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
    lang: "fa-IR",
    dir: "rtl",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", {
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", {
        children: [
          children,
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {}),
        ],
      }),
    ],
  });
}
function RootComponent() {
  const { queryClient } = Route$5.useRouteContext();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
    client: queryClient,
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClinicHeader, {}),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClinicFooter, {}),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
        position: "top-center",
        dir: "rtl",
      }),
    ],
  });
}
var $$splitComponentImporter$4 = () => import("./route-Di7iQBCH.mjs");
var Route$4 = createFileRoute("/_authenticated")({
  beforeLoad: () => {
    throw redirect({ to: "/auth" });
  },
  component: lazyRouteComponent($$splitComponentImporter$4, "component"),
});
var $$splitComponentImporter$3 = () => import("./about-Bk3yvp24.mjs");
var Route$3 = createFileRoute("/about")({
  head: () =>
    pageHead(
      "درباره کلینیک",
      "آشنایی با رویکرد فردمحور کلینیک رشد در کاردرمانی و توان‌بخشی.",
    ),
  component: lazyRouteComponent($$splitComponentImporter$3, "component"),
});
var $$splitComponentImporter$2 = () => import("./auth-CGPEKrzd.mjs");
var Route$2 = createFileRoute("/auth")({
  head: () =>
    pageHead("ورود به حساب کاربری", "ورود مراجعان و کارکنان کلینیک رشد."),
  component: lazyRouteComponent($$splitComponentImporter$2, "component"),
});
var $$splitComponentImporter$1 = () => import("./privacy-BkL_Gyz8.mjs");
var Route$1 = createFileRoute("/privacy")({
  head: () =>
    pageHead("حریم خصوصی", "نحوه حفاظت کلینیک رشد از اطلاعات مراجعان."),
  component: lazyRouteComponent($$splitComponentImporter$1, "component"),
});
var $$splitComponentImporter = () => import("./portal-D3qsR0_v.mjs");
var Route = createFileRoute("/_authenticated/portal")({
  head: () => ({
    meta: [
      { title: "حساب کاربری | کلینیک رشد" },
      {
        name: "robots",
        content: "noindex",
      },
    ],
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component"),
});
var IndexRoute = Route$8.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$5,
});
var AuthenticatedRouteRoute = Route$4.update({
  id: "/_authenticated",
  getParentRoute: () => Route$5,
});
var AboutRoute = Route$3.update({
  id: "/about",
  path: "/about",
  getParentRoute: () => Route$5,
});
var AuthRoute = Route$2.update({
  id: "/auth",
  path: "/auth",
  getParentRoute: () => Route$5,
});
var BookingRoute = Route$11.update({
  id: "/booking",
  path: "/booking",
  getParentRoute: () => Route$5,
});
var ContactRoute = Route$12.update({
  id: "/contact",
  path: "/contact",
  getParentRoute: () => Route$5,
});
var FaqRoute = Route$13.update({
  id: "/faq",
  path: "/faq",
  getParentRoute: () => Route$5,
});
var GalleryRoute = Route$14.update({
  id: "/gallery",
  path: "/gallery",
  getParentRoute: () => Route$5,
});
var PrivacyRoute = Route$1.update({
  id: "/privacy",
  path: "/privacy",
  getParentRoute: () => Route$5,
});
var AuthenticatedPortalRoute = Route.update({
  id: "/portal",
  path: "/portal",
  getParentRoute: () => AuthenticatedRouteRoute,
});
var ArticlesIndexRoute = Route$10.update({
  id: "/articles/",
  path: "/articles/",
  getParentRoute: () => Route$5,
});
var ArticlesSlugRoute = Route$7.update({
  id: "/articles/$slug",
  path: "/articles/$slug",
  getParentRoute: () => Route$5,
});
var ServicesIndexRoute = Route$15.update({
  id: "/services/",
  path: "/services/",
  getParentRoute: () => Route$5,
});
var ServicesSlugRoute = Route$9.update({
  id: "/services/$slug",
  path: "/services/$slug",
  getParentRoute: () => Route$5,
});
var TherapistsIndexRoute = Route$16.update({
  id: "/therapists/",
  path: "/therapists/",
  getParentRoute: () => Route$5,
});
var TherapistsIdRoute = Route$6.update({
  id: "/therapists/$id",
  path: "/therapists/$id",
  getParentRoute: () => Route$5,
});
var AuthenticatedRouteRouteChildren = { AuthenticatedPortalRoute };
var rootRouteChildren = {
  IndexRoute,
  AuthenticatedRouteRoute: AuthenticatedRouteRoute._addFileChildren(
    AuthenticatedRouteRouteChildren,
  ),
  AboutRoute,
  AuthRoute,
  BookingRoute,
  ContactRoute,
  FaqRoute,
  GalleryRoute,
  PrivacyRoute,
  ArticlesSlugRoute,
  ServicesSlugRoute,
  TherapistsIdRoute,
  ArticlesIndexRoute,
  ServicesIndexRoute,
  TherapistsIndexRoute,
};
var routeTree = Route$5._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
  const queryClient = new QueryClient();
  return createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });
};
//#endregion
export { getRouter };
