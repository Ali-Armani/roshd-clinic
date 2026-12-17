globalThis.__nitro_main__ = import.meta.url;
import {
  n as HTTPError,
  r as defineLazyEventHandler,
  t as H3Core,
} from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
import { r as FastResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
  let promise, mod;
  return {
    fetch(req) {
      if (mod) return mod.fetch(req);
      if (!promise)
        promise = loader().then((_mod) => (mod = _mod.default || _mod));
      return promise.then((mod) => mod.fetch(req));
    },
  };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
  "/favicon.svg": {
    type: "image/svg+xml",
    etag: '"12d-iP3pD6831ub6n5td/3umd0oDkAk"',
    mtime: "2026-12-17T20:56:01.604Z",
    size: 301,
    path: "../public/favicon.svg",
  },
  "/assets/_id-CL1TgNMP.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"356-w/EERQPEBKtttHLEGeqz08kFH90"',
    mtime: "2026-12-17T20:56:00.412Z",
    size: 854,
    path: "../public/assets/_id-CL1TgNMP.js",
  },
  "/assets/_id-DeqPfYSc.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"b6-MEXjlEO1vOG2+QaT+nSY4K2Prac"',
    mtime: "2026-12-17T20:56:00.412Z",
    size: 182,
    path: "../public/assets/_id-DeqPfYSc.js",
  },
  "/assets/_id-0VrjUxfL.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"b9-4GqP8Quc05aQoFw6Uiowf776vOM"',
    mtime: "2026-12-17T20:56:00.411Z",
    size: 185,
    path: "../public/assets/_id-0VrjUxfL.js",
  },
  "/robots.txt": {
    type: "text/plain; charset=utf-8",
    etag: '"a0-CKGXSIe7TSsqDTmGm/nY1t/o5d0"',
    mtime: "2026-12-17T20:56:01.604Z",
    size: 160,
    path: "../public/robots.txt",
  },
  "/assets/_slug-Bjc2xi4H.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"b2-C8LlRquT8SRAX1Mpb0NEOYC7VuM"',
    mtime: "2026-12-17T20:56:00.412Z",
    size: 178,
    path: "../public/assets/_slug-Bjc2xi4H.js",
  },
  "/assets/_slug-CYPMf4k5.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"8ed-CRrvgG8NPm7+Y5CP9wmuqDx8Sdg"',
    mtime: "2026-12-17T20:56:00.412Z",
    size: 2285,
    path: "../public/assets/_slug-CYPMf4k5.js",
  },
  "/assets/_slug-DhDYu9pE.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"c2-z/zVR154uqLga60za97Fa93/pok"',
    mtime: "2026-12-17T20:56:00.412Z",
    size: 194,
    path: "../public/assets/_slug-DhDYu9pE.js",
  },
  "/assets/_slug-CazBjcnG.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"b5-nKg2q2Y95mcKcgxdew4zEhNFjpM"',
    mtime: "2026-12-17T20:56:00.412Z",
    size: 181,
    path: "../public/assets/_slug-CazBjcnG.js",
  },
  "/assets/_slug-EMUK0ILI.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"2a8-ESiPfcdsv5WhX29XaKPnxwF3KIQ"',
    mtime: "2026-12-17T20:56:00.412Z",
    size: 680,
    path: "../public/assets/_slug-EMUK0ILI.js",
  },
  "/assets/_slug-BEAw3LlP.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"b0-dSxflXQdM/C6Yg3Z+23LbOMDSHM"',
    mtime: "2026-12-17T20:56:00.412Z",
    size: 176,
    path: "../public/assets/_slug-BEAw3LlP.js",
  },
  "/assets/about-BqAJA8bx.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"78d-t/WfZfXmZ0PVib2yo+9YGUDTkBE"',
    mtime: "2026-12-17T20:56:00.412Z",
    size: 1933,
    path: "../public/assets/about-BqAJA8bx.js",
  },
  "/assets/articles-7xVl9_OQ.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"a9-Re4sinycfeB3SRSSuFZu+JVkJdQ"',
    mtime: "2026-12-17T20:56:00.412Z",
    size: 169,
    path: "../public/assets/articles-7xVl9_OQ.js",
  },
  "/assets/articles-CI9wyUW9.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"b7-M3NrhPTqxulqPq88ZIDqpqlsdTQ"',
    mtime: "2026-12-17T20:56:00.412Z",
    size: 183,
    path: "../public/assets/articles-CI9wyUW9.js",
  },
  "/assets/articles-CQTMv1No.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"265-hJP4NnZZAhIjxDE80wAetYGIjNI"',
    mtime: "2026-12-17T20:56:00.412Z",
    size: 613,
    path: "../public/assets/articles-CQTMv1No.js",
  },
  "/assets/auth-DzEUCi8r.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"24c-7MoNdA3CnYnSvtbgu79ewptXw50"',
    mtime: "2026-12-17T20:56:00.413Z",
    size: 588,
    path: "../public/assets/auth-DzEUCi8r.js",
  },
  "/assets/booking-7xVl9_OQ.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"a9-Re4sinycfeB3SRSSuFZu+JVkJdQ"',
    mtime: "2026-12-17T20:56:00.413Z",
    size: 169,
    path: "../public/assets/booking-7xVl9_OQ.js",
  },
  "/assets/booking-DvSzh_vo.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"b7-0chNldwvcpZ4aazwKenQ0mRoKZU"',
    mtime: "2026-12-17T20:56:00.413Z",
    size: 183,
    path: "../public/assets/booking-DvSzh_vo.js",
  },
  "/assets/booking-mhDQBxUB.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"1b1a-K2fsXt1g8EKG1RUCL2Td7gA1BD0"',
    mtime: "2026-12-17T20:56:00.413Z",
    size: 6938,
    path: "../public/assets/booking-mhDQBxUB.js",
  },
  "/assets/button-sjC54sVt.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"8cfd-yBr7L2/GOAy/FiWWeJKv3HBlvOU"',
    mtime: "2026-12-17T20:56:00.413Z",
    size: 36093,
    path: "../public/assets/button-sjC54sVt.js",
  },
  "/assets/check-Ceqj47xd.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"78-i4AZlFCM7dclRk8VVSy5T1sBPY4"',
    mtime: "2026-12-17T20:56:00.413Z",
    size: 120,
    path: "../public/assets/check-Ceqj47xd.js",
  },
  "/assets/clinic-CaXQWiC6.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"14bb1-7CjmSIl0lUoCYcpNSxcPQsAumwY"',
    mtime: "2026-12-17T20:56:00.413Z",
    size: 84913,
    path: "../public/assets/clinic-CaXQWiC6.js",
  },
  "/assets/clinic-care-CCzUMyPU.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"38-yVlciBUC0/U2S9luw+denERVYb8"',
    mtime: "2026-12-17T20:56:00.413Z",
    size: 56,
    path: "../public/assets/clinic-care-CCzUMyPU.js",
  },
  "/assets/clinic-shell-BZOVimL7.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"2716-4fkAuFzL7BXqPXBRHfO6yCokKz8"',
    mtime: "2026-12-17T20:56:00.413Z",
    size: 10006,
    path: "../public/assets/clinic-shell-BZOVimL7.js",
  },
  "/assets/clinic-care-BEsiSNGo.jpg": {
    type: "image/jpeg",
    etag: '"55aa8-1LfQMItuJxFw3lEqSbomPCGDiIc"',
    mtime: "2026-12-17T20:56:00.416Z",
    size: 350888,
    path: "../public/assets/clinic-care-BEsiSNGo.jpg",
  },
  "/assets/contact-7xVl9_OQ.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"a9-Re4sinycfeB3SRSSuFZu+JVkJdQ"',
    mtime: "2026-12-17T20:56:00.414Z",
    size: 169,
    path: "../public/assets/contact-7xVl9_OQ.js",
  },
  "/assets/contact-DdNxJzt_.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"c2-a2FFHBpnP/u7pn5E2fjTmIeJPhg"',
    mtime: "2026-12-17T20:56:00.414Z",
    size: 194,
    path: "../public/assets/contact-DdNxJzt_.js",
  },
  "/assets/faq-7xVl9_OQ.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"a9-Re4sinycfeB3SRSSuFZu+JVkJdQ"',
    mtime: "2026-12-17T20:56:00.414Z",
    size: 169,
    path: "../public/assets/faq-7xVl9_OQ.js",
  },
  "/assets/contact-wr1ZxdI2.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"de3-ZnDKdzrXaVEiuHsFLYXtV0dr5vg"',
    mtime: "2026-12-17T20:56:00.414Z",
    size: 3555,
    path: "../public/assets/contact-wr1ZxdI2.js",
  },
  "/assets/faq-jaogdq7-.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"ba-3Ue92Us5BsxnmXs0REB03ihKXz8"',
    mtime: "2026-12-17T20:56:00.414Z",
    size: 186,
    path: "../public/assets/faq-jaogdq7-.js",
  },
  "/assets/gallery-7xVl9_OQ.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"a9-Re4sinycfeB3SRSSuFZu+JVkJdQ"',
    mtime: "2026-12-17T20:56:00.414Z",
    size: 169,
    path: "../public/assets/gallery-7xVl9_OQ.js",
  },
  "/assets/gallery-C0xAXDbI.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"b7-zFyQjtm6ADNAwxLkuhzljSPvF6s"',
    mtime: "2026-12-17T20:56:00.414Z",
    size: 183,
    path: "../public/assets/gallery-C0xAXDbI.js",
  },
  "/assets/gallery-D8bS1xHk.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"363-Je02XGc9jbL4fDvl1+jI53Qtkio"',
    mtime: "2026-12-17T20:56:00.414Z",
    size: 867,
    path: "../public/assets/gallery-D8bS1xHk.js",
  },
  "/assets/faq-VrAdxpV7.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"8db-RLZ79AMGcUyBcq9GM8ND68hTOFU"',
    mtime: "2026-12-17T20:56:00.414Z",
    size: 2267,
    path: "../public/assets/faq-VrAdxpV7.js",
  },
  "/assets/jsx-runtime-BkSabwWG.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"3c1-VkW1xFbt56H2FC99QIi6PTzaFIo"',
    mtime: "2026-12-17T20:56:00.414Z",
    size: 961,
    path: "../public/assets/jsx-runtime-BkSabwWG.js",
  },
  "/assets/matchContext-N8S3KqoB.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"1060b-gK0kVd0giKekcMHYeWdEpXFfT8c"',
    mtime: "2026-12-17T20:56:00.415Z",
    size: 67083,
    path: "../public/assets/matchContext-N8S3KqoB.js",
  },
  "/assets/hand-therapy-CMvdynAP.jpg": {
    type: "image/jpeg",
    etag: '"73ede-4pChOwCpTg//hOJ7VSv9N3CLnwk"',
    mtime: "2026-12-17T20:56:00.416Z",
    size: 474846,
    path: "../public/assets/hand-therapy-CMvdynAP.jpg",
  },
  "/assets/privacy-CJU_r-df.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"39f-gSG4hnwcm0QAEGkH6QbtHkk4jwc"',
    mtime: "2026-12-17T20:56:00.415Z",
    size: 927,
    path: "../public/assets/privacy-CJU_r-df.js",
  },
  "/assets/public-content-JvL_beEY.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"14f4-bcS801T0pdQEJx4jsx5neHhP+VU"',
    mtime: "2026-12-17T20:56:00.415Z",
    size: 5364,
    path: "../public/assets/public-content-JvL_beEY.js",
  },
  "/assets/route-CX2LK7SW.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"8d-ilBg+hezeDKxEgaDt8cHrEygSzA"',
    mtime: "2026-12-17T20:56:00.415Z",
    size: 141,
    path: "../public/assets/route-CX2LK7SW.js",
  },
  "/assets/routes-VkBv_bDk.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"19ad-5Cj1TIf2nJDZKY01bbKgeaiCwAA"',
    mtime: "2026-12-17T20:56:00.415Z",
    size: 6573,
    path: "../public/assets/routes-VkBv_bDk.js",
  },
  "/assets/services-7xVl9_OQ.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"a9-Re4sinycfeB3SRSSuFZu+JVkJdQ"',
    mtime: "2026-12-17T20:56:00.415Z",
    size: 169,
    path: "../public/assets/services-7xVl9_OQ.js",
  },
  "/assets/services-CJKnVSdJ.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"287-xSt8Dk+tsY/MXIXlXiD7P6+76DM"',
    mtime: "2026-12-17T20:56:00.415Z",
    size: 647,
    path: "../public/assets/services-CJKnVSdJ.js",
  },
  "/assets/preload-helper-Dy6nZ-FD.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"a4a0-R1w4IIy+wkqM+O9n3S59LiNad6c"',
    mtime: "2026-12-17T20:56:00.415Z",
    size: 42144,
    path: "../public/assets/preload-helper-Dy6nZ-FD.js",
  },
  "/assets/services-DujQnfWi.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"b5-o5d4o1UaknldXS/glPaSoWVMIZo"',
    mtime: "2026-12-17T20:56:00.415Z",
    size: 181,
    path: "../public/assets/services-DujQnfWi.js",
  },
  "/assets/index-Dy54oHlt.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"42481-GXMKKDMe6BnA9TOni8yIbrVg1ow"',
    mtime: "2026-12-17T20:56:00.410Z",
    size: 271489,
    path: "../public/assets/index-Dy54oHlt.js",
  },
  "/assets/therapists-0VrjUxfL.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"b9-4GqP8Quc05aQoFw6Uiowf776vOM"',
    mtime: "2026-12-17T20:56:00.415Z",
    size: 185,
    path: "../public/assets/therapists-0VrjUxfL.js",
  },
  "/assets/therapists-7xVl9_OQ.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"a9-Re4sinycfeB3SRSSuFZu+JVkJdQ"',
    mtime: "2026-12-17T20:56:00.416Z",
    size: 169,
    path: "../public/assets/therapists-7xVl9_OQ.js",
  },
  "/assets/styles-Dj1Udh7U.css": {
    type: "text/css; charset=utf-8",
    etag: '"13981-vVBN02eJdpWSx7T9wGWwvaRPNTQ"',
    mtime: "2026-12-17T20:56:00.416Z",
    size: 80257,
    path: "../public/assets/styles-Dj1Udh7U.css",
  },
  "/assets/portal-Bc4YNcCy.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"3ad12-oFO7Qzj6fIbp0JuAyvbRDb22c1c"',
    mtime: "2026-12-17T20:56:00.415Z",
    size: 240914,
    path: "../public/assets/portal-Bc4YNcCy.js",
  },
  "/assets/therapists-BxLrbPyP.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"271-BOzwu3BXbinBMD0+CN1SaIEUAn4"',
    mtime: "2026-12-17T20:56:00.416Z",
    size: 625,
    path: "../public/assets/therapists-BxLrbPyP.js",
  },
  "/assets/therapy-room-DPkD0kWB.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"39-X67SQ7hrFGI2YbFglcSFU4kqE8A"',
    mtime: "2026-12-17T20:56:00.416Z",
    size: 57,
    path: "../public/assets/therapy-room-DPkD0kWB.js",
  },
  "/assets/useSelector-BvaEZpKL.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"788-gRszVi3q7DLN+2uYvgJ78gUXdSw"',
    mtime: "2026-12-17T20:56:00.416Z",
    size: 1928,
    path: "../public/assets/useSelector-BvaEZpKL.js",
  },
  "/assets/therapy-room-CZhSc3sU.jpg": {
    type: "image/jpeg",
    etag: '"85706-0cZHUbPhhSNauYrLYTtIb+8h8k4"',
    mtime: "2026-12-17T20:56:00.417Z",
    size: 546566,
    path: "../public/assets/therapy-room-CZhSc3sU.jpg",
  },
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
  if (public_assets_data_default[id]) return true;
  for (const base in publicAssetBases) if (id.startsWith(base)) return true;
  return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = (m) =>
  function headersRouteRule(event) {
    for (const [key, value] of Object.entries(m.options || {}))
      event.res.headers.set(key, value);
  };
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
  const $0 = [
    {
      name: "headers",
      route: "/assets/**",
      handler: headers,
      options: { "cache-control": "public, max-age=31536000, immutable" },
    },
  ];
  return (m, p) => {
    let r = [];
    if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
    let s = p.split("/");
    if (s.length > 1) {
      if (s[1] === "assets")
        r.unshift({
          data: $0,
          params: { _: s.slice(2).join("/") },
        });
    }
    return r;
  };
})();
var _lazy_X6jQmK = defineLazyEventHandler(
  () => import("./_chunks/ssr-renderer.mjs"),
);
var findRoute = /* @__PURE__ */ (() => {
  const data = {
    route: "/**",
    handler: _lazy_X6jQmK,
  };
  return (_m, p) => {
    return {
      data,
      params: { _: p.slice(1) },
    };
  };
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
  const res = defaultHandler(error, event);
  return new FastResponse(
    typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2),
    res,
  );
};
function defaultHandler(error, event) {
  const unhandled = error.unhandled ?? !HTTPError.isError(error);
  const { status = 500, statusText = "" } = unhandled ? {} : error;
  if (status === 404) {
    const url = event.url || new URL(event.req.url);
    const baseURL = "/";
    if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL))
      return {
        status: 302,
        headers: new Headers({
          location: `${baseURL}${url.pathname.slice(1)}${url.search}`,
        }),
      };
  }
  const headers = new Headers(unhandled ? {} : error.headers);
  headers.set("content-type", "application/json; charset=utf-8");
  return {
    status,
    statusText,
    headers,
    body: {
      error: true,
      ...(unhandled
        ? {
            status,
            unhandled: true,
          }
        : typeof error.toJSON === "function"
          ? error.toJSON()
          : {
              status,
              statusText,
              message: error.message,
            }),
    },
  };
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
  for (const handler of errorHandlers)
    try {
      const response = await handler(error, event, { defaultHandler });
      if (response) return response;
    } catch (error) {
      console.error(error);
    }
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
  const captureError = (error, errorCtx) => {
    if (errorCtx?.event) {
      const errors = errorCtx.event.req.context?.nitro?.errors;
      if (errors)
        errors.push({
          error,
          context: errorCtx,
        });
    }
  };
  const h3App = createH3App({
    onError(error, event) {
      return error_handler_default(error, event);
    },
  });
  let appHandler = (req) => {
    req.context ||= {};
    req.context.nitro = req.context.nitro || { errors: [] };
    return h3App.fetch(req);
  };
  return {
    fetch: appHandler,
    h3: h3App,
    hooks: void 0,
    captureError,
  };
}
function createH3App(config) {
  const h3App = new H3Core(config);
  h3App["~findRoute"] = (event) =>
    findRoute(event.req.method, event.url.pathname);
  h3App["~getMiddleware"] = (event, route) => {
    const pathname = event.url.pathname;
    const method = event.req.method;
    const middleware = [];
    const routeRules = getRouteRules(method, pathname);
    event.context.routeRules = routeRules?.routeRules;
    if (routeRules?.routeRuleMiddleware.length)
      middleware.push(...routeRules.routeRuleMiddleware);
    if (route?.data?.middleware?.length)
      middleware.push(...route.data.middleware);
    return middleware;
  };
  return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
  let instance = useNitroApp._instance;
  if (instance) return instance;
  instance = useNitroApp._instance = createNitroApp();
  globalThis.__nitro__ = globalThis.__nitro__ || {};
  globalThis.__nitro__[APP_ID] = instance;
  return instance;
}
function useNitroHooks() {
  const nitroApp = useNitroApp();
  const hooks = nitroApp.hooks;
  if (hooks) return hooks;
  return (nitroApp.hooks = new HookableCore());
}
function getRouteRules(method, pathname) {
  const m = findRouteRules(method, pathname);
  if (!m?.length) return { routeRuleMiddleware: [] };
  const routeRules = {};
  for (const layer of m)
    for (const rule of layer.data) {
      const currentRule = routeRules[rule.name];
      if (currentRule) {
        if (rule.options === false) {
          delete routeRules[rule.name];
          continue;
        }
        if (
          typeof currentRule.options === "object" &&
          typeof rule.options === "object"
        )
          currentRule.options = {
            ...currentRule.options,
            ...rule.options,
          };
        else currentRule.options = rule.options;
        currentRule.route = rule.route;
        currentRule.params = {
          ...currentRule.params,
          ...layer.params,
        };
      } else if (rule.options !== false)
        routeRules[rule.name] = {
          ...rule,
          params: layer.params,
        };
    }
  const middleware = [];
  const orderedRules = Object.values(routeRules).sort(
    (a, b) => (a.handler?.order || 0) - (b.handler?.order || 0),
  );
  for (const rule of orderedRules) {
    if (rule.options === false || !rule.handler) continue;
    middleware.push(rule.handler(rule));
  }
  return {
    routeRules,
    routeRuleMiddleware: middleware,
  };
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
  const nitroApp = useNitroApp();
  const nitroHooks = useNitroHooks();
  return {
    async fetch(request, env, context) {
      globalThis.__env__ = env;
      augmentReq(request, {
        env,
        context,
      });
      const ctxExt = {};
      const url = new URL(request.url);
      if (hooks.fetch) {
        const res = await hooks.fetch(request, env, context, url, ctxExt);
        if (res) return res;
      }
      return await nitroApp.fetch(request);
    },
    scheduled(controller, env, context) {
      globalThis.__env__ = env;
      context.waitUntil(
        nitroHooks.callHook("cloudflare:scheduled", {
          controller,
          env,
          context,
        }) || Promise.resolve(),
      );
    },
    email(message, env, context) {
      globalThis.__env__ = env;
      context.waitUntil(
        nitroHooks.callHook("cloudflare:email", {
          message,
          event: message,
          env,
          context,
        }) || Promise.resolve(),
      );
    },
    queue(batch, env, context) {
      globalThis.__env__ = env;
      context.waitUntil(
        nitroHooks.callHook("cloudflare:queue", {
          batch,
          event: batch,
          env,
          context,
        }) || Promise.resolve(),
      );
    },
    tail(traces, env, context) {
      globalThis.__env__ = env;
      context.waitUntil(
        nitroHooks.callHook("cloudflare:tail", {
          traces,
          env,
          context,
        }) || Promise.resolve(),
      );
    },
    trace(traces, env, context) {
      globalThis.__env__ = env;
      context.waitUntil(
        nitroHooks.callHook("cloudflare:trace", {
          traces,
          env,
          context,
        }) || Promise.resolve(),
      );
    },
  };
}
function augmentReq(cfReq, ctx) {
  const req = cfReq;
  req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
  req.runtime ??= { name: "cloudflare" };
  req.runtime.cloudflare = {
    ...req.runtime.cloudflare,
    ...ctx,
  };
  req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({
  fetch(cfRequest, env, context, url) {
    if (env.ASSETS && isPublicAssetURL(url.pathname))
      return env.ASSETS.fetch(cfRequest);
  },
});
//#endregion
export { cloudflare_module_default as default };
