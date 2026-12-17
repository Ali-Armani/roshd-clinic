import { n as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { t as Button } from "./button-DNa9Cg5A.mjs";
import {
  S as useNavigate,
  x as Link,
} from "../_libs/@tanstack/react-router+[...].mjs";
import { f as LogOut } from "../_libs/lucide-react.mjs";
import { i as PageHeader } from "./clinic-shell-CYlgMWnh.mjs";
import {
  a as persianDate,
  l as statusLabels,
  n as faNumber,
  o as persianTime,
} from "./clinic-zrZL-Tq-.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
import processModule from "node:process";
//#region node_modules/.nitro/vite/services/ssr/assets/portal-D3qsR0_v.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var RESULT = "lovable-preview-auth:result";
function readBrokerReply(data, requestId) {
  if (typeof data !== "object" || data === null) return null;
  if (!("type" in data) || data.type !== RESULT) return null;
  if (!("requestId" in data) || data.requestId !== requestId) return null;
  return {
    ok: "ok" in data && Boolean(data.ok),
    value:
      "value" in data && typeof data.value === "string" ? data.value : null,
  };
}
/** Undefined when the browser blocks storage, so Supabase keeps the session in memory. */
function safeLocalStorage() {
  try {
    const storage = localStorage;
    storage.getItem("__lovable_storage_probe__");
    return storage;
  } catch {
    return;
  }
}
/**
 * On a Lovable preview surface, broker the auth session to the editor over
 * postMessage so the project's preview surfaces share one login; else localStorage.
 */
function brokeredPreviewStorage() {
  if (typeof window === "undefined") return void 0;
  const host = location.hostname;
  const projectId = [
    "lovableproject.com",
    "lovableproject-dev.com",
    "lovable.app",
    "gpt-eng.com",
    "gptengineer.run",
  ].some((z) => host === z || host.endsWith("." + z))
    ? (/* @__PURE__ */ new RegExp(
        "^(?:id-preview(?:-[a-z0-9]+)?|project)--([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})(?:-dev)?(?=\\.|$)",
        "i",
      ).exec(host)?.[1] ??
      /* @__PURE__ */ new RegExp(
        "^live--([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})(?:-thr[_-][a-z0-9]+)?(?=\\.|$)",
        "i",
      ).exec(host)?.[1] ??
      /* @__PURE__ */ new RegExp(
        "^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})(?=[.-])",
        "i",
      ).exec(host)?.[1])
    : void 0;
  const parentWindow = window.parent;
  if (!projectId || !(parentWindow !== null && parentWindow !== window))
    return safeLocalStorage();
  const dev =
    host.endsWith(".lovableproject-dev.com") || host.endsWith(".gpt-eng.com");
  const EDITOR = dev
    ? /^https:\/\/([a-z0-9-]+\.)*(lovable\.dev|gptengineer\.app)$|^http:\/\/localhost:3000$/
    : /^https:\/\/([a-z0-9-]+\.)*(lovable\.dev|gptengineer\.app)$/;
  const ancestor =
    location.ancestorOrigins?.[0] ??
    (document.referrer ? new URL(document.referrer).origin : "");
  const editorOrigins =
    ancestor && EDITOR.test(ancestor)
      ? [ancestor]
      : dev
        ? ["https://lovable.dev", "http://localhost:3000"]
        : ["https://lovable.dev"];
  const TIMEOUT = 2e3;
  const newId = () =>
    Array.from(
      crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16)),
      (b) => b.toString(16).padStart(2, "0"),
    ).join("");
  const request = (type, key, value) =>
    new Promise((resolve) => {
      const requestId = newId();
      let done = false;
      const finish = (reply) => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        window.removeEventListener("message", onMessage);
        resolve(reply);
      };
      const onMessage = (e) => {
        if (e.source !== parentWindow || !editorOrigins.includes(e.origin))
          return;
        const reply = readBrokerReply(e.data, requestId);
        if (reply) finish(reply);
      };
      window.addEventListener("message", onMessage);
      const timer = setTimeout(() => {
        finish(null);
      }, TIMEOUT);
      const msg = {
        type,
        requestId,
        projectId,
        key,
      };
      if (value !== void 0) msg.value = value;
      for (const origin of editorOrigins)
        window.parent.postMessage(msg, origin);
    });
  let firstGet = true;
  const RETRY_DELAY = 250;
  const readLocal = (key) => {
    try {
      return localStorage.getItem(key);
    } catch {
      return;
    }
  };
  return {
    getItem: async (key) => {
      const local = readLocal(key);
      let res = await request("lovable-preview-auth:get", key, local ?? void 0);
      if (!res && firstGet) {
        await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY));
        res = await request("lovable-preview-auth:get", key, local ?? void 0);
      }
      firstGet = false;
      if (res?.ok && res.value !== null) {
        if (res.value === "") {
          if (local !== void 0 && readLocal(key) === local)
            try {
              localStorage.removeItem(key);
            } catch {}
          return null;
        }
        if (local === null && readLocal(key) === null)
          try {
            localStorage.setItem(key, res.value);
          } catch {}
        return res.value;
      }
      return readLocal(key) ?? null;
    },
    setItem: (key, value) => {
      try {
        localStorage.setItem(key, value);
      } catch {}
      return request("lovable-preview-auth:set", key, value).then((res) => {
        if (res?.ok && res.value !== null && readLocal(key) === value)
          try {
            if (res.value === "") localStorage.removeItem(key);
            else localStorage.setItem(key, res.value);
          } catch {}
      });
    },
    removeItem: (key) => {
      const local = readLocal(key);
      try {
        localStorage.removeItem(key);
      } catch {}
      return request("lovable-preview-auth:remove", key, local ?? void 0).then(
        () => {},
      );
    },
  };
}
function isNewSupabaseApiKey(value) {
  return value.startsWith("sb_publishable_") || value.startsWith("sb_secret_");
}
function serverSupabaseUrl(publicUrl, supabaseKey) {
  if (typeof window !== "undefined" || typeof processModule === "undefined")
    return void 0;
  const serverUrl = processModule.env["SUPABASE_URL"]?.replace(/\/+$/, "");
  if (
    !serverUrl ||
    serverUrl === publicUrl ||
    processModule.env["SUPABASE_PUBLISHABLE_KEY"] !== supabaseKey
  )
    return void 0;
  return serverUrl;
}
function createSupabaseFetch(supabaseUrl, supabaseKey) {
  const publicUrl = supabaseUrl.replace(/\/+$/, "");
  const serverUrl = serverSupabaseUrl(publicUrl, supabaseKey);
  return (input, init) => {
    const headers = new Headers(
      typeof Request !== "undefined" && input instanceof Request
        ? input.headers
        : void 0,
    );
    if (init?.headers)
      new Headers(init.headers).forEach((value, key) =>
        headers.set(key, value),
      );
    if (
      isNewSupabaseApiKey(supabaseKey) &&
      headers.get("Authorization") === `Bearer ${supabaseKey}`
    )
      headers.delete("Authorization");
    headers.set("apikey", supabaseKey);
    if (serverUrl) {
      const url =
        typeof input === "string"
          ? input
          : input instanceof URL
            ? input.href
            : input.url;
      if (url.startsWith(`${publicUrl}/`)) {
        const target = serverUrl + url.slice(publicUrl.length);
        const request =
          typeof input === "string" || input instanceof URL
            ? target
            : new Request(target, input);
        return fetch(request, {
          ...init,
          headers,
        });
      }
    }
    return fetch(input, {
      ...init,
      headers,
    });
  };
}
function createSupabaseClient() {
  const SUPABASE_URL =
    {
      BASE_URL: "/",
      DEV: false,
      MODE: "production",
      PROD: true,
      SSR: true,
      TSS_DEV_SERVER: "false",
      TSS_DEV_SSR_STYLES_BASEPATH: "/",
      TSS_DEV_SSR_STYLES_ENABLED: "true",
      TSS_DISABLE_CSRF_MIDDLEWARE_WARNING: "false",
      TSS_INLINE_CSS_ENABLED: "false",
      TSS_ROUTER_BASEPATH: "",
      TSS_SERVER_FN_BASE: "/_serverFn/",
    }["VITE_SUPABASE_URL"] || processModule.env["SUPABASE_URL"];
  const SUPABASE_PUBLISHABLE_KEY =
    {
      BASE_URL: "/",
      DEV: false,
      MODE: "production",
      PROD: true,
      SSR: true,
      TSS_DEV_SERVER: "false",
      TSS_DEV_SSR_STYLES_BASEPATH: "/",
      TSS_DEV_SSR_STYLES_ENABLED: "true",
      TSS_DISABLE_CSRF_MIDDLEWARE_WARNING: "false",
      TSS_INLINE_CSS_ENABLED: "false",
      TSS_ROUTER_BASEPATH: "",
      TSS_SERVER_FN_BASE: "/_serverFn/",
    }["VITE_SUPABASE_PUBLISHABLE_KEY"] ||
    processModule.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
    const message = `Missing Supabase environment variable(s): ${[...(!SUPABASE_URL ? ["SUPABASE_URL"] : []), ...(!SUPABASE_PUBLISHABLE_KEY ? ["SUPABASE_PUBLISHABLE_KEY"] : [])].join(", ")}. Connect Supabase in Lovable Cloud.`;
    console.error(`[Supabase] ${message}`);
    throw new Error(message);
  }
  return createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    global: {
      fetch: createSupabaseFetch(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY),
    },
    auth: {
      storage: brokeredPreviewStorage(),
      persistSession: true,
      autoRefreshToken: true,
    },
  });
}
var _supabase;
var supabase = new Proxy(
  {},
  {
    get(_, prop, receiver) {
      if (!_supabase) _supabase = createSupabaseClient();
      return Reflect.get(_supabase, prop, receiver);
    },
  },
);
var staffRoles = ["owner", "admin", "reception"];
function Portal() {
  const navigate = useNavigate();
  const [roles, setRoles] = (0, import_react.useState)(null);
  const [userId, setUserId] = (0, import_react.useState)("");
  const [tab, setTab] = (0, import_react.useState)("overview");
  const [appointments, setAppointments] = (0, import_react.useState)([]);
  const [services, setServices] = (0, import_react.useState)([]);
  const [therapists, setTherapists] = (0, import_react.useState)([]);
  const [content, setContent] = (0, import_react.useState)([]);
  const [messages, setMessages] = (0, import_react.useState)([]);
  const [filter, setFilter] = (0, import_react.useState)("all");
  const load = (0, import_react.useCallback)(async () => {
    const { data: u } = await supabase.auth.getUser();
    if (!u.user) return;
    setUserId(u.user.id);
    const rs = (
      (
        await supabase
          .from("user_roles")
          .select("role")
          .eq("user_id", u.user.id)
      ).data ?? []
    ).map((x) => x.role);
    setRoles(rs);
    const [a, s, t, c, m] = await Promise.all([
      supabase
        .from("appointments")
        .select("*")
        .order("starts_at", { ascending: false })
        .limit(200),
      supabase.from("services").select("*").order("sort_order"),
      supabase.from("therapists").select("*").order("full_name"),
      supabase
        .from("content")
        .select("*")
        .order("created_at", { ascending: false }),
      supabase
        .from("contact_messages")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(50),
    ]);
    setAppointments(a.data ?? []);
    setServices(s.data ?? []);
    setTherapists(t.data ?? []);
    setContent(c.data ?? []);
    setMessages(m.data ?? []);
  }, []);
  (0, import_react.useEffect)(() => {
    load();
  }, [load]);
  if (!roles)
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
      className: "loading",
      children: "در حال بارگذاری...",
    });
  const isStaff = roles.some((r) => staffRoles.includes(r));
  const isManager = roles.some((r) => ["owner", "admin"].includes(r));
  const isEditor = isManager || roles.includes("editor");
  const isTherapist = roles.includes("therapist");
  async function claim() {
    const { data, error } = await supabase.rpc("claim_initial_owner");
    if (error || !data) {
      toast.error("مدیر کل قبلاً تعیین شده است.");
      return;
    }
    toast.success("دسترسی مدیر کل فعال شد.");
    load();
  }
  async function signOut() {
    await supabase.auth.signOut();
    navigate({ to: "/" });
  }
  async function setStatus(id, status) {
    const { error } = await supabase
      .from("appointments")
      .update({ status })
      .eq("id", id);
    if (error) toast.error("تغییر وضعیت ممکن نشد.");
    else {
      toast.success("وضعیت نوبت به‌روزرسانی شد.");
      load();
    }
  }
  async function cancelOwn(id) {
    if (!window.confirm("آیا از لغو این نوبت مطمئن هستید؟")) return;
    const { error } = await supabase.rpc("cancel_own_appointment", {
      p_id: id,
    });
    if (error)
      toast.error("لغو نوبت فقط تا ۲۴ ساعت پیش از زمان آن امکان‌پذیر است.");
    else {
      toast.success("نوبت لغو شد.");
      load();
    }
  }
  const name = (list, id) => {
    const x = list.find((i) => i.id === id);
    return x?.title ?? x?.full_name ?? "—";
  };
  const today = /* @__PURE__ */ new Date().toDateString();
  const stats = [
    [
      "نوبت‌های امروز",
      appointments.filter((a) => new Date(a.starts_at).toDateString() === today)
        .length,
    ],
    [
      "درخواست‌های در انتظار",
      appointments.filter((a) => a.status === "pending").length,
    ],
    [
      "نوبت‌های تأییدشده",
      appointments.filter((a) => a.status === "confirmed").length,
    ],
    [
      "جلسات انجام‌شده",
      appointments.filter((a) => a.status === "completed").length,
    ],
    ["درمانگران فعال", therapists.filter((t) => t.active).length],
  ];
  const tabs = [
    ["overview", "داشبورد", true],
    ["appointments", "نوبت‌ها", isStaff || isTherapist],
    ["therapists", "درمانگران", isManager],
    ["services", "خدمات", isEditor],
    ["content", "محتوا", isEditor],
    ["messages", "پیام‌ها", isStaff],
    ["settings", "تنظیمات", isManager],
  ];
  const shown = appointments.filter(
    (a) => filter === "all" || a.status === filter,
  );
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_jsx_runtime.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
          title: isStaff || isEditor ? "پنل مدیریت کلینیک" : "حساب کاربری",
          description: "مدیریت: محمدامین کر",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
          className: "section",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "container dashboard-layout",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
                className: "dashboard-nav",
                "aria-label": "بخش‌های پنل",
                children: [
                  tabs
                    .filter((t) => t[2])
                    .map(([k, l]) =>
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                        Button,
                        {
                          variant: tab === k ? "default" : "ghost",
                          onClick: () => setTab(k),
                          children: l,
                        },
                        k,
                      ),
                    ),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
                    variant: "outline",
                    onClick: () => void signOut(),
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, {}),
                      "خروج",
                    ],
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "min-w-0",
                children: [
                  tab === "overview" &&
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                      import_jsx_runtime.Fragment,
                      {
                        children: [
                          !isStaff &&
                            !isEditor &&
                            !isTherapist &&
                            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                              "div",
                              {
                                className: "notice",
                                children: [
                                  "برای راه‌اندازی اولیه، نخستین مدیر کلینیک می‌تواند دسترسی مدیر کل را فعال کند. این امکان فقط یک‌بار در دسترس است.",
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                    "br",
                                    {},
                                  ),
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                    Button,
                                    {
                                      size: "sm",
                                      className: "mt-3",
                                      onClick: () => void claim(),
                                      children: "فعال‌سازی دسترسی مدیر کل",
                                    },
                                  ),
                                ],
                              },
                            ),
                          (isStaff || isTherapist) &&
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                              className: "stats-grid",
                              children: stats.map(([l, v]) =>
                                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                                  "div",
                                  {
                                    className: "stat",
                                    children: [
                                      /* @__PURE__ */ (0,
                                      import_jsx_runtime.jsx)("strong", {
                                        children: faNumber(v),
                                      }),
                                      /* @__PURE__ */ (0,
                                      import_jsx_runtime.jsx)("span", {
                                        children: l,
                                      }),
                                    ],
                                  },
                                  l,
                                ),
                              ),
                            }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                            className: "mb-4",
                            children: "نوبت‌های من",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                            AppointmentTable,
                            {
                              rows: appointments.filter(
                                (a) => a.patient_user_id === userId,
                              ),
                              name,
                              services,
                              therapists,
                              actions: (a) =>
                                ["pending", "confirmed"].includes(a.status)
                                  ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                      Button,
                                      {
                                        size: "sm",
                                        variant: "outline",
                                        onClick: () => void cancelOwn(a.id),
                                        children: "لغو",
                                      },
                                    )
                                  : null,
                            },
                          ),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                            className: "mt-5",
                            asChild: true,
                            children: /* @__PURE__ */ (0,
                            import_jsx_runtime.jsx)(Link, {
                              to: "/booking",
                              children: "درخواست نوبت جدید",
                            }),
                          }),
                        ],
                      },
                    ),
                  tab === "appointments" &&
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                      import_jsx_runtime.Fragment,
                      {
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                            className: "flex gap-3 items-center mb-4",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                "h2",
                                { children: "مدیریت نوبت‌ها" },
                              ),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                                "select",
                                {
                                  className: "field border rounded-md p-2",
                                  "aria-label": "فیلتر وضعیت",
                                  value: filter,
                                  onChange: (e) => setFilter(e.target.value),
                                  children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                      "option",
                                      {
                                        value: "all",
                                        children: "همه وضعیت‌ها",
                                      },
                                    ),
                                    Object.entries(statusLabels).map(([k, v]) =>
                                      /* @__PURE__ */ (0,
                                      import_jsx_runtime.jsx)(
                                        "option",
                                        {
                                          value: k,
                                          children: v,
                                        },
                                        k,
                                      ),
                                    ),
                                  ],
                                },
                              ),
                            ],
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                            AppointmentTable,
                            {
                              rows: shown,
                              name,
                              services,
                              therapists,
                              staff: true,
                              actions: (a) =>
                                isStaff
                                  ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                      "select",
                                      {
                                        "aria-label": "تغییر وضعیت",
                                        value: a.status,
                                        onChange: (e) =>
                                          void setStatus(a.id, e.target.value),
                                        children: Object.entries(
                                          statusLabels,
                                        ).map(([k, v]) =>
                                          /* @__PURE__ */ (0,
                                          import_jsx_runtime.jsx)(
                                            "option",
                                            {
                                              value: k,
                                              children: v,
                                            },
                                            k,
                                          ),
                                        ),
                                      },
                                    )
                                  : null,
                            },
                          ),
                        ],
                      },
                    ),
                  tab === "therapists" &&
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                      TherapistAdmin,
                      {
                        therapists,
                        services,
                        reload: load,
                      },
                    ),
                  tab === "services" &&
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceAdmin, {
                      services,
                      reload: load,
                    }),
                  tab === "content" &&
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContentAdmin, {
                      content,
                      reload: load,
                    }),
                  tab === "messages" &&
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                      import_jsx_runtime.Fragment,
                      {
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                            className: "mb-4",
                            children: "پیام‌های دریافتی",
                          }),
                          messages.length
                            ? messages.map((m) =>
                                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                                  "div",
                                  {
                                    className: "faq-item",
                                    children: [
                                      /* @__PURE__ */ (0,
                                      import_jsx_runtime.jsx)("strong", {
                                        children: m.subject,
                                      }),
                                      " — ",
                                      m.name,
                                      " ·",
                                      " ",
                                      /* @__PURE__ */ (0,
                                      import_jsx_runtime.jsx)("span", {
                                        dir: "ltr",
                                        children: m.phone,
                                      }),
                                      /* @__PURE__ */ (0,
                                      import_jsx_runtime.jsx)("p", {
                                        children: m.message,
                                      }),
                                    ],
                                  },
                                  m.id,
                                ),
                              )
                            : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                className: "empty",
                                children: "پیامی ثبت نشده است.",
                              }),
                        ],
                      },
                    ),
                  tab === "settings" &&
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                      SettingsAdmin,
                      {},
                    ),
                ],
              }),
            ],
          }),
        }),
      ],
    },
  );
}
function AppointmentTable({
  rows,
  name,
  services,
  therapists,
  actions,
  staff,
}) {
  if (!rows.length)
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
      className: "empty",
      children: "نوبتی برای نمایش وجود ندارد.",
    });
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className: "table-scroll",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
      className: "data-table",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
                children: "کد",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
                children: "زمان",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
                children: "خدمت",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
                children: "درمانگر",
              }),
              staff &&
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
                  children: "مراجع",
                }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
                children: "وضعیت",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
                children: "عملیات",
              }),
            ],
          }),
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
          children: rows.map((a) =>
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "tr",
              {
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                    dir: "ltr",
                    children: a.reference,
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
                    children: [
                      persianDate(a.starts_at),
                      " ",
                      persianTime(a.starts_at),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                    children: name(services, a.service_id),
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                    children: name(therapists, a.therapist_id),
                  }),
                  staff &&
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
                      children: [
                        a.patient_name,
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                          dir: "ltr",
                          children: a.phone,
                        }),
                      ],
                    }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                      "span",
                      {
                        className: "badge",
                        children: statusLabels[a.status],
                      },
                    ),
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                    children: actions(a),
                  }),
                ],
              },
              a.id,
            ),
          ),
        }),
      ],
    }),
  });
}
function TherapistAdmin({ therapists, services, reload }) {
  async function add(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const full_name = String(f.get("full_name")).trim();
    if (full_name.length < 3) {
      toast.error("نام درمانگر را وارد کنید.");
      return;
    }
    const { data, error } = await supabase
      .from("therapists")
      .insert({
        full_name,
        title: String(f.get("title")),
        biography: String(f.get("biography")),
        qualifications: String(f.get("qualifications")),
        active: false,
      })
      .select("id")
      .single();
    if (error) {
      toast.error("ثبت درمانگر ممکن نشد.");
      return;
    }
    const selected = f.getAll("services").map(String);
    if (selected.length)
      await supabase.from("therapist_services").insert(
        selected.map((service_id) => ({
          therapist_id: data.id,
          service_id,
        })),
      );
    const days = f.getAll("days").map(Number);
    const start = String(f.get("start"));
    const end = String(f.get("end"));
    if (days.length && start && end)
      await supabase.from("working_hours").insert(
        days.map((weekday) => ({
          therapist_id: data.id,
          weekday,
          start_time: start,
          end_time: end,
        })),
      );
    e.currentTarget.reset();
    toast.success("درمانگر ثبت شد. پس از تأیید اطلاعات، او را فعال کنید.");
    reload();
  }
  async function toggle(t) {
    const { error } = await supabase
      .from("therapists")
      .update({ active: !t.active })
      .eq("id", t.id);
    if (error) toast.error("تغییر وضعیت ممکن نشد.");
    else reload();
  }
  async function remove(t) {
    if (!window.confirm("آیا از حذف این درمانگر مطمئن هستید؟")) return;
    const { error } = await supabase.from("therapists").delete().eq("id", t.id);
    if (error)
      toast.error(
        "این درمانگر دارای نوبت است؛ به جای حذف، او را غیرفعال کنید.",
      );
    else reload();
  }
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_jsx_runtime.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
          className: "mb-4",
          children: "درمانگران",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
          className: "table-scroll mb-8",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("table", {
            className: "data-table",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
              children: therapists.map((t) =>
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                  "tr",
                  {
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                        children: t.full_name,
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                        children: t.title,
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                          "span",
                          {
                            className: "badge",
                            children: t.active ? "فعال" : "غیرفعال",
                          },
                        ),
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
                        className: "flex gap-2",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                            size: "sm",
                            variant: "outline",
                            onClick: () => void toggle(t),
                            children: t.active ? "غیرفعال‌سازی" : "فعال‌سازی",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                            size: "sm",
                            variant: "destructive",
                            onClick: () => void remove(t),
                            children: "حذف",
                          }),
                        ],
                      }),
                    ],
                  },
                  t.id,
                ),
              ),
            }),
          }),
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
          onSubmit: add,
          className: "form-panel form-grid",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
              className: "field-full font-bold",
              children: "افزودن درمانگر",
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
              className: "field",
              children: [
                "نام و نام خانوادگی",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                  name: "full_name",
                  required: true,
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
              className: "field",
              children: [
                "عنوان حرفه‌ای",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                  name: "title",
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
              className: "field field-full",
              children: [
                "تحصیلات و صلاحیت‌ها (تأییدشده)",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
                  name: "qualifications",
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
              className: "field field-full",
              children: [
                "معرفی کوتاه",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
                  name: "biography",
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
              className: "field field-full",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
                  children: "خدمات",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className: "choice-grid",
                  children: services.map((s) =>
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                      "label",
                      {
                        className: "flex gap-2",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                            type: "checkbox",
                            name: "services",
                            value: s.id,
                            className: "min-h-0 w-auto",
                          }),
                          s.title,
                        ],
                      },
                      s.id,
                    ),
                  ),
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
              className: "field field-full",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
                  children: "روزهای کاری",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className: "choice-grid",
                  children: [
                    "یکشنبه",
                    "دوشنبه",
                    "سه‌شنبه",
                    "چهارشنبه",
                    "پنجشنبه",
                    "جمعه",
                    "شنبه",
                  ].map((d, i) =>
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                      "label",
                      {
                        className: "flex gap-2",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                            type: "checkbox",
                            name: "days",
                            value: i,
                            className: "min-h-0 w-auto",
                          }),
                          d,
                        ],
                      },
                      d,
                    ),
                  ),
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
              className: "field",
              children: [
                "شروع ساعت کاری",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                  type: "time",
                  name: "start",
                  defaultValue: "09:00",
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
              className: "field",
              children: [
                "پایان ساعت کاری",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                  type: "time",
                  name: "end",
                  defaultValue: "17:00",
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
              className: "field-full",
              children: "ثبت درمانگر",
            }),
          ],
        }),
      ],
    },
  );
}
function ServiceAdmin({ services, reload }) {
  async function save(e, s) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const { error } = await supabase
      .from("services")
      .update({
        title: String(f.get("title")),
        description: String(f.get("description")),
        duration_minutes: Number(f.get("duration")),
        published: f.get("published") === "on",
      })
      .eq("id", s.id);
    if (error) toast.error("ذخیره خدمت ممکن نشد.");
    else {
      toast.success("خدمت ذخیره شد.");
      reload();
    }
  }
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_jsx_runtime.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
          className: "mb-4",
          children: "خدمات درمانی",
        }),
        services.map((s) =>
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "form",
            {
              onSubmit: (e) => void save(e, s),
              className: "form-panel form-grid mb-4",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
                  className: "field",
                  children: [
                    "عنوان",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                      name: "title",
                      defaultValue: s.title,
                    }),
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
                  className: "field",
                  children: [
                    "مدت جلسه (دقیقه)",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                      name: "duration",
                      type: "number",
                      min: 15,
                      max: 180,
                      defaultValue: s.duration_minutes,
                    }),
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
                  className: "field field-full",
                  children: [
                    "توضیح کوتاه",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
                      name: "description",
                      defaultValue: s.description,
                    }),
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
                  className: "flex gap-2 text-sm",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                      type: "checkbox",
                      name: "published",
                      defaultChecked: s.published,
                    }),
                    "منتشرشده",
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                  children: "ذخیره",
                }),
              ],
            },
            s.id,
          ),
        ),
      ],
    },
  );
}
function ContentAdmin({ content, reload }) {
  async function add(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const title = String(f.get("title")).trim();
    if (title.length < 3) {
      toast.error("عنوان را وارد کنید.");
      return;
    }
    const kind = String(f.get("kind"));
    const { error } = await supabase.from("content").insert({
      kind,
      title,
      slug: String(f.get("slug")).trim() || crypto.randomUUID(),
      summary: String(f.get("summary")),
      body: String(f.get("body")),
      category: String(f.get("category")),
      image_url: String(f.get("image_url")),
      published: f.get("published") === "on",
      reviewed: f.get("reviewed") === "on",
      consent_confirmed: f.get("consent") === "on",
    });
    if (error) toast.error("ذخیره محتوا ممکن نشد. نامک تکراری نباشد.");
    else {
      e.currentTarget.reset();
      toast.success("محتوا ذخیره شد.");
      reload();
    }
  }
  async function remove(id) {
    if (!window.confirm("آیا از حذف این محتوا مطمئن هستید؟")) return;
    await supabase.from("content").delete().eq("id", id);
    reload();
  }
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_jsx_runtime.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
          className: "mb-4",
          children: "مدیریت محتوا",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
          className: "table-scroll mb-6",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("table", {
            className: "data-table",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
              children: content.map((c) =>
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                  "tr",
                  {
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                        children: c.title,
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                        children: {
                          article: "مقاله",
                          faq: "پرسش متداول",
                          gallery: "گالری",
                          testimonial: "نظر مراجع",
                          page: "صفحه",
                        }[c.kind],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                          "span",
                          {
                            className: "badge",
                            children: c.published ? "منتشرشده" : "پیش‌نویس",
                          },
                        ),
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                          Button,
                          {
                            size: "sm",
                            variant: "destructive",
                            onClick: () => void remove(c.id),
                            children: "حذف",
                          },
                        ),
                      }),
                    ],
                  },
                  c.id,
                ),
              ),
            }),
          }),
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
          onSubmit: add,
          className: "form-panel form-grid",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
              className: "field",
              children: [
                "نوع",
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
                  name: "kind",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
                      value: "article",
                      children: "مقاله آموزشی",
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
                      value: "faq",
                      children: "پرسش متداول",
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
                      value: "gallery",
                      children: "تصویر گالری",
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
                      value: "testimonial",
                      children: "نظر مراجع",
                    }),
                  ],
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
              className: "field",
              children: [
                "عنوان",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                  name: "title",
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
              className: "field",
              children: [
                "نامک",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                  name: "slug",
                  dir: "ltr",
                  placeholder: "hand-therapy-guide",
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
              className: "field",
              children: [
                "دسته‌بندی",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                  name: "category",
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
              className: "field field-full",
              children: [
                "نشانی تصویر",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                  name: "image_url",
                  dir: "ltr",
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
              className: "field field-full",
              children: [
                "خلاصه یا متن جایگزین تصویر",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
                  name: "summary",
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
              className: "field field-full",
              children: [
                "متن کامل یا پاسخ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
                  name: "body",
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
              className: "flex gap-2 text-sm",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                  type: "checkbox",
                  name: "published",
                }),
                "انتشار",
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
              className: "flex gap-2 text-sm",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                  type: "checkbox",
                  name: "reviewed",
                }),
                "بررسی تخصصی انجام شده است",
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
              className: "flex gap-2 text-sm field-full",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                  type: "checkbox",
                  name: "consent",
                }),
                "رضایت آگاهانه برای تصویر یا نظر دریافت شده است",
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
              className: "field-full",
              children: "ذخیره محتوا",
            }),
          ],
        }),
      ],
    },
  );
}
function SettingsAdmin() {
  const [value, setValue] = (0, import_react.useState)({});
  (0, import_react.useEffect)(() => {
    supabase
      .from("clinic_settings")
      .select("value")
      .eq("key", "contact")
      .maybeSingle()
      .then(({ data }) => setValue(data?.value ?? {}));
  }, []);
  async function save(e) {
    e.preventDefault();
    const { error } = await supabase.from("clinic_settings").upsert({
      key: "contact",
      value,
    });
    if (error) toast.error("ذخیره تنظیمات ممکن نشد.");
    else toast.success("اطلاعات تماس ذخیره شد.");
  }
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
    onSubmit: save,
    className: "form-panel form-grid",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
        className: "field-full",
        children: "اطلاعات تماس کلینیک",
      }),
      [
        ["address", "نشانی"],
        ["phone", "شماره تماس"],
        ["email", "رایانامه"],
        ["hours", "ساعات کاری"],
      ].map(([k, l]) =>
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "label",
          {
            className: "field",
            children: [
              l,
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                value: value[k] ?? "",
                onChange: (e) =>
                  setValue({
                    ...value,
                    [k]: e.target.value,
                  }),
              }),
            ],
          },
          k,
        ),
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
        className: "field-full",
        children: "ذخیره تنظیمات",
      }),
    ],
  });
}
//#endregion
export { Portal as component };
