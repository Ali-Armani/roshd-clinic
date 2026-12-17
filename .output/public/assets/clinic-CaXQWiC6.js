import { r as e } from "./jsx-runtime-BkSabwWG.js";
import { N as t, i as n } from "./matchContext-N8S3KqoB.js";
var r = e(t(), 1);
function i(e) {
  let t = n();
  return r.useCallback(
    (n) => t.navigate({ ...n, from: n.from ?? e?.from }),
    [e?.from, t],
  );
}
function a(e) {
  let t = Object.values(e).filter((e) => typeof e == `number`);
  return Object.entries(e)
    .filter(([e, n]) => t.indexOf(+e) === -1)
    .map(([e, t]) => t);
}
function o(e, t = `|`) {
  return e.map((e) => le(e)).join(t);
}
function s(e, t) {
  return typeof t == `bigint` ? t.toString() : t;
}
var c = class {
  constructor(e) {
    ((this._getter = e), (this._value = void 0));
  }
  get value() {
    let e = this._getter;
    return (
      e !== void 0 && ((this._value = e()), (this._getter = void 0)),
      this._value
    );
  }
};
function l(e) {
  return new c(e);
}
function u(e) {
  return e == null;
}
function d(e) {
  let t = +!!e.startsWith(`^`),
    n = e.endsWith(`$`) ? e.length - 1 : e.length;
  return e.slice(t, n);
}
function f(e, t, n) {
  Object.defineProperty(e, t, {
    value: n,
    writable: !0,
    enumerable: !0,
    configurable: !0,
  });
}
function p(e) {
  let t = Object.getOwnPropertyDescriptor(e, `shape`);
  return t?.get ? t.get.raw : t?.value;
}
function m(e) {
  return p(e._zod.def) ?? e._zod.def.shape;
}
function h(e, t, n) {
  Object.defineProperty(e, t, {
    get() {
      let e = n();
      return (f(this, t, e), e);
    },
    enumerable: !0,
    configurable: !0,
  });
}
function ee(e, t, n) {
  t in e ? f(e, t, n) : (e[t] = n);
}
function g(e, t, n, r) {
  let i = m(t);
  for (let a of n) {
    let n = Object.getOwnPropertyDescriptor(i, a);
    n.enumerable &&
      (n.get
        ? h(e, a, () => {
            let e = t._zod.def.shape[a];
            return r ? r(e, a) : e;
          })
        : ee(e, a, r ? r(n.value, a) : n.value));
  }
}
function te(e, t) {
  for (let n of Reflect.ownKeys(t)) {
    let r = Object.getOwnPropertyDescriptor(t, n);
    r.enumerable && (r.get ? h(e, n, () => t[n]) : ee(e, n, r.value));
  }
}
function _(...e) {
  let t = {};
  for (let n of e) {
    let e = Object.getOwnPropertyDescriptors(n);
    Object.assign(t, e);
  }
  return Object.defineProperties({}, t);
}
function ne(e) {
  return JSON.stringify(e);
}
function re(e) {
  return e
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, ``)
    .replace(/[\s_-]+/g, `-`)
    .replace(/^-+|-+$/g, ``);
}
var ie = `captureStackTrace` in Error ? Error.captureStackTrace : (...e) => {};
function ae(e) {
  return typeof e == `object` && !!e && !Array.isArray(e);
}
var oe = l(() => {
  if (
    M.jitless ||
    (typeof navigator < `u` && navigator?.userAgent?.includes(`Cloudflare`))
  )
    return !1;
  try {
    return (Function(``), !0);
  } catch {
    return !1;
  }
});
function v(e) {
  if (ae(e) === !1) return !1;
  let t = e.constructor;
  if (t === void 0 || typeof t != `function`) return !0;
  let n = t.prototype;
  return (
    ae(n) !== !1 &&
    Object.prototype.hasOwnProperty.call(n, `isPrototypeOf`) !== !1
  );
}
function se(e) {
  return v(e)
    ? { ...e }
    : Array.isArray(e)
      ? [...e]
      : e instanceof Map
        ? new Map(e)
        : e instanceof Set
          ? new Set(e)
          : e;
}
var ce = new Set([`string`, `number`, `symbol`]);
function y(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`);
}
function b(e, t, n) {
  let r = new e._zod.constr(t ?? e._zod.def);
  return ((!t || n?.parent) && (r._zod.parent = e), r);
}
function x(e) {
  let t = e;
  if (!t) return {};
  if (typeof t == `string`) return { error: () => t };
  if (t?.message !== void 0) {
    if (t?.error !== void 0)
      throw Error("Cannot specify both `message` and `error` params");
    t.error = t.message;
  }
  return (
    delete t.message,
    typeof t.error == `string` ? { ...t, error: () => t.error } : t
  );
}
function le(e) {
  return typeof e == `bigint`
    ? e.toString() + `n`
    : typeof e == `string`
      ? `"${e}"`
      : `${e}`;
}
function ue(e) {
  return Object.keys(e).filter(
    (t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === `optional`,
  );
}
var de = {
    safeint: [-(2 ** 53 - 1), 2 ** 53 - 1],
    int32: [-2147483648, 2147483647],
    uint32: [0, 4294967295],
    float32: [-34028234663852886e22, 34028234663852886e22],
    float64: [-Number.MAX_VALUE, Number.MAX_VALUE],
  },
  fe = {
    int64: [BigInt(`-9223372036854775808`), BigInt(`9223372036854775807`)],
    uint64: [BigInt(0), BigInt(`18446744073709551615`)],
  };
function pe(e, t) {
  let n = e._zod.def,
    r = n.checks;
  if (r && r.length > 0)
    throw Error(
      `.pick() cannot be used on object schemas containing refinements`,
    );
  let i = {};
  return (g(i, e, S(e, t)), b(e, _(n, { shape: i, checks: [] })));
}
function S(e, t) {
  let n = m(e),
    r = [];
  for (let e of Reflect.ownKeys(t)) {
    if (!Object.getOwnPropertyDescriptor(n, e)?.enumerable)
      throw Error(`Unrecognized key: "${String(e)}"`);
    t[e] && r.push(e);
  }
  return r;
}
function me(e, t) {
  let n = e._zod.def,
    r = n.checks;
  if (r && r.length > 0)
    throw Error(
      `.omit() cannot be used on object schemas containing refinements`,
    );
  let i = new Set(S(e, t)),
    a = {};
  return (
    g(
      a,
      e,
      Reflect.ownKeys(m(e)).filter((e) => !i.has(e)),
    ),
    b(e, _(n, { shape: a, checks: [] }))
  );
}
function he(e, t) {
  if (!v(t)) throw Error(`Invalid input to extend: expected a plain object`);
  let n = e._zod.def.checks;
  if (n && n.length > 0) {
    let n = m(e);
    for (let e of Reflect.ownKeys(t))
      if (Object.getOwnPropertyDescriptor(n, e) !== void 0)
        throw Error(
          "Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.",
        );
  }
  return b(e, _(e._zod.def, { shape: ge(e, t) }));
}
function ge(e, t) {
  let n = {};
  return (g(n, e, Reflect.ownKeys(m(e))), te(n, t), n);
}
function _e(e, t) {
  if (!v(t))
    throw Error(`Invalid input to safeExtend: expected a plain object`);
  return b(e, _(e._zod.def, { shape: ge(e, t) }));
}
function ve(e, t) {
  if (!t?._zod?.def)
    throw Error(
      "Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.",
    );
  if (e._zod.def.checks?.length)
    throw Error(
      `.merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.`,
    );
  let n = {};
  return (
    g(n, e, Reflect.ownKeys(m(e))),
    g(n, t, Reflect.ownKeys(m(t))),
    b(
      e,
      _(e._zod.def, {
        shape: n,
        get catchall() {
          return t._zod.def.catchall;
        },
        checks: t._zod.def.checks ?? [],
      }),
    )
  );
}
function ye(e, t, n, r = `partial`) {
  let i = t._zod.def.checks;
  if (i && i.length > 0)
    throw Error(
      `.${r}() cannot be used on object schemas containing refinements`,
    );
  let a = n ? new Set(S(t, n)) : void 0,
    o = {};
  return (
    g(
      o,
      t,
      Reflect.ownKeys(m(t)),
      e &&
        ((t, n) =>
          a && !a.has(n) ? t : new e({ type: `optional`, innerType: t })),
    ),
    b(t, _(t._zod.def, { shape: o, checks: [] }))
  );
}
function be(e, t, n) {
  let r = n ? new Set(S(t, n)) : void 0,
    i = {};
  return (
    g(i, t, Reflect.ownKeys(m(t)), (t, n) =>
      r && !r.has(n) ? t : new e({ type: `nonoptional`, innerType: t }),
    ),
    b(t, _(t._zod.def, { shape: i }))
  );
}
function C(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let n = t; n < e.issues.length; n++)
    if (e.issues[n]?.continue !== !0) return !0;
  return !1;
}
function xe(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let n = t; n < e.issues.length; n++)
    if (e.issues[n]?.continue === !1) return !0;
  return !1;
}
function Se(e, t) {
  return t.map((t) => {
    var n;
    return ((n = t).path ?? (n.path = []), t.path.unshift(e), t);
  });
}
function w(e) {
  return typeof e == `string` ? e : e?.message;
}
function Ce(e) {
  let t = [];
  for (let n of e ?? []) {
    let e = n._zod.def;
    if (!/_(length|size)$|_equals$/.test(e.check)) break;
    let r = e.maximum ?? e.length ?? e.size;
    r >= 0 && t.push([r, n]);
  }
  return t;
}
function we(e, t, n) {
  var r;
  for (let i = t; i < e.length; i++) (r = e[i]).schema ?? (r.schema = n);
}
function T(e, t, n) {
  var r;
  let i = e.inst?._zod?.traits;
  i?.has(`$ZodType`) &&
    (i.has(`$ZodCheck`)
      ? ((r = e).schema ?? (r.schema = e.inst))
      : (e.schema = e.inst));
  let a = e.schema === e.inst ? void 0 : e.schema?._zod.def?.error,
    o = e.message
      ? e.message
      : (w(e.inst?._zod.def?.error?.(e)) ??
        w(a?.(e)) ??
        w(t?.error?.(e)) ??
        w(n.customError?.(e)) ??
        w(n.localeError?.(e)) ??
        `Invalid input`),
    s = {};
  for (let t of Object.keys(e))
    t !== `inst` &&
      t !== `schema` &&
      t !== `continue` &&
      t !== `input` &&
      t !== `__proto__` &&
      (s[t] = e[t]);
  return (
    (s.path ??= []),
    (s.message = o),
    t?.reportInput && (s.input = e.input),
    s
  );
}
var Te = /[\uD800-\uDBFF]/;
function Ee(e) {
  let t = e.length;
  if (!Te.test(e)) return t;
  let n = t;
  for (let r = 0; r < t - 1; r++)
    (e.charCodeAt(r) & 64512) == 55296 &&
      (e.charCodeAt(r + 1) & 64512) == 56320 &&
      (n--, r++);
  return n;
}
function De(e) {
  return Array.isArray(e)
    ? `array`
    : typeof e == `string`
      ? `string`
      : `unknown`;
}
function Oe(e) {
  let t = typeof e;
  switch (t) {
    case `number`:
      return Number.isNaN(e) ? `nan` : `number`;
    case `object`: {
      if (e === null) return `null`;
      if (Array.isArray(e)) return `array`;
      let t = e;
      if (
        t &&
        Object.getPrototypeOf(t) !== Object.prototype &&
        `constructor` in t &&
        t.constructor
      )
        return t.constructor.name;
    }
  }
  return t;
}
function E(...e) {
  let [t, n, r] = e;
  return typeof t == `string`
    ? { message: t, code: `custom`, input: n, inst: r }
    : { ...t };
}
function ke(e, t) {
  for (let n in t) {
    let r = Object.getOwnPropertyDescriptor(t, n);
    r.get
      ? Object.defineProperty(e, n, { ...r, enumerable: !1 })
      : Me(e, n, r.value);
  }
}
function D(e, t, n, r = !0) {
  return (
    Object.defineProperty(e, t, {
      configurable: !0,
      writable: !0,
      enumerable: r,
      value: n,
    }),
    n
  );
}
function Ae(e, t, n) {
  return D(e, t, n, !1);
}
function je(e, t) {
  for (let n in e) {
    let r = e[n];
    Object.defineProperty(t, n, {
      configurable: !0,
      enumerable: !0,
      get() {
        return D(this, n, r(this));
      },
      set(e) {
        D(this, n, e);
      },
    });
  }
  return t;
}
function Me(e, t, n) {
  Object.defineProperty(e, t, {
    configurable: !0,
    get() {
      return this == null ? n : D(this, t, n.bind(this));
    },
    set(e) {
      D(this, t, e);
    },
  });
}
function Ne(e, t) {
  let n = Object.getPrototypeOf(e);
  return t in n ? void 0 : n;
}
var Pe,
  O = !1,
  Fe = {
    configurable: !0,
    get() {
      O = !0;
    },
  };
function k(e, t, n) {
  let r = Object.getPrototypeOf(e._zod);
  if (t in r && Pe !== e._zod) {
    Pe = void 0;
    return;
  }
  ((Pe = e._zod),
    Object.defineProperty(r, t, {
      configurable: !0,
      get() {
        Object.defineProperty(this, t, Fe);
        let e = O;
        O = !1;
        try {
          let r = n(this);
          return (
            O
              ? delete this[t]
              : Object.defineProperty(this, t, {
                  configurable: !0,
                  writable: !0,
                  value: r,
                }),
            (O ||= e),
            r
          );
        } catch (n) {
          throw (delete this[t], (O ||= e), n);
        }
      },
      set(e) {
        Object.defineProperty(this, t, {
          configurable: !0,
          writable: !0,
          value: e,
        });
      },
    }));
}
function Ie(e, t, n, r) {
  let i = Ne(e, t);
  i &&
    Object.defineProperty(i, t, {
      configurable: !0,
      get() {
        let e = {
          configurable: !0,
          writable: !0,
          enumerable: r,
          value: void 0,
        };
        return (
          Object.defineProperty(this, t, e),
          (e.value = n(this)),
          Object.defineProperty(this, t, e),
          e.value
        );
      },
      set(e) {
        Object.defineProperty(this, t, {
          configurable: !0,
          writable: !0,
          enumerable: r,
          value: e,
        });
      },
    });
}
var Le = `~constantCatch`;
function Re(e) {
  let t = () => e;
  return ((t[Le] = !0), t);
}
var ze,
  Be = { value: void 0, enumerable: !1 },
  Ve = `captureStackTrace` in Error ? Error : null;
function He(e) {
  let t = Ve;
  if (t) {
    let n = t.stackTraceLimit;
    if (typeof n == `number`) {
      try {
        t.stackTraceLimit = 0;
      } catch {
        return ((Ve = null), new e());
      }
      try {
        return new e();
      } finally {
        t.stackTraceLimit = n;
      }
    }
  }
  return new e();
}
function A(e, t, n, r) {
  let i = {};
  function a(e) {
    ((this.def = e), (this.constr = d), (this.traits = new Set()));
  }
  a.prototype = i;
  let o = n,
    s = o && new WeakSet();
  function c(n, r) {
    if (!n._zod) {
      Be.value = new a(r);
      try {
        Object.defineProperty(n, "_zod", Be);
      } finally {
        Be.value = void 0;
      }
    } else if (n._zod.traits.has(e)) return;
    if ((n._zod.traits.add(e), t(n, r), s)) {
      let e = Object.getPrototypeOf(n),
        t = n._zod.constr.prototype,
        r = e;
      for (; r && r !== t;) r = Object.getPrototypeOf(r);
      let i = r ?? e;
      s.has(i) || (s.add(i), ke(i, o));
    }
    let i = d.prototype;
    for (let e in i)
      Object.prototype.hasOwnProperty.call(i, e) &&
        (e in n || (n[e] = i[e].bind(n)));
  }
  let l = r?.Parent ?? Object;
  class u extends l {}
  Object.defineProperty(u, "name", { value: e });
  function d(e) {
    let t = r?.Parent ? He(u) : this;
    c(t, e);
    let n = t._zod.deferred;
    if (n) {
      for (let e of n) e();
      t._zod.deferred = void 0;
    }
    let i = globalThis.__zod_globalConfig?.postProcessor;
    return (i && i(t), t);
  }
  return (
    Object.defineProperty(d, "init", { value: c }),
    Object.defineProperty(d, Symbol.hasInstance, {
      value: (t) =>
        r?.Parent && t instanceof r.Parent ? !0 : t?._zod?.traits?.has(e),
    }),
    Object.defineProperty(d, "name", { value: e }),
    d
  );
}
var j = class extends Error {
    constructor() {
      super(
        `Encountered Promise during synchronous parse. Use .parseAsync() instead.`,
      );
    }
  },
  Ue = class extends Error {
    constructor(e) {
      (super(`Encountered unidirectional transform during encode: ${e}`),
        (this.name = `ZodEncodeError`));
    }
  };
(ze = globalThis).__zod_globalConfig ?? (ze.__zod_globalConfig = {});
var M = globalThis.__zod_globalConfig;
function N(e) {
  return (e && Object.assign(M, e), M);
}
function We() {
  let e = this._zod;
  return ((e.message ??= JSON.stringify(e.def, s, 2)), e.message);
}
function Ge(e) {
  this._zod.message = e;
}
var Ke = { get: We, set: Ge, enumerable: !0, configurable: !0 },
  qe = { value: void 0, enumerable: !1 },
  Je = new WeakSet([Object.prototype, Error.prototype]),
  Ye = (e, t) => {
    ((e.name = `$ZodError`),
      (qe.value = t),
      Object.defineProperty(e, "issues", qe),
      (qe.value = void 0),
      Object.defineProperty(e, "message", Ke));
    let n = Object.getPrototypeOf(e);
    Je.has(n) ||
      (Je.add(n),
      Object.defineProperty(n, "toString", {
        configurable: !0,
        enumerable: !1,
        get() {
          let e = () => this.message;
          return (
            Object.defineProperty(this, "toString", {
              value: e,
              configurable: !0,
              writable: !0,
            }),
            e
          );
        },
        set(e) {
          Object.defineProperty(this, "toString", {
            value: e,
            configurable: !0,
            writable: !0,
          });
        },
      }));
  },
  Xe = A(`$ZodError`, Ye);
A(`$ZodError`, Ye, void 0, { Parent: Error });
function Ze(e, t, n) {
  return (
    Object.prototype.hasOwnProperty.call(e, t) ||
      (t === `__proto__`
        ? Object.defineProperty(e, t, {
            value: n(),
            writable: !0,
            enumerable: !0,
            configurable: !0,
          })
        : (e[t] = n())),
    e[t]
  );
}
function Qe(e, t = (e) => e.message) {
  let n = {},
    r = [];
  for (let i of e.issues)
    i.path.length > 0 ? Ze(n, i.path[0], () => []).push(t(i)) : r.push(t(i));
  return { formErrors: r, fieldErrors: n };
}
function $e(e, t = (e) => e.message) {
  let n = { _errors: [] },
    r = (e, i = []) => {
      for (let a of e.issues)
        if (a.code === `invalid_union` && a.errors.length)
          a.errors.map((e) => r({ issues: e }, [...i, ...a.path]));
        else if (a.code === `invalid_key`)
          r({ issues: a.issues }, [...i, ...a.path]);
        else if (a.code === `invalid_element`)
          r({ issues: a.issues }, [...i, ...a.path]);
        else {
          let e = [...i, ...a.path];
          if (e.length === 0) n._errors.push(t(a));
          else {
            let r = n,
              i = 0;
            for (; i < e.length;) {
              let n = e[i],
                o = i === e.length - 1;
              if (n === `_errors`) {
                (o && r._errors.push(t(a)), i++);
                continue;
              }
              Object.prototype.hasOwnProperty.call(r, n) ||
                Object.defineProperty(r, n, {
                  value: { _errors: [] },
                  enumerable: !0,
                  writable: !0,
                  configurable: !0,
                });
              let s = r[n];
              (o && s._errors.push(t(a)), (r = s), i++);
            }
          }
        }
    };
  return (r(e), n);
}
function P(e, t) {
  return { callee: t?.callee ?? e, Err: t?.Err };
}
var et = (e) => {
    let t = (n, r, i, a) => {
      let o = i ? { ...i, async: !1 } : { async: !1 },
        s = n._zod.run({ value: r, issues: [] }, o);
      if (s instanceof Promise) throw new j();
      if (s.issues.length) {
        let n = new (a?.Err ?? e)(s.issues.map((e) => T(e, o, N())));
        throw (ie(n, a?.callee ?? t), n);
      }
      return s.value;
    };
    return t;
  },
  tt = (e) => {
    let t = async (n, r, i, a) => {
      let o = i ? { ...i, async: !0 } : { async: !0 },
        s = n._zod.run({ value: r, issues: [] }, o);
      if ((s instanceof Promise && (s = await s), s.issues.length)) {
        let n = new (a?.Err ?? e)(s.issues.map((e) => T(e, o, N())));
        throw (ie(n, a?.callee ?? t), n);
      }
      return s.value;
    };
    return t;
  },
  nt = (e) => (t, n, r) => {
    let i = r ? { ...r, async: !1 } : { async: !1 },
      a = t._zod.run({ value: n, issues: [] }, i);
    if (a instanceof Promise) throw new j();
    return a.issues.length
      ? rt(e, a.issues, i)
      : { success: !0, data: a.value };
  };
function rt(e, t, n) {
  let r;
  return {
    success: !1,
    get error() {
      return (
        r ||
          ((r = new e(t.map((e) => T(e, n, N())))), (t = void 0), (n = void 0)),
        r
      );
    },
    set error(e) {
      ((r = e), (t = void 0), (n = void 0));
    },
  };
}
var it = (e) => async (t, n, r) => {
    let i = r ? { ...r, async: !0 } : { async: !0 },
      a = t._zod.run({ value: n, issues: [] }, i);
    return (
      a instanceof Promise && (a = await a),
      a.issues.length ? rt(e, a.issues, i) : { success: !0, data: a.value }
    );
  },
  at = Symbol.for(`zod.compile.invalid`),
  ot = Symbol.for(`zod.compile.fallback`),
  st = (e, t, n) => {
    let r = e._zod.bag.validator;
    if (r !== void 0) {
      if (r(t) !== at) return !0;
      if (r.definite === !0 && n === void 0) return !1;
    }
    return ct(e, t, n);
  };
function ct(e, t, n) {
  let r = n
      ? { ...n, async: !1, abortEarly: !0 }
      : { async: !1, abortEarly: !0 },
    i = e._zod.bag.fallbackRun,
    a;
  if (
    (i
      ? ((r[ot] = !0), (a = i({ value: t, issues: [] }, r)))
      : (a = e._zod.run({ value: t, issues: [] }, r)),
    a instanceof Promise)
  )
    throw new j();
  return a.issues.length === 0;
}
var lt = async (e, t, n) => {
    let r = n
        ? { ...n, async: !0, abortEarly: !0 }
        : { async: !0, abortEarly: !0 },
      i = e._zod.run({ value: t, issues: [] }, r);
    return (i instanceof Promise && (i = await i), i.issues.length === 0);
  },
  ut = (e) => {
    let t = et(e),
      n = (e, r, i, a) => {
        let o = i ? { ...i, direction: `backward` } : { direction: `backward` };
        return t(e, r, o, P(n, a));
      };
    return n;
  },
  dt = (e) => {
    let t = et(e),
      n = (e, r, i, a) => t(e, r, i, P(n, a));
    return n;
  },
  ft = (e) => {
    let t = tt(e),
      n = async (e, r, i, a) => {
        let o = i ? { ...i, direction: `backward` } : { direction: `backward` };
        return await t(e, r, o, P(n, a));
      };
    return n;
  },
  pt = (e) => {
    let t = tt(e),
      n = async (e, r, i, a) => await t(e, r, i, P(n, a));
    return n;
  },
  mt = (e) => (t, n, r) => {
    let i = r ? { ...r, direction: `backward` } : { direction: `backward` };
    return nt(e)(t, n, i);
  },
  ht = (e) => (t, n, r) => nt(e)(t, n, r),
  gt = (e) => async (t, n, r) => {
    let i = r ? { ...r, direction: `backward` } : { direction: `backward` };
    return it(e)(t, n, i);
  },
  _t = (e) => async (t, n, r) => it(e)(t, n, r),
  vt = /^[cC][0-9a-z]{6,}$/,
  yt = /^[0-9a-z]+$/,
  bt = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
  xt = /^[0-9a-vA-V]{20}$/,
  St = /^[A-Za-z0-9]{27}$/,
  Ct = /^[a-zA-Z0-9_-]{21}$/;
function wt(e) {
  return RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
}
var Tt =
    /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
  Et =
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  Dt = (e) =>
    e
      ? RegExp(
          `^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`,
        )
      : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  Ot =
    /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
  kt = `^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$`;
function At() {
  return new RegExp(kt, `u`);
}
var jt =
    /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
  Mt =
    /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
  Nt =
    /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
  Pt =
    /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
  Ft =
    /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,
  It = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/,
  Lt = /^https?$/,
  Rt = /^\+[1-9]\d{6,14}$/,
  zt = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;
function Bt(e) {
  return RegExp(`^${e}$`);
}
var Vt = Bt(zt);
function Ht(e) {
  let t = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
  return typeof e.precision == `number`
    ? e.precision === -1
      ? `${t}`
      : e.precision === 0
        ? `${t}:[0-5]\\d`
        : `${t}:[0-5]\\d\\.\\d{${e.precision}}`
    : e.seconds
      ? `${t}:[0-5]\\d(?:\\.\\d+)?`
      : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function Ut(e) {
  return RegExp(`^${Ht(e)}$`);
}
function Wt(e) {
  let t = [`Z`];
  e.offset && t.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);
  let n = `${Ht({ precision: e.precision, seconds: !0 })}(?:${t.join(`|`)})`,
    r = e.local ? `${n}|${Ht({ precision: e.precision })}` : n;
  return RegExp(`^${zt}T(?:${r})$`);
}
var Gt = /^[\s\S]{0,}$/,
  Kt = /^[^A-Z]*$/,
  qt = /^[^a-z]*$/,
  F = A(`$ZodCheck`, (e, t) => {
    var n;
    ((e._zod ??= {}),
      (e._zod.def = t),
      (n = e._zod).onattach ?? (n.onattach = []));
  }),
  Jt = (e) => {
    let t = e.value;
    return !u(t) && t.length !== void 0;
  },
  Yt = A(`$ZodCheckMaxLength`, (e, t) => {
    var n;
    (F.init(e, t),
      (n = e._zod.def).when ?? (n.when = Jt),
      (e._zod.check = (n) => {
        let r = n.value,
          i = r.length;
        if ((typeof r == `string` && i > t.maximum ? Ee(r) : i) <= t.maximum)
          return;
        let a = De(r);
        n.issues.push({
          origin: a,
          code: `too_big`,
          maximum: t.maximum,
          inclusive: !0,
          input: r,
          inst: e,
          continue: !t.abort,
        });
      }));
  }),
  Xt = A(`$ZodCheckMinLength`, (e, t) => {
    var n;
    (F.init(e, t),
      (n = e._zod.def).when ?? (n.when = Jt),
      (e._zod.check = (n) => {
        let r = n.value,
          i = r.length;
        if (
          (typeof r == `string` && i >= t.minimum && i < t.minimum * 2
            ? Ee(r)
            : i) >= t.minimum
        )
          return;
        let a = De(r);
        n.issues.push({
          origin: a,
          code: `too_small`,
          minimum: t.minimum,
          inclusive: !0,
          input: r,
          inst: e,
          continue: !t.abort,
        });
      }));
  }),
  Zt = A(`$ZodCheckLengthEquals`, (e, t) => {
    var n;
    (F.init(e, t),
      (n = e._zod.def).when ?? (n.when = Jt),
      (e._zod.check = (n) => {
        let r = n.value,
          i = r.length,
          a =
            typeof r == `string` && i >= t.length && i <= t.length * 2
              ? Ee(r)
              : i;
        if (a === t.length) return;
        let o = De(r),
          s = a > t.length;
        n.issues.push({
          origin: o,
          ...(s
            ? { code: `too_big`, maximum: t.length }
            : { code: `too_small`, minimum: t.length }),
          inclusive: !0,
          exact: !0,
          input: n.value,
          inst: e,
          continue: !t.abort,
        });
      }));
  }),
  I = A(`$ZodCheckStringFormat`, (e, t) => {
    var n, r;
    (F.init(e, t),
      t.pattern
        ? ((n = e._zod).check ??
          (n.check = (n) => {
            ((t.pattern.lastIndex = 0),
              !t.pattern.test(n.value) &&
                n.issues.push({
                  origin: `string`,
                  code: `invalid_format`,
                  format: t.format,
                  input: n.value,
                  ...(t.pattern ? { pattern: t.pattern.toString() } : {}),
                  inst: e,
                  continue: !t.abort,
                }));
          }))
        : ((r = e._zod).check ?? (r.check = () => {})));
  }),
  Qt = A(`$ZodCheckRegex`, (e, t) => {
    (I.init(e, t),
      (e._zod.check = (n) => {
        ((t.pattern.lastIndex = 0),
          !t.pattern.test(n.value) &&
            n.issues.push({
              origin: `string`,
              code: `invalid_format`,
              format: `regex`,
              input: n.value,
              pattern: t.pattern.toString(),
              inst: e,
              continue: !t.abort,
            }));
      }));
  }),
  $t = A(`$ZodCheckLowerCase`, (e, t) => {
    ((t.pattern ??= Kt), I.init(e, t));
  }),
  en = A(`$ZodCheckUpperCase`, (e, t) => {
    ((t.pattern ??= qt), I.init(e, t));
  }),
  tn = A(`$ZodCheckIncludes`, (e, t) => {
    F.init(e, t);
    let n = y(t.includes);
    ((t.pattern = new RegExp(
      typeof t.position == `number` ? `^.{${t.position},}${n}` : n,
    )),
      (e._zod.check = (n) => {
        n.value.includes(t.includes, t.position) ||
          n.issues.push({
            origin: `string`,
            code: `invalid_format`,
            format: `includes`,
            includes: t.includes,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  nn = A(`$ZodCheckStartsWith`, (e, t) => {
    F.init(e, t);
    let n = RegExp(`^${y(t.prefix)}.*`);
    ((t.pattern ??= n),
      (e._zod.check = (n) => {
        n.value.startsWith(t.prefix) ||
          n.issues.push({
            origin: `string`,
            code: `invalid_format`,
            format: `starts_with`,
            prefix: t.prefix,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  rn = A(`$ZodCheckEndsWith`, (e, t) => {
    F.init(e, t);
    let n = RegExp(`.*${y(t.suffix)}$`);
    ((t.pattern ??= n),
      (e._zod.check = (n) => {
        n.value.endsWith(t.suffix) ||
          n.issues.push({
            origin: `string`,
            code: `invalid_format`,
            format: `ends_with`,
            suffix: t.suffix,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  an = A(`$ZodCheckOverwrite`, (e, t) => {
    (F.init(e, t),
      (e._zod.check = (e) => {
        e.value = t.tx(e.value);
      }));
  }),
  on = class {
    constructor(e = [], t = {}) {
      ((this.content = []),
        (this.indent = 0),
        (this.args = e),
        (this.closed = t));
    }
    indented(e) {
      this.indent += 1;
      try {
        e(this);
      } finally {
        --this.indent;
      }
    }
    write(e) {
      if (typeof e == `function`) {
        (e(this, { execution: `sync` }), e(this, { execution: `async` }));
        return;
      }
      let t = e
          .split(
            `
`,
          )
          .filter((e) => e),
        n = Math.min(...t.map((e) => e.length - e.trimStart().length)),
        r = t
          .map((e) => e.slice(n))
          .map((e) => ` `.repeat(this.indent * 2) + e);
      for (let e of r) this.content.push(e);
    }
    compile() {
      let e = Function,
        t = this?.content ?? [``];
      return new e(
        ...Object.keys(this.closed),
        `return function (${this.args.join(`, `)}) {\n${t.join(`
`)}\n};`,
      )(...Object.values(this.closed));
    }
  },
  sn = { major: 4, minor: 6, patch: 7 },
  L = A(
    `$ZodType`,
    (e, t) => {
      var n;
      ((e ??= {}),
        (e._zod.def = t),
        (e._zod.bag = e._zod.bag || {}),
        (e._zod.version = sn));
      let r = e._zod.def.checks,
        i = e._zod.traits.has(`$ZodCheck`)
          ? [e, ...(r ?? [])]
          : r?.length
            ? [...r]
            : [];
      for (let t of i) for (let n of t._zod.onattach) n(e);
      if (i.length === 0)
        ((n = e._zod).deferred ?? (n.deferred = []),
          e._zod.deferred?.push(() => {
            e._zod.run = e._zod.parse;
          }));
      else {
        let t = (t, n, r) => {
            if (t.memo) return t;
            let i = C(t),
              a;
            for (let o of n) {
              if (o._zod.def.when) {
                if (xe(t) || !o._zod.def.when(t)) continue;
              } else if (i) continue;
              let n = t.issues.length,
                s = o._zod.check(t);
              if (s instanceof Promise && r?.async === !1) throw new j();
              if (a || s instanceof Promise)
                a = (a ?? Promise.resolve()).then(async () => {
                  (await s,
                    t.issues.length !== n &&
                      (we(t.issues, n, e), (i ||= C(t, n))));
                });
              else {
                if (t.issues.length === n) continue;
                (we(t.issues, n, e), (i ||= C(t, n)));
              }
            }
            return a ? a.then(() => t) : t;
          },
          n = (n, r, a) => {
            if (C(n)) return ((n.aborted = !0), n);
            let o = t(r, i, a);
            if (o instanceof Promise) {
              if (a.async === !1) throw new j();
              return o.then((t) => e._zod.parse(t, a));
            }
            return e._zod.parse(o, a);
          };
        e._zod.run = (r, a) => {
          if (a.skipChecks) return e._zod.parse(r, a);
          if (a.direction === `backward`) {
            let t = e._zod.parse(
              { value: r.value, issues: [] },
              { ...a, skipChecks: !0 },
            );
            return t instanceof Promise
              ? t.then((e) => n(e, r, a))
              : n(t, r, a);
          }
          let o = e._zod.parse(r, a);
          if (o instanceof Promise) {
            if (a.async === !1) throw new j();
            return o.then((e) => t(e, i, a));
          }
          return t(o, i, a);
        };
      }
    },
    {
      get "~standard"() {
        return Ae(this, `~standard`, un(this));
      },
      set "~standard"(e) {
        D(this, `~standard`, e);
      },
    },
  ),
  cn = (e, t) =>
    e.issues.length
      ? { issues: e.issues.map((e) => T(e, t, N())) }
      : { value: e.value };
async function ln(e, t) {
  let n = { async: !0 };
  return cn(await e._zod.run({ value: t, issues: [] }, n), n);
}
function un(e) {
  return {
    validate: (t) => {
      let n = { async: !1 };
      try {
        let r = e._zod.run({ value: t, issues: [] }, n);
        if (!(r instanceof Promise)) return cn(r, n);
      } catch {}
      return ln(e, t);
    },
    vendor: `zod`,
    version: 1,
  };
}
var dn = A(`$ZodString`, (e, t) => {
    (L.init(e, t),
      (e._zod.pattern = t.pattern ?? Gt),
      (e._zod.parse = (n, r) => {
        if (t.coerce)
          try {
            n.value = String(n.value);
          } catch {}
        return (
          typeof n.value == `string` ||
            n.issues.push({
              expected: `string`,
              code: `invalid_type`,
              input: n.value,
              inst: e,
            }),
          n
        );
      }));
  }),
  R = A(`$ZodStringFormat`, (e, t) => {
    (I.init(e, t), dn.init(e, t));
  }),
  fn = A(`$ZodGUID`, (e, t) => {
    ((t.pattern ??= Et), R.init(e, t));
  }),
  pn = A(`$ZodUUID`, (e, t) => {
    if (t.version) {
      let e = { v1: 1, v2: 2, v3: 3, v4: 4, v5: 5, v6: 6, v7: 7, v8: 8 }[
        t.version
      ];
      if (e === void 0) throw Error(`Invalid UUID version: "${t.version}"`);
      t.pattern ??= Dt(e);
    } else t.pattern ??= Dt();
    R.init(e, t);
  }),
  mn = A(`$ZodEmail`, (e, t) => {
    ((t.pattern ??= Ot), R.init(e, t));
  });
function hn(e) {
  try {
    return typeof URL < `u` && typeof URL.canParse == `function`
      ? URL.canParse(e)
      : (new URL(e), !0);
  } catch {
    return !1;
  }
}
function gn(e, t) {
  return !(`normalize` in t) && !(`hostname` in t) && !(`protocol` in t)
    ? hn(e) || 2
    : _n(e, t);
}
function _n(e, t) {
  if (
    !t.normalize &&
    t.protocol?.source === Lt.source &&
    !/^https?:\/\//i.test(e)
  )
    return 1;
  try {
    if (typeof URL < `u`) {
      let t = URL;
      if (typeof t.parse == `function`) return t.parse(e) ?? 2;
    }
    return new URL(e);
  } catch {
    return 2;
  }
}
var vn = /[\t\n\r]/g;
function yn(e) {
  return e.replace(vn, ``);
}
function bn(e, t) {
  return ((t.lastIndex = 0), t.test(e.hostname));
}
function xn(e, t) {
  return (
    (t.lastIndex = 0),
    t.test(e.protocol.endsWith(`:`) ? e.protocol.slice(0, -1) : e.protocol)
  );
}
var Sn = A(`$ZodURL`, (e, t) => {
    (R.init(e, t),
      (e._zod.check = (n) => {
        try {
          let r = n.value.trim(),
            i = gn(r, t);
          if (i === 1) {
            n.issues.push({
              code: `invalid_format`,
              format: `url`,
              note: `Invalid URL format`,
              input: n.value,
              inst: e,
              continue: !t.abort,
            });
            return;
          }
          if (i === 2) {
            n.issues.push({
              code: `invalid_format`,
              format: `url`,
              input: n.value,
              inst: e,
              continue: !t.abort,
            });
            return;
          }
          if (i === !0) {
            n.value = yn(r);
            return;
          }
          (t.hostname &&
            !bn(i, t.hostname) &&
            n.issues.push({
              code: `invalid_format`,
              format: `url`,
              note: `Invalid hostname`,
              pattern: t.hostname.source,
              input: n.value,
              inst: e,
              continue: !t.abort,
            }),
            t.protocol &&
              !xn(i, t.protocol) &&
              n.issues.push({
                code: `invalid_format`,
                format: `url`,
                note: `Invalid protocol`,
                pattern: t.protocol.source,
                input: n.value,
                inst: e,
                continue: !t.abort,
              }),
            (n.value = t.normalize ? i.href : yn(r)));
          return;
        } catch {
          n.issues.push({
            code: `invalid_format`,
            format: `url`,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
        }
      }));
  }),
  Cn = A(`$ZodEmoji`, (e, t) => {
    ((t.pattern ??= At()), R.init(e, t));
  }),
  wn = A(`$ZodNanoID`, (e, t) => {
    if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1))
      throw Error(`Invalid nanoid length: ${t.length}`);
    ((t.pattern ??= t.length === void 0 ? Ct : wt(t.length)), R.init(e, t));
  }),
  Tn = A(`$ZodCUID`, (e, t) => {
    ((t.pattern ??= vt), R.init(e, t));
  }),
  En = A(`$ZodCUID2`, (e, t) => {
    ((t.pattern ??= yt), R.init(e, t));
  }),
  Dn = A(`$ZodULID`, (e, t) => {
    ((t.pattern ??= bt), R.init(e, t));
  }),
  On = A(`$ZodXID`, (e, t) => {
    ((t.pattern ??= xt), R.init(e, t));
  }),
  kn = A(`$ZodKSUID`, (e, t) => {
    ((t.pattern ??= St), R.init(e, t));
  }),
  An = A(`$ZodISODateTime`, (e, t) => {
    ((t.pattern ??= Wt(t)), R.init(e, t));
  }),
  jn = A(`$ZodISODate`, (e, t) => {
    ((t.pattern ??= Vt), R.init(e, t));
  }),
  Mn = A(`$ZodISOTime`, (e, t) => {
    ((t.pattern ??= Ut(t)), R.init(e, t));
  }),
  Nn = A(`$ZodISODuration`, (e, t) => {
    ((t.pattern ??= Tt), R.init(e, t));
  }),
  Pn = A(`$ZodIPv4`, (e, t) => {
    ((t.pattern ??= jt), R.init(e, t));
  }),
  Fn = /^[0-9a-fA-F:.]+$/;
function In(e) {
  return Fn.test(e) ? hn(`http://[${e}]`) : !1;
}
var Ln = A(`$ZodIPv6`, (e, t) => {
    ((t.pattern ??= Mt),
      R.init(e, t),
      (e._zod.check = (n) => {
        In(n.value) ||
          n.issues.push({
            code: `invalid_format`,
            format: `ipv6`,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  Rn = A(`$ZodCIDRv4`, (e, t) => {
    ((t.pattern ??= Nt), R.init(e, t));
  });
function zn(e) {
  let t = e.split(`/`);
  if (t.length !== 2) return !1;
  let [n, r] = t;
  if (!r) return !1;
  let i = Number(r);
  return `${i}` !== r || i < 0 || i > 128 ? !1 : In(n);
}
var Bn = A(`$ZodCIDRv6`, (e, t) => {
  ((t.pattern ??= Pt),
    R.init(e, t),
    (e._zod.check = (n) => {
      zn(n.value) ||
        n.issues.push({
          code: `invalid_format`,
          format: `cidrv6`,
          input: n.value,
          inst: e,
          continue: !t.abort,
        });
    }));
});
function Vn(e) {
  if (e === ``) return !0;
  if (/\s/.test(e) || e.length % 4 != 0) return !1;
  try {
    return (atob(e), !0);
  } catch {
    return !1;
  }
}
var Hn = /^[0-9a-zA-Z+/]*={0,2}$/,
  Un = A(`$ZodBase64`, (e, t) => {
    ((t.pattern ??= Hn),
      R.init(e, t),
      (e._zod.check = (n) => {
        Vn(n.value) ||
          n.issues.push({
            code: `invalid_format`,
            format: `base64`,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  Wn = /^[A-Za-z0-9_-]*$/;
function Gn(e) {
  if (!Wn.test(e)) return !1;
  let t = e.replace(/[-_]/g, (e) => (e === `-` ? `+` : `/`));
  return Vn(t.padEnd(Math.ceil(t.length / 4) * 4, `=`));
}
var Kn = A(`$ZodBase64URL`, (e, t) => {
    ((t.pattern ??= Wn),
      R.init(e, t),
      (e._zod.check = (n) => {
        Gn(n.value) ||
          n.issues.push({
            code: `invalid_format`,
            format: `base64url`,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  qn = A(`$ZodE164`, (e, t) => {
    ((t.pattern ??= Rt), R.init(e, t));
  });
function Jn(e, t = null) {
  try {
    let n = e.split(`.`);
    if (n.length !== 3) return !1;
    let [r] = n;
    if (!r) return !1;
    let i = JSON.parse(atob(r));
    return !(
      (`typ` in i && i?.typ !== `JWT`) ||
      !i.alg ||
      (t && (!(`alg` in i) || i.alg !== t))
    );
  } catch {
    return !1;
  }
}
var Yn = A(`$ZodJWT`, (e, t) => {
    (R.init(e, t),
      (e._zod.check = (n) => {
        Jn(n.value, t.alg) ||
          n.issues.push({
            code: `invalid_format`,
            format: `jwt`,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  Xn = A(`$ZodUnknown`, (e, t) => {
    (L.init(e, t), (e._zod.parse = (e) => e));
  }),
  Zn = A(`$ZodNever`, (e, t) => {
    (L.init(e, t),
      (e._zod.parse = (t, n) => (
        t.issues.push({
          expected: `never`,
          code: `invalid_type`,
          input: t.value,
          inst: e,
        }),
        t
      )));
  });
function Qn(e, t) {
  let n = Ce(e._zod.def.checks);
  if (!n.length) return;
  let r = Math.min(...n.map((e) => e[0])),
    i = e._zod.parse;
  e._zod.parse = (n, a) => {
    let o = t(n.value);
    if (o > r && !a?.skipChecks && a?.direction !== `backward`) {
      for (let [t, r] of Ce(e._zod.def.checks))
        if (o > t && r._zod.def.when(n)) {
          let t = n.issues.length;
          return (
            r._zod.check(n),
            (n.issues[t].continue = !1),
            we(n.issues, t, e),
            n
          );
        }
    }
    return i(n, a);
  };
}
var $n = (e) => (Array.isArray(e) ? e.length : -1);
function er(e, t, n) {
  (e.issues.length && t.issues.push(...Se(n, e.issues)),
    (t.value[n] = e.value));
}
var tr = A(`$ZodArray`, (e, t) => {
  L.init(e, t);
  let n = M.memoizer;
  (n?.attach(e),
    (e._zod.parse = (r, i) => {
      let a = r.value;
      if (!Array.isArray(a))
        return (
          r.issues.push({
            expected: `array`,
            code: `invalid_type`,
            input: a,
            inst: e,
          }),
          r
        );
      r.value = n ? n.alloc(e, r, Array(a.length), i) : Array(a.length);
      let o = [],
        s = i?.abortEarly;
      for (let e = 0; e < a.length; e++) {
        let n = a[e],
          c = t.element._zod.run({ value: n, issues: [] }, i);
        if (c instanceof Promise) o.push(c.then((t) => er(t, r, e)));
        else if ((er(c, r, e), s && c.issues.length !== 0 && C(c))) break;
      }
      return o.length ? Promise.all(o).then(() => r) : r;
    }),
    Qn(e, $n));
});
function nr(e, t, n, r, i, a) {
  let o = n in r,
    s = a === `optional`;
  if (!(!o && s && i === `optional`)) {
    if (e.issues.length) {
      if (i !== void 0 && s && !o) return;
      t.issues.push(...Se(n, e.issues));
    }
    if (!o && i === void 0) {
      e.issues.length ||
        t.issues.push({
          code: `invalid_type`,
          expected: `nonoptional`,
          input: void 0,
          path: [n],
        });
      return;
    }
    e.value === void 0
      ? (o || (i === `defaulted` && !s)) && (t.value[n] = void 0)
      : (t.value[n] = e.value);
  }
}
var rr = [];
function ir(e) {
  let t = Object.keys(e.shape),
    n = Object.getOwnPropertySymbols(e.shape),
    r = n.length ? n : rr,
    i = r.length ? [...t, ...r] : t;
  for (let t of i)
    if (!e.shape?.[t]?._zod?.traits?.has(`$ZodType`))
      throw Error(
        `Invalid element at key "${String(t)}": expected a Zod schema`,
      );
  let a = ue(e.shape);
  return {
    ...e,
    allKeys: i,
    symbolKeys: r,
    keySet: new Set(t),
    numKeys: t.length,
    optionalKeys: new Set(a),
  };
}
function ar(e, t, n, r, i, a, o) {
  let s = [],
    c = i.keySet,
    l = i.catchall._zod,
    u = l.def.type,
    d = l.optin,
    f = l.optout,
    p = 0;
  for (let i in t) {
    if (o && n.issues.length !== p) {
      if (C(n, p)) break;
      p = n.issues.length;
    }
    if (c.has(i)) continue;
    if (i === `__proto__`) {
      u === `never` && s.push(i);
      continue;
    }
    if (u === `never`) {
      s.push(i);
      continue;
    }
    let a = l.run({ value: t[i], issues: [] }, r);
    a instanceof Promise
      ? e.push(a.then((e) => nr(e, n, i, t, d, f)))
      : nr(a, n, i, t, d, f);
  }
  return (
    s.length &&
      n.issues.push({
        code: `unrecognized_keys`,
        keys: s,
        input: t,
        inst: a,
        continue: !0,
      }),
    e.length ? Promise.all(e).then(() => n) : n
  );
}
var or = A(`$ZodObject`, (e, t) => {
    L.init(e, t);
    let n = Object.getOwnPropertyDescriptor(t, `shape`),
      r = n?.get ? n.get.raw : (t.shape ?? {});
    if (r) {
      let e = () => {
        let n = { ...r };
        return (
          Object.defineProperty(t, "shape", { value: n }),
          (e.raw = n),
          n
        );
      };
      ((e.raw = r), Object.defineProperty(t, "shape", { get: e }));
    }
    let i = l(() => ir(t));
    k(e, `propValues`, (e) => {
      let t = e.def.shape,
        n = {};
      for (let e in t) {
        let r = t[e]._zod;
        if (r.values) {
          Object.prototype.hasOwnProperty.call(n, e) || f(n, e, new Set());
          for (let t of r.values) n[e].add(t);
          r.optin !== void 0 && n[e].add(void 0);
        }
      }
      return n;
    });
    let a = ae,
      o = t.catchall,
      s,
      c = M.memoizer;
    (c?.attach(e),
      (e._zod.parse = (t, n) => {
        s ??= i.value;
        let r = t.value;
        if (!a(r))
          return (
            t.issues.push({
              expected: `object`,
              code: `invalid_type`,
              input: r,
              inst: e,
            }),
            t
          );
        t.value = c ? c.alloc(e, t, {}, n) : {};
        let l = [],
          u = s.shape,
          d = n?.abortEarly,
          f = t.issues.length;
        for (let e of s.allKeys) {
          if (d && t.issues.length !== f) {
            if (C(t, f)) break;
            f = t.issues.length;
          }
          if (e === `__proto__`) continue;
          let i = u[e],
            a = i._zod.optin,
            o = i._zod.optout,
            s = i._zod.run({ value: r[e], issues: [] }, n);
          s instanceof Promise
            ? l.push(s.then((n) => nr(n, t, e, r, a, o)))
            : nr(s, t, e, r, a, o);
        }
        return o
          ? ar(l, r, t, n, i.value, e, d === !0)
          : l.length
            ? Promise.all(l).then(() => t)
            : t;
      }));
  }),
  sr = A(`$ZodObjectJIT`, (e, t) => {
    or.init(e, t);
    let n = e._zod.parse,
      r = l(() => ir(t)),
      i = M.memoizer,
      a = (t) => {
        let n = r.value,
          a = n.symbolKeys,
          o = new on([`payload`, `ctx`], {
            shape: t,
            inst: e,
            memo: i,
            syms: a,
          }),
          s = (e) =>
            `shape[${e}]._zod.run({ value: input[${e}], issues: [] }, ctx)`,
          c = (e, t) => `
          let ${e}_ab = false;
          for (let i = 0; i < ${e}.issues.length; i++) {
            const iss = ${e}.issues[i];
            iss.path = iss.path ? [${t}, ...iss.path] : [${t}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${e}_ab = true;
          }
          if (${e}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
        o.write(`const input = payload.value;`);
        let l = Object.create(null),
          u = 0;
        for (let e of n.allKeys) l[e] = `key_${u++}`;
        o.write(
          i
            ? `const newResult = memo.alloc(inst, payload, {}, ctx);`
            : `const newResult = {};`,
        );
        for (let e of n.allKeys) {
          if (e === `__proto__`) continue;
          let n = l[e],
            r = typeof e == `symbol` ? `syms[${a.indexOf(e)}]` : ne(e),
            i = `${r} in input`,
            u = t[e],
            d = u?._zod?.optin,
            f = d !== void 0,
            p = u?._zod?.optout === `optional`;
          if ((o.write(`const ${n} = ${s(r)};`), f && p)) {
            let e =
              d === `optional`
                ? `${n}_present`
                : `${n}.value !== undefined || ${n}_present`;
            o.write(`
        const ${n}_present = ${i};
        if (!${n}.issues.length || ${n}_present) {
          if (${n}.issues.length) {${c(n, r)}
          }

          if (${e}) {
            newResult[${r}] = ${n}.value;
          }
        }

      `);
          } else
            f
              ? (o.write(`
        if (${n}.issues.length) {${c(n, r)}
        }
      `),
                d === `defaulted`
                  ? o.write(`newResult[${r}] = ${n}.value;`)
                  : o.write(`
        if (${n}.value !== undefined || ${i}) {
          newResult[${r}] = ${n}.value;
        }
      `))
              : o.write(`
        const ${n}_present = ${i};
        if (${n}.issues.length) {${c(n, r)}
        }
        if (!${n}_present && !${n}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${r}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${n}_present) {
          newResult[${r}] = ${n}.value;
        }

      `);
        }
        return (
          o.write(`payload.value = newResult;`),
          o.write(`return payload;`),
          o.compile()
        );
      },
      o,
      s = ae,
      c = !M.jitless,
      u = c && oe.value,
      d = t.catchall,
      f;
    e._zod.parse = (i, l) => {
      f ??= r.value;
      let p = i.value;
      return s(p)
        ? c && u && l?.async === !1 && l.jitless !== !0
          ? ((o ||= a(t.shape)),
            (i = o(i, l)),
            d ? ar([], p, i, l, f, e, l?.abortEarly === !0) : i)
          : n(i, l)
        : (i.issues.push({
            expected: `object`,
            code: `invalid_type`,
            input: p,
            inst: e,
          }),
          i);
    };
  });
function cr(e, t, n, r) {
  for (let n of e) if (n.issues.length === 0) return ((t.value = n.value), t);
  let i = e.filter((e) => !C(e));
  return i.length === 1
    ? ((t.value = i[0].value), i[0])
    : (t.issues.push({
        code: `invalid_union`,
        input: t.value,
        inst: n,
        errors: e.map((e) => e.issues.map((e) => T(e, r, N()))),
      }),
      t);
}
var lr = A(`$ZodUnion`, (e, t) => {
    (L.init(e, t),
      k(e, `optin`, (e) =>
        e.def.options.some((e) => e._zod.optin === `defaulted`)
          ? `defaulted`
          : e.def.options.some((e) => e._zod.optin !== void 0)
            ? `optional`
            : void 0,
      ),
      k(e, `optout`, (e) =>
        e.def.options.some((e) => e._zod.optout === `optional`)
          ? `optional`
          : void 0,
      ),
      k(e, `values`, (e) => {
        if (e.def.options.every((e) => e._zod.values))
          return new Set(
            e.def.options.flatMap((e) => Array.from(e._zod.values)),
          );
      }),
      k(e, `pattern`, (e) => {
        if (e.def.options.every((e) => e._zod.pattern)) {
          let t = e.def.options.map((e) => e._zod.pattern);
          return RegExp(`^(${t.map((e) => d(e.source)).join(`|`)})$`);
        }
      }));
    let n = t.options.length === 1 ? t.options[0]._zod.run : null;
    e._zod.parse = (r, i) => {
      if (n) return n(r, i);
      let a = !1,
        o = [];
      for (let e of t.options) {
        let t = e._zod.run({ value: r.value, issues: [] }, i);
        if (t instanceof Promise) (o.push(t), (a = !0));
        else {
          if (t.issues.length === 0) return t;
          o.push(t);
        }
      }
      return a ? Promise.all(o).then((t) => cr(t, r, e, i)) : cr(o, r, e, i);
    };
  }),
  ur = A(`$ZodIntersection`, (e, t) => {
    (L.init(e, t),
      (e._zod.parse = (e, n) => {
        let r = e.value,
          i = t.left._zod.run({ value: r, issues: [] }, n),
          a = t.right._zod.run({ value: r, issues: [] }, n);
        return i instanceof Promise || a instanceof Promise
          ? Promise.all([i, a]).then(([t, n]) => fr(e, t, n))
          : fr(e, i, a);
      }));
  });
function dr(e, t) {
  if (e === t || (e instanceof Date && t instanceof Date && +e == +t))
    return { valid: !0, data: e };
  if (v(e) && v(t)) {
    let n = Object.keys(t),
      r = Object.keys(e).filter((e) => n.indexOf(e) !== -1),
      i = { ...e, ...t };
    Object.prototype.hasOwnProperty.call(i, `__proto__`) && delete i.__proto__;
    for (let n of r) {
      if (n === `__proto__`) continue;
      let r = dr(e[n], t[n]);
      if (!r.valid)
        return { valid: !1, mergeErrorPath: [n, ...r.mergeErrorPath] };
      i[n] = r.data;
    }
    return { valid: !0, data: i };
  }
  if (Array.isArray(e) && Array.isArray(t)) {
    if (e.length !== t.length) return { valid: !1, mergeErrorPath: [] };
    let n = [];
    for (let r = 0; r < e.length; r++) {
      let i = e[r],
        a = t[r],
        o = dr(i, a);
      if (!o.valid)
        return { valid: !1, mergeErrorPath: [r, ...o.mergeErrorPath] };
      n.push(o.data);
    }
    return { valid: !0, data: n };
  }
  return { valid: !1, mergeErrorPath: [] };
}
function fr(e, t, n) {
  let r = new Map(),
    i,
    a = new Map(),
    o = (e, t) => {
      let n;
      if (e.code === `unrecognized_keys` && !e.path?.length)
        ((i ??= e), (n = e.keys));
      else if (
        e.code === `invalid_key` &&
        e.origin === `record` &&
        e.path?.length === 1
      ) {
        let t = String(e.path[0]);
        (a.has(t) || a.set(t, e), (n = [t]));
      } else return !1;
      for (let e of n) (r.has(e) || r.set(e, {}), (r.get(e)[t] = !0));
      return !0;
    };
  for (let n of t.issues) o(n, `l`) || e.issues.push(n);
  for (let t of n.issues) o(t, `r`) || e.issues.push(t);
  let s = [...r].filter(([, e]) => e.l && e.r).map(([e]) => e);
  if (s.length) {
    let t = i ? s.filter((e) => i.keys.includes(e)) : [];
    t.length && e.issues.push({ ...i, keys: t });
    for (let n of s) !t.includes(n) && a.has(n) && e.issues.push(a.get(n));
  }
  let c = dr(t.value, n.value);
  if (!c.valid) {
    if (C(e)) return e;
    throw Error(
      `Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`,
    );
  }
  return ((e.value = c.data), e);
}
var pr = A(`$ZodEnum`, (e, t) => {
    L.init(e, t);
    let n = a(t.entries),
      r = new Set(n);
    ((e._zod.values = r),
      k(e, `pattern`, (e) => {
        let t = a(e.def.entries).filter((e) => ce.has(typeof e));
        return RegExp(
          t.length
            ? `^(${t.map((e) => y(e.toString())).join(`|`)})$`
            : `^[^\\s\\S]$`,
        );
      }),
      (e._zod.parse = (t, i) => {
        let a = t.value;
        return (
          r.has(a) ||
            t.issues.push({
              code: `invalid_value`,
              values: n,
              input: a,
              inst: e,
            }),
          t
        );
      }));
  }),
  mr = A(`$ZodTransform`, (e, t) => {
    (L.init(e, t),
      (e._zod.optin = `optional`),
      M.memoizer?.guard(e),
      (e._zod.parse = (n, r) => {
        if (r.direction === `backward`) throw new Ue(e.constructor.name);
        let i = t.transform(n.value, n);
        if (r.async)
          return (i instanceof Promise ? i : Promise.resolve(i)).then(
            (e) => ((n.value = e), n),
          );
        if (i instanceof Promise) throw new j();
        return ((n.value = i), n);
      }));
  });
function hr(e, t) {
  return ((e.value = t.issues.length ? void 0 : t.value), e);
}
var gr = A(`$ZodOptional`, (e, t) => {
    (L.init(e, t),
      k(e, `optin`, (e) =>
        e.def.innerType._zod.optin === `defaulted` ? `defaulted` : `optional`,
      ),
      (e._zod.optout = `optional`),
      k(e, `values`, (e) => {
        let t = e.def.innerType._zod.values;
        return t ? new Set([...t, void 0]) : void 0;
      }),
      k(e, `pattern`, (e) => {
        let t = e.def.innerType._zod.pattern;
        return t ? RegExp(`^(${d(t.source)})?$`) : void 0;
      }),
      (e._zod.parse = (e, n) => {
        if (e.value === void 0) {
          if (t.innerType._zod.optin !== `defaulted`) return e;
          let r = t.innerType._zod.run({ value: e.value, issues: [] }, n);
          return r instanceof Promise ? r.then((t) => hr(e, t)) : hr(e, r);
        }
        return t.innerType._zod.run(e, n);
      }));
  }),
  _r = A(`$ZodExactOptional`, (e, t) => {
    (gr.init(e, t),
      k(e, `values`, (e) => e.def.innerType._zod.values),
      k(e, `pattern`, (e) => e.def.innerType._zod.pattern),
      (e._zod.parse = (e, n) => t.innerType._zod.run(e, n)));
  }),
  vr = A(`$ZodNullable`, (e, t) => {
    (L.init(e, t),
      k(e, `optin`, (e) => e.def.innerType._zod.optin),
      k(e, `optout`, (e) => e.def.innerType._zod.optout),
      k(e, `pattern`, (e) => {
        let t = e.def.innerType._zod.pattern;
        return t ? RegExp(`^(${d(t.source)}|null)$`) : void 0;
      }),
      k(e, `values`, (e) =>
        e.def.innerType._zod.values
          ? new Set([...e.def.innerType._zod.values, null])
          : void 0,
      ),
      (e._zod.parse = (e, n) =>
        e.value === null ? e : t.innerType._zod.run(e, n)));
  }),
  yr = A(`$ZodDefault`, (e, t) => {
    (L.init(e, t),
      (e._zod.optin = `defaulted`),
      k(e, `values`, (e) => e.def.innerType._zod.values),
      (e._zod.parse = (e, n) => {
        if (n.direction === `backward`) return t.innerType._zod.run(e, n);
        if (e.value === void 0) return ((e.value = t.defaultValue), e);
        let r = t.innerType._zod.run(e, n);
        return r instanceof Promise ? r.then((e) => br(e, t)) : br(r, t);
      }));
  });
function br(e, t) {
  return (e.value === void 0 && (e.value = t.defaultValue), e);
}
var xr = A(`$ZodPrefault`, (e, t) => {
    (L.init(e, t),
      (e._zod.optin = `defaulted`),
      k(e, `values`, (e) => e.def.innerType._zod.values),
      (e._zod.parse = (e, n) => (
        n.direction === `backward` ||
          (e.value === void 0 && (e.value = t.defaultValue)),
        t.innerType._zod.run(e, n)
      )));
  }),
  Sr = A(`$ZodNonOptional`, (e, t) => {
    (L.init(e, t),
      k(e, `values`, (e) => {
        let t = e.def.innerType._zod.values;
        return t ? new Set([...t].filter((e) => e !== void 0)) : void 0;
      }),
      (e._zod.parse = (n, r) => {
        let i = t.innerType._zod.run(n, r);
        return i instanceof Promise ? i.then((t) => Cr(t, e)) : Cr(i, e);
      }));
  });
function Cr(e, t) {
  return (
    !e.issues.length &&
      e.value === void 0 &&
      e.issues.push({
        code: `invalid_type`,
        expected: `nonoptional`,
        input: e.value,
        inst: t,
      }),
    e
  );
}
function wr(e, t, n, r) {
  return t.issues.length
    ? ((e.value = n.catchValue({
        ...t,
        value: e.value,
        error: { issues: t.issues.map((e) => T(e, r, N())) },
        input: e.value,
      })),
      e)
    : ((e.value = t.value), t.memo && (e.memo = !0), e);
}
var Tr = A(`$ZodCatch`, (e, t) => {
    (L.init(e, t),
      k(e, `optin`, (e) =>
        e.def.innerType._zod.optin === `defaulted` ? `defaulted` : `optional`,
      ),
      k(e, `optout`, (e) => e.def.innerType._zod.optout),
      k(e, `values`, (e) => e.def.innerType._zod.values),
      (e._zod.parse = (e, n) => {
        if (n.direction === `backward`) return t.innerType._zod.run(e, n);
        let r = t.innerType._zod.run({ value: e.value, issues: [] }, n);
        return r instanceof Promise
          ? r.then((r) => wr(e, r, t, n))
          : wr(e, r, t, n);
      }));
  }),
  Er = A(`$ZodPipe`, (e, t) => {
    (L.init(e, t),
      k(e, `values`, (e) => e.def.in._zod.values),
      k(e, `optin`, (e) => e.def.in._zod.optin),
      k(e, `optout`, (e) => e.def.out._zod.optout),
      k(e, `propValues`, (e) => e.def.in._zod.propValues),
      (e._zod.parse = (e, n) => {
        if (n.direction === `backward`) {
          let r = t.out._zod.run(e, n);
          return r instanceof Promise
            ? r.then((e) => Dr(e, t.in, n))
            : Dr(r, t.in, n);
        }
        let r = t.in._zod.run(e, n);
        return r instanceof Promise
          ? r.then((e) => Dr(e, t.out, n))
          : Dr(r, t.out, n);
      }));
  });
function Dr(e, t, n) {
  return e.issues.some((e) => e.code !== `unrecognized_keys`)
    ? ((e.aborted = !0), e)
    : t._zod.run({ value: e.value, issues: e.issues }, n);
}
var Or = A(`$ZodReadonly`, (e, t) => {
  (L.init(e, t),
    k(e, `propValues`, (e) => e.def.innerType._zod.propValues),
    k(e, `values`, (e) => e.def.innerType._zod.values),
    k(e, `optin`, (e) => e.def.innerType?._zod?.optin),
    k(e, `optout`, (e) => e.def.innerType?._zod?.optout),
    (e._zod.parse = (e, n) => {
      if (n.direction === `backward`) return t.innerType._zod.run(e, n);
      let r = t.innerType._zod.run(e, n);
      return r instanceof Promise ? r.then(kr) : kr(r);
    }));
});
function kr(e) {
  return (e.memo || (e.value = Object.freeze(e.value)), e);
}
var Ar = A(`$ZodCustom`, (e, t) => {
  (F.init(e, t),
    L.init(e, t),
    (e._zod.parse = (e, t) => e),
    (e._zod.check = (n) => {
      let r = n.value,
        i = t.fn(r);
      if (i instanceof Promise) return i.then((t) => jr(t, n, r, e));
      jr(i, n, r, e);
    }));
});
function jr(e, t, n, r) {
  if (!e) {
    let e = {
      code: `custom`,
      input: n,
      inst: r,
      path: [...(r._zod.def.path ?? [])],
      continue: !r._zod.def.abort,
    };
    (r._zod.def.params && (e.params = r._zod.def.params), t.issues.push(E(e)));
  }
}
var Mr = class extends Error {
    constructor() {
      (super(`Cannot parse a reference cycle that closes through a transform`),
        (this.name = `ZodCyclicError`));
    }
  },
  Nr = `~memo`,
  Pr = [];
function Fr(e) {
  return typeof e == `object` && !!e;
}
function Ir(e) {
  return e.map((e) => (e.path ? { ...e, path: e.path.slice() } : { ...e }));
}
var Lr = new WeakMap(),
  z = 0,
  Rr = 1,
  B = 2;
function zr(e, t, n) {
  let r = Lr.get(e);
  if (r !== void 0) return r ? B : z;
  if (t.has(e)) return B;
  t.add(e);
  let i = z,
    a = (e) => {
      if (i !== B && e?._zod) {
        let r = zr(e, t, n);
        r > i && (i = r);
      }
    },
    o = (e, r) => {
      let i = z;
      for (let a of Reflect.ownKeys(e)) {
        let o = Object.getOwnPropertyDescriptor(e, a);
        if (r && !o.enumerable) continue;
        let s = o.get ? Rr : o.value?._zod ? zr(o.value, t, n) : z;
        s > i && (i = s);
      }
      return i;
    },
    s = (e) => {
      e > i && (i = e);
    },
    c = e._zod.def;
  switch (c.type) {
    case `object`: {
      let e = p(c);
      (s(e ? o(e, !0) : Rr), a(c.catchall));
      break;
    }
    case `array`:
      a(c.element);
      break;
    case `tuple`:
      for (let e of c.items) a(e);
      a(c.rest);
      break;
    case `record`:
    case `map`:
      (a(c.keyType), a(c.valueType));
      break;
    case `set`:
      a(c.valueType);
      break;
    case `union`:
      for (let e of c.options) a(e);
      break;
    case `intersection`:
      (a(c.left), a(c.right));
      break;
    case `optional`:
    case `nullable`:
    case `default`:
    case `prefault`:
    case `catch`:
    case `readonly`:
    case `nonoptional`:
    case `promise`:
    case `success`:
      a(c.innerType);
      break;
    case `pipe`:
      (a(c.in), a(c.out));
      break;
    case `function`:
      (a(c.input), a(c.output));
      break;
    case `lazy`: {
      let r = c._cachedInner ?? (n ? e._zod.innerType : void 0);
      s(r ? zr(r, t, !1) : Rr);
      break;
    }
    case `template_literal`:
    case `string`:
    case `number`:
    case `int`:
    case `boolean`:
    case `bigint`:
    case `symbol`:
    case `undefined`:
    case `null`:
    case `void`:
    case `never`:
    case `any`:
    case `unknown`:
    case `date`:
    case `nan`:
    case `enum`:
    case `literal`:
    case `file`:
    case `transform`:
    case `custom`:
      break;
    default:
      for (let e in c) {
        let t = Object.getOwnPropertyDescriptor(c, e);
        if (!t || t.get) continue;
        let n = t.value;
        if (!(!n || typeof n != `object`)) {
          if (n._zod) a(n);
          else if (Array.isArray(n)) for (let e of n) a(e);
        }
      }
  }
  return (t.delete(e), Br(e, i));
}
function Br(e, t) {
  return (t !== Rr && Lr.set(e, t === B), t);
}
function Vr(e, t) {
  let n = e.buckets.get(t);
  return (n || ((n = new WeakMap()), e.buckets.set(t, n)), n);
}
var Hr,
  Ur = [],
  Wr = {
    alloc(e, t, n) {
      let r = Hr;
      if (!r) return n;
      Hr = void 0;
      let i = { value: n, issues: null };
      return (r.set(t.value, i), Ur.push(i), n);
    },
    guard(e) {
      var t;
      ((t = e._zod).deferred ?? (t.deferred = []),
        e._zod.deferred.push(() => {
          let t = e._zod.parse,
            n = (e, n) => {
              if (n.direction !== `backward` && Kr(n, e.value)) throw new Mr();
              return t(e, n);
            };
          ((e._zod.parse = n), e._zod.run === t && (e._zod.run = n));
        }));
    },
    attach(e) {
      var t;
      let n,
        r = !1,
        i,
        a;
      ((t = e._zod).deferred ?? (t.deferred = []),
        e._zod.deferred.push(() => {
          let t = e._zod.parse,
            o = (s, c) => {
              if (n === void 0) {
                let i = zr(e, new Set(), !1);
                if (i === z)
                  return (
                    (e._zod.parse = t),
                    e._zod.run === o && (e._zod.run = t),
                    t(s, c)
                  );
                i === B || r ? (n = !0) : (r = !0);
              }
              let l = s.value;
              if (!Fr(l)) return t(s, c);
              let u = c[Nr];
              u ||
                ((u = { buckets: new WeakMap(), backEdges: void 0 }),
                (c[Nr] = u));
              let d;
              i === c ? (d = a) : ((d = Vr(u, e)), (i = c), (a = d));
              let f = d.get(l);
              if (f)
                return (
                  (s.value = f.value),
                  f.issues
                    ? f.issues.length && s.issues.push(...Ir(f.issues))
                    : ((s.memo = !0),
                      u.backEdges ?? (u.backEdges = new WeakSet()),
                      u.backEdges.add(f.value)),
                  s
                );
              Hr = d;
              let p = Ur.length,
                m = t(s, c);
              Hr = void 0;
              let h = Ur.length > p ? Ur.pop() : void 0;
              return m instanceof Promise
                ? m.then(
                    (e) => (
                      h && (h.issues = e.issues.length ? Ir(e.issues) : Pr),
                      e
                    ),
                  )
                : (h && (h.issues = m.issues.length ? Ir(m.issues) : Pr), m);
            };
          ((e._zod.parse = o), e._zod.run === t && (e._zod.run = o));
        }));
    },
  };
function Gr() {
  return Wr;
}
function Kr(e, t) {
  let n = e[Nr]?.backEdges;
  return n !== void 0 && Fr(t) && n.has(t);
}
var qr = () => {
  let e = {
    string: { unit: `characters`, verb: `to have` },
    file: { unit: `bytes`, verb: `to have` },
    array: { unit: `items`, verb: `to have` },
    set: { unit: `items`, verb: `to have` },
    map: { unit: `entries`, verb: `to have` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `input`,
      email: `email address`,
      url: `URL`,
      emoji: `emoji`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `ISO datetime`,
      date: `ISO date`,
      time: `ISO time`,
      duration: `ISO duration`,
      ipv4: `IPv4 address`,
      ipv6: `IPv6 address`,
      mac: `MAC address`,
      cidrv4: `IPv4 range`,
      cidrv6: `IPv6 range`,
      base64: `base64-encoded string`,
      base64url: `base64url-encoded string`,
      json_string: `JSON string`,
      e164: `E.164 number`,
      currency_code: `currency code`,
      credit_card: `credit card number`,
      iban: `IBAN`,
      jwt: `JWT`,
      template_literal: `input`,
    },
    r = { nan: `NaN` };
  function i(e, t) {
    return e === `number` && typeof t == `number` && !Number.isFinite(t)
      ? String(t)
      : (r[e] ?? e);
  }
  return (e) => {
    switch (e.code) {
      case `invalid_type`:
        return `Invalid input: expected ${i(e.expected)}, received ${i(Oe(e.input), e.input)}`;
      case `invalid_value`:
        return e.values.length === 1
          ? `Invalid input: expected ${le(e.values[0])}`
          : `Invalid option: expected one of ${o(e.values, `|`)}`;
      case `too_big`: {
        let n = e.exact ? `exactly ` : e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `Too big: expected ${e.origin ?? `value`} to have ${n}${e.maximum.toString()} ${r.unit ?? `elements`}`
          : `Too big: expected ${e.origin ?? `value`} to be ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.exact ? `exactly ` : e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `Too small: expected ${e.origin} to have ${n}${e.minimum.toString()} ${r.unit}`
          : `Too small: expected ${e.origin} to be ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Invalid string: must start with "${t.prefix}"`
          : t.format === `ends_with`
            ? `Invalid string: must end with "${t.suffix}"`
            : t.format === `includes`
              ? `Invalid string: must include "${t.includes}"`
              : t.format === `regex`
                ? `Invalid string: must match pattern ${t.pattern}`
                : `Invalid ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `Invalid number: must be a multiple of ${e.divisor}`;
      case `unrecognized_keys`:
        return `Unrecognized key${e.keys.length > 1 ? `s` : ``}: ${o(e.keys, `, `)}`;
      case `invalid_key`:
        return `Invalid key in ${e.origin}`;
      case `invalid_union`:
        return e.options && Array.isArray(e.options) && e.options.length > 0
          ? `Invalid discriminator value. Expected ${e.options.map((e) => `'${e}'`).join(` | `)}`
          : e.inclusive === !1
            ? `Invalid input: more than one option matched`
            : `Invalid input`;
      case `invalid_element`:
        return `Invalid value in ${e.origin}`;
      default:
        return `Invalid input`;
    }
  };
};
function Jr() {
  return { localeError: qr() };
}
var Yr,
  Xr = class {
    constructor() {
      ((this._map = new WeakMap()), (this._idmap = new Map()));
    }
    add(e, ...t) {
      let n = t[0];
      return (
        this._map.set(e, n),
        n && typeof n == `object` && `id` in n && this._idmap.set(n.id, e),
        this
      );
    }
    clear() {
      return ((this._map = new WeakMap()), (this._idmap = new Map()), this);
    }
    remove(e) {
      let t = this._map.get(e);
      return (
        t && typeof t == `object` && `id` in t && this._idmap.delete(t.id),
        this._map.delete(e),
        this
      );
    }
    get(e) {
      let t = e._zod.parent;
      if (t) {
        let n = { ...(this.get(t) ?? {}) };
        delete n.id;
        let r = { ...n, ...this._map.get(e) };
        return Object.keys(r).length ? r : void 0;
      }
      return this._map.get(e);
    }
    has(e) {
      return this._map.has(e);
    }
  };
function Zr() {
  return new Xr();
}
(Yr = globalThis).__zod_globalRegistry ?? (Yr.__zod_globalRegistry = Zr());
var V = globalThis.__zod_globalRegistry;
function Qr(e) {
  return ((e.checks &&= [...e.checks]), e);
}
function $r(e, t) {
  return new e(Qr({ type: `string`, ...x(t) }));
}
function ei(e, t) {
  return new e({
    type: `string`,
    format: `email`,
    check: `string_format`,
    abort: !1,
    ...x(t),
  });
}
function ti(e, t) {
  return new e({
    type: `string`,
    format: `guid`,
    check: `string_format`,
    abort: !1,
    ...x(t),
  });
}
function ni(e, t) {
  return new e({
    type: `string`,
    format: `uuid`,
    check: `string_format`,
    abort: !1,
    ...x(t),
  });
}
function ri(e, t) {
  return new e({
    type: `string`,
    format: `uuid`,
    check: `string_format`,
    abort: !1,
    version: `v4`,
    ...x(t),
  });
}
function ii(e, t) {
  return new e({
    type: `string`,
    format: `uuid`,
    check: `string_format`,
    abort: !1,
    version: `v6`,
    ...x(t),
  });
}
function ai(e, t) {
  return new e({
    type: `string`,
    format: `uuid`,
    check: `string_format`,
    abort: !1,
    version: `v7`,
    ...x(t),
  });
}
function oi(e, t) {
  return new e({
    type: `string`,
    format: `url`,
    check: `string_format`,
    abort: !1,
    ...x(t),
  });
}
function si(e, t) {
  return new e({
    type: `string`,
    format: `emoji`,
    check: `string_format`,
    abort: !1,
    ...x(t),
  });
}
function ci(e, t) {
  return new e({
    type: `string`,
    format: `nanoid`,
    check: `string_format`,
    abort: !1,
    ...x(t),
  });
}
function li(e, t) {
  return new e({
    type: `string`,
    format: `cuid`,
    check: `string_format`,
    abort: !1,
    ...x(t),
  });
}
function ui(e, t) {
  return new e({
    type: `string`,
    format: `cuid2`,
    check: `string_format`,
    abort: !1,
    ...x(t),
  });
}
function di(e, t) {
  return new e({
    type: `string`,
    format: `ulid`,
    check: `string_format`,
    abort: !1,
    ...x(t),
  });
}
function fi(e, t) {
  return new e({
    type: `string`,
    format: `xid`,
    check: `string_format`,
    abort: !1,
    ...x(t),
  });
}
function pi(e, t) {
  return new e({
    type: `string`,
    format: `ksuid`,
    check: `string_format`,
    abort: !1,
    ...x(t),
  });
}
function mi(e, t) {
  return new e({
    type: `string`,
    format: `ipv4`,
    check: `string_format`,
    abort: !1,
    ...x(t),
  });
}
function hi(e, t) {
  return new e({
    type: `string`,
    format: `ipv6`,
    check: `string_format`,
    abort: !1,
    ...x(t),
  });
}
function gi(e, t) {
  return new e({
    type: `string`,
    format: `cidrv4`,
    check: `string_format`,
    abort: !1,
    ...x(t),
  });
}
function _i(e, t) {
  return new e({
    type: `string`,
    format: `cidrv6`,
    check: `string_format`,
    abort: !1,
    ...x(t),
  });
}
function vi(e, t) {
  return new e({
    type: `string`,
    format: `base64`,
    check: `string_format`,
    abort: !1,
    ...x(t),
  });
}
function yi(e, t) {
  return new e({
    type: `string`,
    format: `base64url`,
    check: `string_format`,
    abort: !1,
    ...x(t),
  });
}
function bi(e, t) {
  return new e({
    type: `string`,
    format: `e164`,
    check: `string_format`,
    abort: !1,
    ...x(t),
  });
}
function xi(e, t) {
  return new e({
    type: `string`,
    format: `jwt`,
    check: `string_format`,
    abort: !1,
    ...x(t),
  });
}
function Si(e, t) {
  return new e({
    type: `string`,
    format: `datetime`,
    check: `string_format`,
    offset: !1,
    local: !1,
    precision: null,
    ...x(t),
  });
}
function Ci(e, t) {
  return new e({
    type: `string`,
    format: `date`,
    check: `string_format`,
    ...x(t),
  });
}
function wi(e, t) {
  return new e({
    type: `string`,
    format: `time`,
    check: `string_format`,
    precision: null,
    ...x(t),
  });
}
function Ti(e, t) {
  return new e({
    type: `string`,
    format: `duration`,
    check: `string_format`,
    ...x(t),
  });
}
function Ei(e) {
  return new e({ type: `unknown` });
}
function Di(e, t) {
  return new e({ type: `never`, ...x(t) });
}
function Oi(e, t) {
  return new Yt({ check: `max_length`, ...x(t), maximum: e });
}
function ki(e, t) {
  return new Xt({ check: `min_length`, ...x(t), minimum: e });
}
function Ai(e, t) {
  return new Zt({ check: `length_equals`, ...x(t), length: e });
}
function ji(e, t) {
  return new Qt({
    check: `string_format`,
    format: `regex`,
    ...x(t),
    pattern: e,
  });
}
function Mi(e) {
  return new $t({ check: `string_format`, format: `lowercase`, ...x(e) });
}
function Ni(e) {
  return new en({ check: `string_format`, format: `uppercase`, ...x(e) });
}
function Pi(e, t) {
  return new tn({
    check: `string_format`,
    format: `includes`,
    ...x(t),
    includes: e,
  });
}
function Fi(e, t) {
  return new nn({
    check: `string_format`,
    format: `starts_with`,
    ...x(t),
    prefix: e,
  });
}
function Ii(e, t) {
  return new rn({
    check: `string_format`,
    format: `ends_with`,
    ...x(t),
    suffix: e,
  });
}
function H(e) {
  return new an({ check: `overwrite`, tx: e });
}
function Li(e) {
  return H((t) => t.normalize(e));
}
function Ri() {
  return H((e) => e.trim());
}
function zi() {
  return H((e) => e.toLowerCase());
}
function Bi() {
  return H((e) => e.toUpperCase());
}
function Vi() {
  return H((e) => re(e));
}
function Hi(e, t, n) {
  return new e({ type: `array`, element: t, ...x(n) });
}
function Ui(e, t, n) {
  return new e({ type: `custom`, check: `custom`, fn: t, ...x(n) });
}
function Wi(e, t) {
  let n = Gi(
    (t) => (
      (t.addIssue = (e) => {
        if (typeof e == `string`) t.issues.push(E(e, t.value, n._zod.def));
        else {
          let r = e;
          (r.fatal && (r.continue = !1),
            (r.code ??= `custom`),
            `input` in r || (r.input = t.value),
            (r.inst ??= n),
            (r.continue ??= !n._zod.def.abort),
            t.issues.push(E(r)));
        }
      }),
      e(t.value, t)
    ),
    t,
  );
  return n;
}
function Gi(e, t) {
  let n = new F({ check: `custom`, ...x(t) });
  return ((n._zod.check = e), n);
}
function U(e, ...t) {
  for (let n of t)
    for (let t of Reflect.ownKeys(n))
      Object.prototype.propertyIsEnumerable.call(n, t) && f(e, t, n[t]);
  return e;
}
function Ki(e) {
  let t = e?.target ?? `draft-2020-12`;
  return (
    t === `draft-4` && (t = `draft-04`),
    t === `draft-7` && (t = `draft-07`),
    {
      processors: e.processors ?? {},
      metadataRegistry: e?.metadata ?? V,
      target: t,
      unrepresentable: e?.unrepresentable ?? `throw`,
      override: e?.override ?? (() => {}),
      io: e?.io ?? `output`,
      counter: 0,
      seen: new Map(),
      sharedDefsExtractedFor: void 0,
      sharedEmitDoneFor: void 0,
      cycles: e?.cycles ?? `ref`,
      reused: e?.reused ?? `inline`,
      intersections: [],
      deferred: [],
      external: e?.external ?? void 0,
    }
  );
}
function W(e, t, n, r, i) {
  let a =
    typeof t.unrepresentable == `function`
      ? t.unrepresentable({ zodSchema: e, path: r.path, message: i })
      : t.unrepresentable;
  if (a === `any`) return !1;
  if (a === void 0 || a === `throw`) throw Error(i);
  return (Object.assign(n, a), !0);
}
function G(e, t, n = { path: [], schemaPath: [] }) {
  var r;
  let i = e._zod.def,
    a = t.seen.get(e);
  if (a)
    return (
      a.count++,
      n.schemaPath.includes(e) && (a.cycle = n.path),
      a.schema
    );
  let o = { schema: {}, count: 1, cycle: void 0, path: n.path };
  (t.seen.set(e, o),
    (t.sharedDefsExtractedFor = void 0),
    (t.sharedEmitDoneFor = void 0));
  let s = e._zod.toJSONSchema?.();
  if (s) o.schema = s;
  else {
    let r = { ...n, schemaPath: [...n.schemaPath, e], path: n.path };
    if (e._zod.processJSONSchema) e._zod.processJSONSchema(t, o.schema, r);
    else {
      let n = o.schema,
        a = t.processors[i.type];
      if (!a)
        throw Error(
          `[toJSONSchema]: Non-representable type encountered: ${i.type}`,
        );
      a(e, t, n, r);
    }
    let a = e._zod.parent;
    a && ((o.ref ||= a), G(a, t, r), (t.seen.get(a).isParent = !0));
  }
  let c = t.metadataRegistry.get(e);
  return (
    c && U(o.schema, c),
    t.io === `input` &&
      K(e) &&
      (delete o.schema.examples, delete o.schema.default),
    t.io === `input` &&
      `_prefault` in o.schema &&
      ((r = o.schema).default ?? (r.default = o.schema._prefault)),
    delete o.schema._prefault,
    t.seen.get(e).schema
  );
}
function qi(e) {
  return e.replace(/~/g, `~0`).replace(/\//g, `~1`);
}
function Ji(e, t) {
  let n = e.seen.get(t);
  if (!n) throw Error(`Unprocessed schema. This is a bug in Zod.`);
  if (e.external && e.sharedDefsExtractedFor === e.external) return;
  let r = new Map();
  for (let t of e.seen.entries()) {
    let n = e.metadataRegistry.get(t[0])?.id;
    if (n) {
      let e = r.get(n);
      if (e && e !== t[0])
        throw Error(
          `Duplicate schema id "${n}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`,
        );
      r.set(n, t[0]);
    }
  }
  let i = (t) => {
      let r = e.target === `draft-2020-12` ? `$defs` : `definitions`;
      if (e.external) {
        let n = e.external.registry.get(t[0])?.id,
          i = e.external.uri ?? ((e) => e);
        if (n) return { ref: i(n) };
        let a = t[1].defId ?? t[1].schema.id ?? `schema${e.counter++}`;
        return (
          (t[1].defId = a),
          { defId: a, ref: `${i(`__shared`)}#/${r}/${qi(a)}` }
        );
      }
      let i = `#/${r}/`;
      if (t[1] === n && !t[1].schema.id) return { ref: `#` };
      let a = t[1].schema.id ?? `__schema${e.counter++}`;
      return { defId: a, ref: i + qi(a) };
    },
    a = (e) => {
      if (e[1].schema.$ref) return;
      let t = e[1],
        { ref: n, defId: r } = i(e);
      ((t.def = { ...t.schema }), r && (t.defId = r));
      let a = t.schema;
      for (let e in a) delete a[e];
      a.$ref = n;
    };
  if (e.cycles === `throw`)
    for (let t of e.seen.entries()) {
      let e = t[1];
      if (e.cycle)
        throw Error(`Cycle detected: #/${e.cycle?.join(`/`)}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
    }
  for (let n of e.seen.entries()) {
    let r = n[1];
    if (t === n[0]) {
      a(n);
      continue;
    }
    if (e.external) {
      let r = e.external.registry.get(n[0])?.id;
      if (t !== n[0] && r) {
        a(n);
        continue;
      }
    }
    if (e.metadataRegistry.get(n[0])?.id) {
      a(n);
      continue;
    }
    if (r.cycle) {
      a(n);
      continue;
    }
    r.count > 1 && e.reused === `ref` && a(n);
  }
  e.external && (e.sharedDefsExtractedFor = e.external);
}
function Yi(e) {
  let t = e.anyOf;
  if (!Array.isArray(t) || t.length === 0 || e.type !== void 0) return;
  let n = [];
  for (let e of t) {
    if (!e || typeof e != `object`) return;
    Yi(e);
    let t = Object.keys(e);
    if (t.length !== 1 || t[0] !== `type`) return;
    let r = e.type;
    for (let e of Array.isArray(r) ? r : [r]) {
      if (typeof e != `string`) return;
      n.includes(e) || n.push(e);
    }
  }
  (delete e.anyOf, (e.type = n.length === 1 ? n[0] : n));
}
var Xi = new Set([`type`, `properties`, `required`, `additionalProperties`]),
  Zi = [`oneOf`, `anyOf`];
function Qi(e) {
  let t = e.additionalProperties;
  return t === void 0 || t === !1 || typeof t != `object` || !t
    ? null
    : Object.keys(t).length
      ? t
      : null;
}
function $i(e) {
  let t = [];
  for (let n of e) {
    if (typeof n != `object` || n.type !== `object`) return null;
    for (let e in n) if (!Xi.has(e)) return null;
    t.push(n);
  }
  let n = {},
    r = new Set();
  for (let e of t) {
    for (let r in e.properties) {
      if (Object.prototype.hasOwnProperty.call(n, r)) continue;
      let e = [];
      for (let n of t) {
        let t = n.properties?.[r] ?? Qi(n);
        t != null &&
          (e.some((e) => JSON.stringify(e) === JSON.stringify(t)) || e.push(t));
      }
      f(n, r, e.length === 1 ? e[0] : ($i(e) ?? { allOf: e }));
    }
    for (let t of e.required ?? []) r.add(t);
  }
  let i = { type: `object`, properties: n };
  if (
    (r.size && (i.required = [...r]),
    t.every((e) => e.additionalProperties === !1))
  )
    i.additionalProperties = !1;
  else {
    let e = [];
    for (let n of t) {
      let t = Qi(n);
      t && !e.some((e) => JSON.stringify(e) === JSON.stringify(t)) && e.push(t);
    }
    e.length === 1
      ? (i.additionalProperties = e[0])
      : e.length > 1 && (i.additionalProperties = { allOf: e });
  }
  return i;
}
function ea(e) {
  let t = e.allOf;
  if (!Array.isArray(t) || t.length < 2) return;
  for (let t of Xi) if (t in e) return;
  let n = t.filter((e) => Zi.some((t) => Array.isArray(e[t]))),
    r = null;
  if (!n.length) r = $i(t);
  else {
    let e = n[0],
      i = Zi.find((t) => Array.isArray(e[t]));
    if (Object.keys(e).length !== 1) return;
    let a = t.filter((t) => t !== e),
      o = e[i].map((e) => $i([...a, e]));
    if (o.some((e) => !e)) return;
    r = { [i]: o };
  }
  r && (delete e.allOf, U(e, r));
}
function ta(e, t) {
  let n = e.seen.get(t);
  if (!n) throw Error(`Unprocessed schema. This is a bug in Zod.`);
  let r = (t) => {
    let n = e.seen.get(t);
    if (n.ref === null) return;
    let i = n.def ?? n.schema,
      a = { ...i },
      o = n.ref;
    if (((n.ref = null), o)) {
      r(o);
      let n = e.seen.get(o),
        s = n.schema;
      if (
        (s.$ref &&
        (e.target === `draft-07` ||
          e.target === `draft-04` ||
          e.target === `openapi-3.0`)
          ? ((i.allOf = i.allOf ?? []), i.allOf.push(s))
          : U(i, s),
        U(i, a),
        t._zod.parent === o)
      )
        for (let e in i)
          e !== `$ref` && e !== `allOf` && (e in a || delete i[e]);
      if (s.$ref && n.def)
        for (let e in i)
          e !== `$ref` &&
            e !== `allOf` &&
            e in n.def &&
            JSON.stringify(i[e]) === JSON.stringify(n.def[e]) &&
            delete i[e];
    }
    let s = t._zod.parent;
    if (s && s !== o) {
      r(s);
      let t = e.seen.get(s);
      if (t?.schema.$ref && ((i.$ref = t.schema.$ref), t.def))
        for (let e in i)
          e !== `$ref` &&
            e !== `allOf` &&
            e in t.def &&
            JSON.stringify(i[e]) === JSON.stringify(t.def[e]) &&
            delete i[e];
    }
    e.override({ zodSchema: t, jsonSchema: i, path: n.path ?? [] });
  };
  if (!e.external || e.sharedEmitDoneFor !== e.external) {
    for (let t of [...e.seen.entries()].reverse()) r(t[0]);
    if (e.target !== `openapi-3.0`)
      for (let t of e.seen.entries()) Yi(t[1].def ?? t[1].schema);
    for (let t of e.deferred) t();
    if (e.intersections.length) {
      let t = new Map();
      for (let n of e.seen.values())
        for (let e of [n.schema, n.def]) {
          let n = e?.allOf;
          if (!Array.isArray(n)) continue;
          let r = t.get(n);
          r ? r.push(e) : t.set(n, [e]);
        }
      for (let n of e.intersections) for (let e of t.get(n) ?? []) ea(e);
    }
  }
  let i = {};
  if (
    (e.target === `draft-2020-12`
      ? (i.$schema = `https://json-schema.org/draft/2020-12/schema`)
      : e.target === `draft-07`
        ? (i.$schema = `http://json-schema.org/draft-07/schema#`)
        : e.target === `draft-04`
          ? (i.$schema = `http://json-schema.org/draft-04/schema#`)
          : e.target,
    e.external?.uri)
  ) {
    let n = e.external.registry.get(t)?.id;
    if (!n) throw Error("Schema is missing an `id` property");
    i.$id = e.external.uri(n);
  }
  U(i, n.defId ? n.schema : (n.def ?? n.schema));
  let a = e.metadataRegistry.get(t)?.id;
  a !== void 0 && i.id === a && delete i.id;
  let o = e.external?.defs ?? {};
  if (!e.external || e.sharedEmitDoneFor !== e.external)
    for (let t of e.seen.entries()) {
      let e = t[1];
      e.def &&
        e.defId &&
        (e.def.id === e.defId && delete e.def.id, f(o, e.defId, e.def));
    }
  (e.external && (e.sharedEmitDoneFor = e.external),
    e.external ||
      (Object.keys(o).length > 0 &&
        (e.target === `draft-2020-12` ? (i.$defs = o) : (i.definitions = o))));
  try {
    let n = JSON.parse(JSON.stringify(i));
    return (
      Object.defineProperty(n, "~standard", {
        value: {
          ...t[`~standard`],
          jsonSchema: {
            input: ra(t, `input`, e.processors),
            output: ra(t, `output`, e.processors),
          },
        },
        enumerable: !1,
        writable: !1,
      }),
      n
    );
  } catch {
    throw Error(`Error converting schema to JSON.`);
  }
}
function K(e, t) {
  let n = t ?? { seen: new Set() };
  if (n.seen.has(e)) return !1;
  n.seen.add(e);
  let r = e._zod.def;
  if (r.type === `transform`) return !0;
  if (r.type === `array`) return K(r.element, n);
  if (r.type === `set`) return K(r.valueType, n);
  if (r.type === `lazy`) return K(r.getter(), n);
  if (
    r.type === `promise` ||
    r.type === `optional` ||
    r.type === `nonoptional` ||
    r.type === `nullable` ||
    r.type === `readonly` ||
    r.type === "default" ||
    r.type === `prefault` ||
    r.type === `catch`
  )
    return K(r.innerType, n);
  if (r.type === `intersection`) return K(r.left, n) || K(r.right, n);
  if (r.type === `record` || r.type === `map`)
    return K(r.keyType, n) || K(r.valueType, n);
  if (r.type === `pipe`)
    return e._zod.traits.has(`$ZodCodec`) ? !0 : K(r.in, n) || K(r.out, n);
  if (r.type === `object`) {
    for (let e in r.shape) if (K(r.shape[e], n)) return !0;
    return !1;
  }
  if (r.type === `union`) {
    for (let e of r.options) if (K(e, n)) return !0;
    return !1;
  }
  if (r.type === `tuple`) {
    for (let e of r.items) if (K(e, n)) return !0;
    return !!(r.rest && K(r.rest, n));
  }
  return !1;
}
var na =
    (e, t = {}) =>
    (n) => {
      let r = Ki({ ...n, processors: t });
      return (G(e, r), Ji(r, e), ta(r, e));
    },
  ra =
    (e, t, n = {}) =>
    (r) => {
      let { libraryOptions: i, target: a } = r ?? {},
        o = Ki({ ...(i ?? {}), target: a, io: t, processors: n });
      return (G(e, o), Ji(o, e), ta(o, e));
    },
  q = (e, t, n) => {
    (e[t] === void 0 || n > e[t]) && (e[t] = n);
  },
  J = (e, t, n) => {
    (e[t] === void 0 || n < e[t]) && (e[t] = n);
  },
  ia = (e, t) => {
    (q(e, `minimum`, t), J(e, `maximum`, t));
  },
  aa = (e, t) => {
    ((e.multipleOf ??= []), e.multipleOf.includes(t) || e.multipleOf.push(t));
  },
  oa = (e, t) => {
    ((e.patterns ??= new Set()), e.patterns.add(t));
  },
  sa = (e, t) => {
    e.mime = e.mime ? e.mime.filter((e) => t.includes(e)) : [...t];
  },
  ca = (e, t) => {
    ((e.format = t), t.includes(`int`) && (e.isInt = !0));
  },
  la = (e, t) => q(e, `minimum`, t.minimum),
  ua = (e, t) => J(e, `maximum`, t.maximum),
  da = (e) => (t, n) => {
    ca(t, n.format);
    let [r, i] = e[n.format];
    (q(t, `minimum`, r), J(t, `maximum`, i));
  },
  fa = {
    greater_than: (e, t) =>
      q(e, t.inclusive ? `minimum` : `exclusiveMinimum`, t.value),
    less_than: (e, t) =>
      J(e, t.inclusive ? `maximum` : `exclusiveMaximum`, t.value),
    multiple_of: (e, t) => aa(e, t.value),
    number_format: da(de),
    bigint_format: da(fe),
    min_length: la,
    max_length: ua,
    length_equals: (e, t) => ia(e, t.length),
    min_size: la,
    max_size: ua,
    size_equals: (e, t) => ia(e, t.size),
    string_format: (e, t) => {
      (ca(e, t.format),
        t.pattern && oa(e, t.pattern),
        (t.format === `base64` || t.format === `base64url`) &&
          (e.contentEncoding = t.format),
        (t.local || t.precision === -1) && (e.laxFormat = !0));
    },
    mime_type: (e, t) => sa(e, t.mime),
  };
function Y(e) {
  let t = {},
    n = e._zod.def,
    r = e._zod.traits.has(`$ZodCheck`)
      ? [e, ...(n.checks ?? [])]
      : (n.checks ?? []);
  for (let e of r) fa[e._zod.def.check]?.(t, e._zod.def);
  let i = e._zod.bag;
  (i.minimum !== void 0 && q(t, `minimum`, i.minimum),
    i.exclusiveMinimum !== void 0 &&
      q(t, `exclusiveMinimum`, i.exclusiveMinimum),
    i.maximum !== void 0 && J(t, `maximum`, i.maximum),
    i.exclusiveMaximum !== void 0 &&
      J(t, `exclusiveMaximum`, i.exclusiveMaximum),
    i.multipleOf !== void 0 && aa(t, i.multipleOf),
    i.format !== void 0 &&
      ((t.format ??= i.format), i.format.includes(`int`) && (t.isInt = !0)),
    i.mime && sa(t, i.mime));
  for (let e of i.patterns ?? []) oa(t, e);
  return t;
}
var pa = {
    guid: `uuid`,
    url: `uri`,
    datetime: `date-time`,
    json_string: `json-string`,
    regex: ``,
  },
  ma = new Map([
    [Hn, Ft],
    [Wn, It],
  ]),
  ha = (e) => ma.get(e) ?? e,
  ga = (e, t, n, r) => {
    let i = n;
    i.type = `string`;
    let {
      minimum: a,
      maximum: o,
      format: s,
      patterns: c,
      contentEncoding: l,
      laxFormat: u,
    } = Y(e);
    if (
      (typeof a == `number` && (i.minLength = a),
      typeof o == `number` && (i.maxLength = o),
      s &&
        ((i.format = pa[s] ?? s),
        i.format === `` && delete i.format,
        (s === `time` || u) && delete i.format),
      l && (i.contentEncoding = l),
      c && c.size > 0)
    ) {
      let e = [...c].map(ha);
      e.length === 1
        ? (i.pattern = e[0].source)
        : e.length > 1 &&
          (i.allOf = [
            ...e.map((e) => ({
              ...(t.target === `draft-07` ||
              t.target === `draft-04` ||
              t.target === `openapi-3.0`
                ? { type: `string` }
                : {}),
              pattern: e.source,
            })),
          ]);
    }
  },
  _a = (e, t, n, r) => {
    n.not = {};
  },
  va = (e, t, n, r) => {
    let i = e._zod.def,
      o = a(i.entries);
    if (o.length === 0) {
      n.not = {};
      return;
    }
    (o.every((e) => typeof e == `number`) && (n.type = `number`),
      o.every((e) => typeof e == `string`) && (n.type = `string`),
      (n.enum = o));
  },
  ya = (e, t, n, r) => {
    W(e, t, n, r, `Custom types cannot be represented in JSON Schema`);
  },
  ba = (e, t, n, r) => {
    W(e, t, n, r, `Transforms cannot be represented in JSON Schema`);
  },
  xa = (e, t, n, r) => {
    let i = n,
      a = e._zod.def,
      { minimum: o, maximum: s } = Y(e);
    (typeof o == `number` && (i.minItems = o),
      typeof s == `number` && (i.maxItems = s),
      (i.type = `array`),
      (i.items = G(a.element, t, { ...r, path: [...r.path, `items`] })));
  };
function Sa(e) {
  let t = e._zod.def;
  return t.type === `pipe` && t.in._zod.traits.has(`$ZodTransform`)
    ? Sa(t.out)
    : t.type === `catch`
      ? Sa(t.innerType)
      : e._zod.optin;
}
var Ca = (e, t, n, r) => {
    let i = n,
      a = e._zod.def,
      o = a.shape;
    if (
      Object.getOwnPropertySymbols(o).length &&
      W(e, t, i, r, `Symbol keys cannot be represented in JSON Schema`)
    )
      return;
    ((i.type = `object`), (i.properties = {}));
    for (let e in o)
      f(
        i.properties,
        e,
        G(o[e], t, { ...r, path: [...r.path, `properties`, e] }),
      );
    let s = [];
    for (let e of Object.keys(o)) {
      let n = a.shape[e];
      (t.io === `input` ? Sa(n) === void 0 : n._zod.optout === void 0) &&
        s.push(e);
    }
    (s.length > 0 && (i.required = s),
      a.catchall?._zod.def.type === `never`
        ? (i.additionalProperties = !1)
        : a.catchall
          ? a.catchall &&
            (i.additionalProperties = G(a.catchall, t, {
              ...r,
              path: [...r.path, `additionalProperties`],
            }))
          : t.io === `output` && (i.additionalProperties = !1));
  },
  wa = (e, t, n, r) => {
    let i = e._zod.def,
      a = i.inclusive === !1,
      o = i.options.map((e, n) =>
        G(e, t, { ...r, path: [...r.path, a ? `oneOf` : `anyOf`, n] }),
      );
    a ? (n.oneOf = o) : (n.anyOf = o);
  },
  Ta = (e, t, n, r) => {
    let i = e._zod.def,
      a = G(i.left, t, { ...r, path: [...r.path, `allOf`, 0] }),
      o = G(i.right, t, { ...r, path: [...r.path, `allOf`, 1] }),
      s = (e) => `allOf` in e && Object.keys(e).length === 1,
      c = [...(s(a) ? a.allOf : [a]), ...(s(o) ? o.allOf : [o])];
    ((n.allOf = c), t.intersections.push(c));
  },
  Ea = (e, t, n, r) => {
    let i = e._zod.def,
      a = G(i.innerType, t, r),
      o = t.seen.get(e);
    t.target === `openapi-3.0`
      ? ((o.ref = i.innerType), (n.nullable = !0))
      : (n.anyOf = [a, { type: `null` }]);
  },
  Da = (e, t, n, r) => {
    let i = e._zod.def;
    G(i.innerType, t, r);
    let a = t.seen.get(e);
    a.ref = i.innerType;
  },
  Oa = Symbol();
function ka(e, t, n, r, i) {
  let a = !1,
    o = JSON.stringify(e, (e, t) =>
      typeof t == `bigint` ? ((a = !0), null) : t,
    );
  return a
    ? (W(t, n, r, i, `BigInt defaults cannot be represented in JSON Schema`),
      Oa)
    : JSON.parse(o);
}
var Aa = (e, t, n, r) => {
    let i = e._zod.def;
    G(i.innerType, t, r);
    let a = t.seen.get(e);
    a.ref = i.innerType;
    let o = ka(i.defaultValue, e, t, n, r);
    o !== Oa && (n.default = o);
  },
  ja = (e, t, n, r) => {
    let i = e._zod.def;
    G(i.innerType, t, r);
    let a = t.seen.get(e);
    if (((a.ref = i.innerType), t.io !== `input`)) return;
    let o = ka(i.defaultValue, e, t, n, r);
    o !== Oa && (n._prefault = o);
  },
  Ma = (e, t, n, r) => {
    let i = e._zod.def;
    G(i.innerType, t, r);
    let a = t.seen.get(e);
    a.ref = i.innerType;
    let o;
    try {
      o = i.catchValue(void 0);
    } catch {
      W(e, t, n, r, `Dynamic catch values are not supported in JSON Schema`);
      return;
    }
    n.default = o;
  },
  Na = (e, t, n, r) => {
    let i = e._zod.def,
      a = i.in._zod.traits.has(`$ZodTransform`),
      o = t.io === `input` ? (a ? i.out : i.in) : i.out;
    G(o, t, r);
    let s = t.seen.get(e);
    s.ref = o;
  },
  Pa = (e, t, n, r) => {
    let i = e._zod.def;
    G(i.innerType, t, r);
    let a = t.seen.get(e);
    ((a.ref = i.innerType), (n.readOnly = !0));
  },
  Fa = (e, t, n, r) => {
    let i = e._zod.def;
    G(i.innerType, t, r);
    let a = t.seen.get(e);
    a.ref = i.innerType;
  },
  Ia = new WeakSet([Object.prototype, Error.prototype]);
function La(e, t, n) {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    get() {
      let e = n(this);
      return (
        Object.defineProperty(this, t, {
          value: e,
          configurable: !0,
          writable: !0,
        }),
        e
      );
    },
    set(e) {
      Object.defineProperty(this, t, {
        value: e,
        configurable: !0,
        writable: !0,
      });
    },
  });
}
var X = A(
    `ZodError`,
    (e, t) => {
      (Xe.init(e, t), (e.name = `ZodError`));
      let n = Object.getPrototypeOf(e);
      Ia.has(n) ||
        (Ia.add(n),
        La(n, `format`, (e) => (t) => $e(e, t)),
        La(n, `flatten`, (e) => (t) => Qe(e, t)),
        La(n, `addIssue`, (e) => (t) => {
          (e.issues.push(t), (e.message = JSON.stringify(e.issues, s, 2)));
        }),
        La(n, `addIssues`, (e) => (t) => {
          (e.issues.push(...t), (e.message = JSON.stringify(e.issues, s, 2)));
        }),
        Object.defineProperty(n, "isEmpty", {
          configurable: !0,
          enumerable: !1,
          get() {
            return this.issues.length === 0;
          },
        }));
    },
    void 0,
    { Parent: Error },
  ),
  Ra = et(X),
  za = tt(X),
  Ba = nt(X),
  Va = it(X),
  Ha = ut(X),
  Ua = dt(X),
  Wa = ft(X),
  Ga = pt(X),
  Ka = mt(X),
  qa = ht(X),
  Ja = gt(X),
  Ya = _t(X);
function Xa() {
  M.localeError || N(Jr());
}
function Za() {
  M.memoizer || N({ memoizer: Gr() });
}
var Z = A(
    `ZodType`,
    (e, t) => (Xa(), L.init(e, t), (e.def = t), (e.type = t.type), e),
    {
      check(...e) {
        let t = this.def;
        return this.clone(
          _(t, {
            checks: [
              ...(t.checks ?? []),
              ...e.map((e) =>
                typeof e == `function`
                  ? {
                      _zod: {
                        check: e,
                        def: { check: `custom` },
                        onattach: [],
                      },
                    }
                  : e,
              ),
            ],
          }),
          { parent: !0 },
        );
      },
      with(...e) {
        return this.check(...e);
      },
      clone(e, t) {
        return b(this, e, t);
      },
      brand() {
        return this;
      },
      register(e, t) {
        return (e.add(this, t), this);
      },
      refine(e, t) {
        return this.check(as(e, t));
      },
      superRefine(e, t) {
        return this.check(os(e, t));
      },
      overwrite(e) {
        return this.check(H(e));
      },
      optional() {
        return Vo(this);
      },
      exactOptional() {
        return Uo(this);
      },
      nullable() {
        return Go(this);
      },
      nullish() {
        return Vo(Go(this));
      },
      nonoptional(e) {
        return Zo(this, e);
      },
      array() {
        return ko(this);
      },
      or(e) {
        return No([this, e]);
      },
      and(e) {
        return Fo(this, e);
      },
      transform(e) {
        return ts(this, zo(e));
      },
      default(e) {
        return qo(this, e);
      },
      prefault(e) {
        return Yo(this, e);
      },
      catch(e) {
        return $o(this, e);
      },
      pipe(e) {
        return ts(this, e);
      },
      readonly() {
        return rs(this);
      },
      describe(e) {
        let t = this.clone();
        return (V.add(t, { description: e }), t);
      },
      meta(...e) {
        if (e.length === 0) return V.get(this);
        let t = this.clone();
        return (V.add(t, e[0]), t);
      },
      isOptional() {
        return this.safeParse(void 0).success;
      },
      isNullable() {
        return this.safeParse(null).success;
      },
      apply(e, ...t) {
        return t.length === 0 ? e(this) : e(this, ...t);
      },
      get "~standard"() {
        return Ae(this, `~standard`, {
          ...un(this),
          jsonSchema: { input: ra(this, `input`), output: ra(this, `output`) },
        });
      },
      set "~standard"(e) {
        D(this, `~standard`, e);
      },
      parse: function e(t, n) {
        return Ra(this, t, n, { callee: e });
      },
      parseAsync: async function e(t, n) {
        return await za(this, t, n, { callee: e });
      },
      safeParse(e, t) {
        return Ba(this, e, t);
      },
      async safeParseAsync(e, t) {
        return Va(this, e, t);
      },
      get spa() {
        return this?.safeParseAsync;
      },
      set spa(e) {
        D(this, `spa`, e);
      },
      validate(e, t) {
        return st(this, e, t);
      },
      validateAsync(e, t) {
        return lt(this, e, t);
      },
      encode: function e(t, n) {
        return Ha(this, t, n, { callee: e });
      },
      decode: function e(t, n) {
        return Ua(this, t, n, { callee: e });
      },
      encodeAsync: async function e(t, n) {
        return await Wa(this, t, n, { callee: e });
      },
      decodeAsync: async function e(t, n) {
        return await Ga(this, t, n, { callee: e });
      },
      safeEncode(e, t) {
        return Ka(this, e, t);
      },
      safeDecode(e, t) {
        return qa(this, e, t);
      },
      async safeEncodeAsync(e, t) {
        return Ja(this, e, t);
      },
      async safeDecodeAsync(e, t) {
        return Ya(this, e, t);
      },
      toJSONSchema(e) {
        return na(this, {})(e);
      },
      get description() {
        return V.get(this)?.description;
      },
      get _def() {
        return this._zod.def;
      },
    },
  ),
  Qa = A(
    `_ZodString`,
    (e, t) => {
      (dn.init(e, t),
        Z.init(e, t),
        (e._zod.processJSONSchema = (t, n, r) => ga(e, t, n, r)));
    },
    je(
      {
        format: (e) => Y(e).format ?? null,
        minLength: (e) => Y(e).minimum ?? null,
        maxLength: (e) => Y(e).maximum ?? null,
      },
      {
        regex(...e) {
          return this.check(ji(...e));
        },
        includes(...e) {
          return this.check(Pi(...e));
        },
        startsWith(...e) {
          return this.check(Fi(...e));
        },
        endsWith(...e) {
          return this.check(Ii(...e));
        },
        min(...e) {
          return this.check(ki(...e));
        },
        max(...e) {
          return this.check(Oi(...e));
        },
        length(...e) {
          return this.check(Ai(...e));
        },
        nonempty(...e) {
          return this.check(ki(1, ...e));
        },
        lowercase(e) {
          return this.check(Mi(e));
        },
        uppercase(e) {
          return this.check(Ni(e));
        },
        trim() {
          return this.check(Ri());
        },
        normalize(...e) {
          return this.check(Li(...e));
        },
        toLowerCase() {
          return this.check(zi());
        },
        toUpperCase() {
          return this.check(Bi());
        },
        slugify() {
          return this.check(Vi());
        },
      },
    ),
  ),
  $a = A(
    `ZodString`,
    (e, t) => {
      (dn.init(e, t), Qa.init(e, t));
    },
    {
      email(e) {
        return this.check(ei(io, e));
      },
      url(e) {
        return this.check(oi(so, e));
      },
      jwt(e) {
        return this.check(xi(Co, e));
      },
      emoji(e) {
        return this.check(si(co, e));
      },
      guid(e) {
        return this.check(ti(ao, e));
      },
      uuid(e) {
        return this.check(ni(oo, e));
      },
      uuidv4(e) {
        return this.check(ri(oo, e));
      },
      uuidv6(e) {
        return this.check(ii(oo, e));
      },
      uuidv7(e) {
        return this.check(ai(oo, e));
      },
      nanoid(e) {
        return this.check(ci(lo, e));
      },
      cuid(e) {
        return this.check(li(uo, e));
      },
      cuid2(e) {
        return this.check(ui(fo, e));
      },
      ulid(e) {
        return this.check(di(po, e));
      },
      base64(e) {
        return this.check(vi(bo, e));
      },
      base64url(e) {
        return this.check(yi(xo, e));
      },
      xid(e) {
        return this.check(fi(mo, e));
      },
      ksuid(e) {
        return this.check(pi(ho, e));
      },
      ipv4(e) {
        return this.check(mi(go, e));
      },
      ipv6(e) {
        return this.check(hi(_o, e));
      },
      cidrv4(e) {
        return this.check(gi(vo, e));
      },
      cidrv6(e) {
        return this.check(_i(yo, e));
      },
      e164(e) {
        return this.check(bi(So, e));
      },
      datetime(e) {
        return this.check(Si(eo, e));
      },
      date(e) {
        return this.check(Ci(to, e));
      },
      time(e) {
        return this.check(wi(no, e));
      },
      duration(e) {
        return this.check(Ti(ro, e));
      },
    },
  );
function Q(e) {
  return $r($a, e);
}
var $ = A(`ZodStringFormat`, (e, t) => {
    (R.init(e, t), Qa.init(e, t));
  }),
  eo = A(`ZodISODateTime`, (e, t) => {
    (An.init(e, t), $.init(e, t));
  }),
  to = A(`ZodISODate`, (e, t) => {
    (jn.init(e, t), $.init(e, t));
  }),
  no = A(`ZodISOTime`, (e, t) => {
    (Mn.init(e, t), $.init(e, t));
  }),
  ro = A(`ZodISODuration`, (e, t) => {
    (Nn.init(e, t), $.init(e, t));
  }),
  io = A(`ZodEmail`, (e, t) => {
    (mn.init(e, t), $.init(e, t));
  }),
  ao = A(`ZodGUID`, (e, t) => {
    (fn.init(e, t), $.init(e, t));
  }),
  oo = A(`ZodUUID`, (e, t) => {
    (pn.init(e, t), $.init(e, t));
  }),
  so = A(`ZodURL`, (e, t) => {
    (Sn.init(e, t), $.init(e, t));
  }),
  co = A(`ZodEmoji`, (e, t) => {
    (Cn.init(e, t), $.init(e, t));
  }),
  lo = A(`ZodNanoID`, (e, t) => {
    (wn.init(e, t), $.init(e, t));
  }),
  uo = A(`ZodCUID`, (e, t) => {
    (Tn.init(e, t), $.init(e, t));
  }),
  fo = A(`ZodCUID2`, (e, t) => {
    (En.init(e, t), $.init(e, t));
  }),
  po = A(`ZodULID`, (e, t) => {
    (Dn.init(e, t), $.init(e, t));
  }),
  mo = A(`ZodXID`, (e, t) => {
    (On.init(e, t), $.init(e, t));
  }),
  ho = A(`ZodKSUID`, (e, t) => {
    (kn.init(e, t), $.init(e, t));
  }),
  go = A(`ZodIPv4`, (e, t) => {
    (Pn.init(e, t), $.init(e, t));
  }),
  _o = A(`ZodIPv6`, (e, t) => {
    (Ln.init(e, t), $.init(e, t));
  }),
  vo = A(`ZodCIDRv4`, (e, t) => {
    (Rn.init(e, t), $.init(e, t));
  }),
  yo = A(`ZodCIDRv6`, (e, t) => {
    (Bn.init(e, t), $.init(e, t));
  }),
  bo = A(`ZodBase64`, (e, t) => {
    (Un.init(e, t), $.init(e, t));
  }),
  xo = A(`ZodBase64URL`, (e, t) => {
    (Kn.init(e, t), $.init(e, t));
  }),
  So = A(`ZodE164`, (e, t) => {
    (qn.init(e, t), $.init(e, t));
  }),
  Co = A(`ZodJWT`, (e, t) => {
    (Yn.init(e, t), $.init(e, t));
  }),
  wo = A(`ZodUnknown`, (e, t) => {
    (Xn.init(e, t),
      Z.init(e, t),
      (e._zod.processJSONSchema = (e, t, n) => void 0));
  });
function To() {
  return Ei(wo);
}
var Eo = A(`ZodNever`, (e, t) => {
  (Zn.init(e, t),
    Z.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => _a(e, t, n, r)));
});
function Do(e) {
  return Di(Eo, e);
}
var Oo = A(
  `ZodArray`,
  (e, t) => {
    (Za(),
      tr.init(e, t),
      Z.init(e, t),
      (e._zod.processJSONSchema = (t, n, r) => xa(e, t, n, r)),
      (e.element = t.element));
  },
  {
    min(e, t) {
      return this.check(ki(e, t));
    },
    nonempty(e) {
      return this.check(ki(1, e));
    },
    max(e, t) {
      return this.check(Oi(e, t));
    },
    length(e, t) {
      return this.check(Ai(e, t));
    },
    unwrap() {
      return this.element;
    },
  },
);
function ko(e, t) {
  return Hi(Oo, e, t);
}
var Ao = A(
  `ZodObject`,
  (e, t) => {
    (Za(),
      sr.init(e, t),
      Z.init(e, t),
      (e._zod.processJSONSchema = (t, n, r) => Ca(e, t, n, r)),
      Ie(e, `shape`, (e) => e._zod.def.shape, !1));
  },
  {
    keyof() {
      return Lo(Object.keys(this._zod.def.shape));
    },
    catchall(e) {
      return this.clone(_(this._zod.def, { catchall: e }));
    },
    passthrough() {
      return this.clone(_(this._zod.def, { catchall: To() }));
    },
    loose() {
      return this.clone(_(this._zod.def, { catchall: To() }));
    },
    strict() {
      return this.clone(_(this._zod.def, { catchall: Do() }));
    },
    strip() {
      return this.clone(_(this._zod.def, { catchall: void 0 }));
    },
    extend(e) {
      return he(this, e);
    },
    safeExtend(e) {
      return _e(this, e);
    },
    merge(e) {
      return ve(this, e);
    },
    pick(e) {
      return pe(this, e);
    },
    omit(e) {
      return me(this, e);
    },
    partial(...e) {
      return ye(Bo, this, e[0]);
    },
    exactPartial(...e) {
      return ye(Ho, this, e[0], `exactPartial`);
    },
    required(...e) {
      return be(Xo, this, e[0]);
    },
  },
);
function jo(e, t) {
  return new Ao({ type: `object`, shape: e ?? {}, ...x(t) });
}
var Mo = A(`ZodUnion`, (e, t) => {
  (lr.init(e, t),
    Z.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => wa(e, t, n, r)),
    (e.options = t.options));
});
function No(e, t) {
  return new Mo({ type: `union`, options: e, ...x(t) });
}
var Po = A(`ZodIntersection`, (e, t) => {
  (ur.init(e, t),
    Z.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Ta(e, t, n, r)));
});
function Fo(e, t) {
  return new Po({ type: `intersection`, left: e, right: t });
}
var Io = A(`ZodEnum`, (e, t) => {
  (pr.init(e, t),
    Z.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => va(e, t, n, r)),
    (e.enum = t.entries),
    (e.options = [...e._zod.values]));
  let n = new Set(Object.keys(t.entries));
  ((e.extract = (e, r) => {
    let i = {};
    for (let r of e)
      if (n.has(r)) i[r] = t.entries[r];
      else throw Error(`Key ${r} not found in enum`);
    return new Io({ ...t, checks: [], ...x(r), entries: i });
  }),
    (e.exclude = (e, r) => {
      let i = { ...t.entries };
      for (let t of e)
        if (n.has(t)) delete i[t];
        else throw Error(`Key ${t} not found in enum`);
      return new Io({ ...t, checks: [], ...x(r), entries: i });
    }));
});
function Lo(e, t) {
  return new Io({
    type: `enum`,
    entries: Array.isArray(e) ? Object.fromEntries(e.map((e) => [e, e])) : e,
    ...x(t),
  });
}
var Ro = A(`ZodTransform`, (e, t) => {
  (Za(),
    mr.init(e, t),
    Z.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => ba(e, t, n, r)),
    (e._zod.parse = (n, r) => {
      if (r.direction === `backward`) throw new Ue(e.constructor.name);
      n.addIssue = (r) => {
        if (typeof r == `string`) n.issues.push(E(r, n.value, t));
        else {
          let t = r;
          (t.fatal && (t.continue = !1),
            (t.code ??= `custom`),
            `input` in t || (t.input = n.value),
            (t.inst ??= e),
            n.issues.push(E(t)));
        }
      };
      let i = t.transform(n.value, n);
      return i instanceof Promise
        ? i.then((e) => ((n.value = e), n))
        : ((n.value = i), n);
    }));
});
function zo(e) {
  return new Ro({ type: `transform`, transform: e });
}
var Bo = A(`ZodOptional`, (e, t) => {
  (gr.init(e, t),
    Z.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Fa(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType));
});
function Vo(e) {
  return new Bo({ type: `optional`, innerType: e });
}
var Ho = A(`ZodExactOptional`, (e, t) => {
  (_r.init(e, t),
    Z.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Fa(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType));
});
function Uo(e) {
  return new Ho({ type: `optional`, innerType: e });
}
var Wo = A(`ZodNullable`, (e, t) => {
  (vr.init(e, t),
    Z.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Ea(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType));
});
function Go(e) {
  return new Wo({ type: `nullable`, innerType: e });
}
var Ko = A(`ZodDefault`, (e, t) => {
  (yr.init(e, t),
    Z.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Aa(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType),
    (e.removeDefault = e.unwrap));
});
function qo(e, t) {
  return new Ko({
    type: `default`,
    innerType: e,
    get defaultValue() {
      return typeof t == `function` ? t() : se(t);
    },
  });
}
var Jo = A(`ZodPrefault`, (e, t) => {
  (xr.init(e, t),
    Z.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => ja(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType));
});
function Yo(e, t) {
  return new Jo({
    type: `prefault`,
    innerType: e,
    get defaultValue() {
      return typeof t == `function` ? t() : se(t);
    },
  });
}
var Xo = A(`ZodNonOptional`, (e, t) => {
  (Sr.init(e, t),
    Z.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Da(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType));
});
function Zo(e, t) {
  return new Xo({ type: `nonoptional`, innerType: e, ...x(t) });
}
var Qo = A(`ZodCatch`, (e, t) => {
  (Tr.init(e, t),
    Z.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Ma(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType),
    (e.removeCatch = e.unwrap));
});
function $o(e, t) {
  return new Qo({
    type: `catch`,
    innerType: e,
    catchValue: typeof t == `function` ? t : Re(t),
  });
}
var es = A(`ZodPipe`, (e, t) => {
  (Er.init(e, t),
    Z.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Na(e, t, n, r)),
    (e.in = t.in),
    (e.out = t.out));
});
function ts(e, t) {
  return new es({ type: `pipe`, in: e, out: t });
}
var ns = A(`ZodReadonly`, (e, t) => {
  (Or.init(e, t),
    Z.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Pa(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType));
});
function rs(e) {
  return new ns({ type: `readonly`, innerType: e });
}
var is = A(`ZodCustom`, (e, t) => {
  (Ar.init(e, t),
    Z.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => ya(e, t, n, r)));
});
function as(e, t = {}) {
  return Ui(is, e, t);
}
function os(e, t) {
  return Wi(e, t);
}
var ss = (e) => String(e).replace(/\d/g, (e) => `۰۱۲۳۴۵۶۷۸۹`[Number(e)] ?? e),
  cs = Q()
    .transform((e) =>
      e
        .replace(/[۰-۹]/g, (e) => String(`۰۱۲۳۴۵۶۷۸۹`.indexOf(e)))
        .replace(/[٠-٩]/g, (e) => String(`٠١٢٣٤٥٦٧٨٩`.indexOf(e))),
    )
    .pipe(Q().regex(/^09\d{9}$/, `شماره همراه معتبر وارد کنید.`)),
  ls = jo({
    name: Q().trim().min(3, `نام و نام خانوادگی را وارد کنید.`).max(100),
    phone: cs,
    visitType: Lo([`child`, `adult`]),
    note: Q().max(500, `توضیحات باید حداکثر ۵۰۰ نویسه باشد.`),
  }),
  us = (e) =>
    new Intl.DateTimeFormat(`fa-IR`, {
      dateStyle: `long`,
      timeZone: `Asia/Tehran`,
    }).format(new Date(e)),
  ds = (e) =>
    new Intl.DateTimeFormat(`fa-IR`, {
      hour: `2-digit`,
      minute: `2-digit`,
      timeZone: `Asia/Tehran`,
    }).format(new Date(e)),
  fs = (e) =>
    new Intl.DateTimeFormat(`en-CA`, {
      timeZone: `Asia/Tehran`,
      year: `numeric`,
      month: `2-digit`,
      day: `2-digit`,
    }).format(new Date(e)),
  ps = {
    pediatric: {
      title: `کاردرمانی کودکان`,
      intro: `کاردرمانی کودکان بر مشارکت کودک در بازی، یادگیری و فعالیت‌های روزمره تمرکز دارد. برنامه توان‌بخشی بر اساس ارزیابی و نیازهای هر کودک طراحی می‌شود.`,
      benefits: [
        `تأخیر در رشد مهارت‌های حرکتی`,
        `دشواری‌های پردازش حسی و هماهنگی`,
        `چالش‌های عملکردی همراه با اوتیسم و بیش‌فعالی`,
        `مهارت‌های بازی و مراقبت از خود`,
      ],
      goals: [
        `تقویت مهارت‌های حرکتی ظریف و درشت`,
        `مشارکت بیشتر در بازی و یادگیری`,
        `تسهیل فعالیت‌های روزمره کودک`,
      ],
    },
    physical: {
      title: `کاردرمانی جسمی`,
      intro: `کاردرمانی جسمی به بهبود عملکرد فرد در فعالیت‌های ضروری و معنادار روزمره کمک می‌کند. اهداف با توجه به شرایط و اولویت‌های فرد تعیین می‌شوند.`,
      benefits: [
        `ضعف عضلانی و محدودیت حرکتی`,
        `دشواری در حرکت و جابه‌جایی`,
        `نیاز به توان‌بخشی اندام فوقانی`,
      ],
      goals: [
        `بهبود دامنه حرکتی و عملکرد`,
        `افزایش استقلال در فعالیت‌های روزمره`,
        `آموزش راهکارهای تطبیقی`,
      ],
    },
    neurological: {
      title: `توان‌بخشی نورولوژیک`,
      intro: `توان‌بخشی نورولوژیک با رویکرد فردمحور به چالش‌های عملکردی ناشی از آسیب‌ها و بیماری‌های عصبی می‌پردازد.`,
      benefits: [
        `چالش‌های عملکردی پس از سکته مغزی`,
        `آسیب مغزی و نخاعی`,
        `اختلالات عصبی با تأثیر بر عملکرد روزمره`,
      ],
      goals: [
        `تمرین مهارت‌های حرکتی و شناختی`,
        `تسهیل فعالیت‌های روزمره`,
        `حمایت از مشارکت و استقلال`,
      ],
    },
    hand: {
      title: `کاردرمانی دست`,
      intro: `در کاردرمانی دست، عملکرد دست و انگشتان در فعالیت‌های روزمره ارزیابی می‌شود و تمرین‌ها متناسب با وضعیت فرد و توصیه‌های پزشکی تنظیم می‌شوند.`,
      benefits: [
        `آسیب‌های تاندون و عصب`,
        `محدودیت عملکرد پس از شکستگی`,
        `کاهش قدرت گرفتن و مهارت‌های ظریف`,
      ],
      goals: [
        `بهبود حرکت و عملکرد دست`,
        `تقویت مهارت‌های ظریف`,
        `بازگشت تدریجی به فعالیت‌های معنادار`,
      ],
    },
    cognitive: {
      title: `توان‌بخشی شناختی`,
      intro: `توان‌بخشی شناختی بر استفاده از مهارت‌های توجه، حافظه و برنامه‌ریزی در زندگی روزمره تمرکز دارد.`,
      benefits: [
        `دشواری در توجه و تمرکز`,
        `چالش‌های حافظه و برنامه‌ریزی`,
        `مشکلات حل مسئله در فعالیت‌های روزانه`,
      ],
      goals: [
        `توسعه راهکارهای جبرانی`,
        `تمرین مهارت‌های شناختی کاربردی`,
        `افزایش استقلال عملکردی`,
      ],
    },
    "mental-health": {
      title: `کاردرمانی روان`,
      intro: `کاردرمانی در سلامت روان به فرد کمک می‌کند فعالیت‌های معنادار، روال روزانه و مشارکت اجتماعی را متناسب با نیازهای خود توسعه دهد.`,
      benefits: [
        `دشواری در ایجاد روال روزانه`,
        `کاهش مشارکت اجتماعی`,
        `چالش در انجام فعالیت‌های زندگی`,
      ],
      goals: [
        `توسعه مهارت‌های زندگی`,
        `مشارکت در فعالیت‌های معنادار`,
        `تعادل در فعالیت و استراحت`,
      ],
    },
    elderly: {
      title: `توان‌بخشی سالمندان`,
      intro: `توان‌بخشی سالمندان با احترام به اولویت‌های فرد، بر استقلال، ایمنی و مشارکت در زندگی روزمره تمرکز می‌کند.`,
      benefits: [
        `دشواری در جابه‌جایی و مراقبت از خود`,
        `نیاز به تجهیزات کمکی`,
        `نیاز به سازگارسازی محیط زندگی`,
      ],
      goals: [
        `حفظ استقلال و مشارکت`,
        `آموزش راهکارهای کاهش خطر سقوط`,
        `سازگارسازی فعالیت‌ها و محیط`,
      ],
    },
  },
  ms = {
    pending: `در انتظار تأیید`,
    confirmed: `تأییدشده`,
    cancelled: `لغوشده`,
    completed: `انجام‌شده`,
    rescheduled: `تغییر زمان`,
  };
function hs(e, t, n) {
  return {
    meta: [
      { title: `${e} | کلینیک رشد` },
      { name: `description`, content: t },
      { property: `og:title`, content: `${e} | کلینیک رشد` },
      { property: `og:description`, content: t },
      { property: `og:type`, content: `website` },
      { name: `twitter:card`, content: `summary_large_image` },
      ...(n
        ? [
            { property: `og:image`, content: n },
            { name: `twitter:image`, content: n },
          ]
        : []),
    ],
  };
}
export {
  us as a,
  ps as c,
  Q as d,
  i as f,
  ls as i,
  ms as l,
  ss as n,
  ds as o,
  hs as r,
  cs as s,
  fs as t,
  jo as u,
};
