import { r as e, t } from "./jsx-runtime-BkSabwWG.js";
import {
  A as n,
  E as r,
  N as i,
  O as a,
  g as o,
  h as s,
  j as c,
  k as l,
  m as u,
  p as d,
  v as f,
  y as ee,
} from "./matchContext-N8S3KqoB.js";
import { n as te } from "./button-sjC54sVt.js";
import { d as p } from "./clinic-shell-BZOVimL7.js";
import { f as ne } from "./clinic-CaXQWiC6.js";
var re = `__TSS_CONTEXT`,
  ie = Symbol.for(`TSS_SERVER_FUNCTION`),
  ae = Symbol.for(`TSS_SERVER_FUNCTION_FACTORY`),
  oe = `application/x-tss-framed`;
`${oe}`;
var m = () => window.__TSS_START_OPTIONS__,
  h = Symbol.asyncIterator,
  se = Symbol.hasInstance,
  g = Symbol.isConcatSpreadable,
  _ = Symbol.iterator,
  ce = Symbol.match,
  le = Symbol.matchAll,
  ue = Symbol.replace,
  de = Symbol.search,
  fe = Symbol.species,
  pe = Symbol.split,
  me = Symbol.toPrimitive,
  v = Symbol.toStringTag,
  he = Symbol.unscopables,
  ge = {
    [h]: 0,
    [se]: 1,
    [g]: 2,
    [_]: 3,
    [ce]: 4,
    [le]: 5,
    [ue]: 6,
    [de]: 7,
    [fe]: 8,
    [pe]: 9,
    [me]: 10,
    [v]: 11,
    [he]: 12,
  },
  _e = {
    0: h,
    1: se,
    2: g,
    3: _,
    4: ce,
    5: le,
    6: ue,
    7: de,
    8: fe,
    9: pe,
    10: me,
    11: v,
    12: he,
  },
  ve = { 2: !0, 3: !1, 1: void 0, 0: null, 4: -0, 5: 1 / 0, 6: -1 / 0, 7: NaN },
  ye = {
    0: `Error`,
    1: `EvalError`,
    2: `RangeError`,
    3: `ReferenceError`,
    4: `SyntaxError`,
    5: `TypeError`,
    6: `URIError`,
  },
  be = {
    0: Error,
    1: EvalError,
    2: RangeError,
    3: ReferenceError,
    4: SyntaxError,
    5: TypeError,
    6: URIError,
  };
function y(e, t, n, r, i, a, o, s, c, l, u, d) {
  return {
    t: e,
    i: t,
    s: n,
    c: r,
    m: i,
    p: a,
    e: o,
    a: s,
    f: c,
    b: l,
    o: u,
    l: d,
  };
}
function b(e) {
  return y(
    2,
    void 0,
    e,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
  );
}
var xe = b(2),
  Se = b(3),
  Ce = b(1),
  we = b(0),
  Te = b(4),
  Ee = b(5),
  De = b(6),
  Oe = b(7),
  ke = 64,
  Ae = /[\x00-\x07\x0b\x0e-\x1f<\u2028\u2029\ud800-\udfff]/;
function je(e) {
  switch (e) {
    case `"`:
      return `\\"`;
    case `\\`:
      return `\\\\`;
    case `
`:
      return `\\n`;
    case `\r`:
      return `\\r`;
    case `\b`:
      return `\\b`;
    case `	`:
      return `\\t`;
    case `\f`:
      return `\\f`;
    case `<`:
      return `\\x3C`;
    case `\u2028`:
      return `\\u2028`;
    case `\u2029`:
      return `\\u2029`;
    default:
      return;
  }
}
function x(e) {
  if (e.length >= ke && !Ae.test(e)) return JSON.stringify(e).slice(1, -1);
  let t = ``,
    n = 0,
    r;
  for (let i = 0, a = e.length; i < a; i++)
    ((r = je(e[i])), r && ((t += e.slice(n, i) + r), (n = i + 1)));
  return (n === 0 ? (t = e) : (t += e.slice(n)), t);
}
function Me(e) {
  switch (e) {
    case `\\\\`:
      return `\\`;
    case `\\"`:
      return `"`;
    case `\\n`:
      return `
`;
    case `\\r`:
      return `\r`;
    case `\\b`:
      return `\b`;
    case `\\t`:
      return `	`;
    case `\\f`:
      return `\f`;
    case `\\x3C`:
      return `<`;
    case `\\u2028`:
      return `\u2028`;
    case `\\u2029`:
      return `\u2029`;
    default:
      return e;
  }
}
function S(e) {
  return typeof e == `string` && !e.includes(`\\`)
    ? e
    : e.replace(/(\\\\|\\"|\\n|\\r|\\b|\\t|\\f|\\u2028|\\u2029|\\x3C)/g, Me);
}
var { toString: Ne } = Object.prototype,
  Pe = { parsing: 1, serialization: 2, deserialization: 3 };
function Fe(e) {
  return `Seroval Error (step: ${Pe[e]})`;
}
var Ie = (e, t) => Fe(e),
  Le = class extends Error {
    constructor(e, t) {
      (super(Ie(e, t)), (this.cause = t));
    }
  },
  Re = class extends Le {
    constructor(e) {
      super(`parsing`, e);
    }
  },
  ze = class extends Le {
    constructor(e) {
      super(`deserialization`, e);
    }
  };
function C(e) {
  return `Seroval Error (specific: ${e})`;
}
var w = class extends Error {
    constructor(e) {
      (super(C(1)), (this.value = e));
    }
  },
  Be = class extends Error {
    constructor(e) {
      super(C(2));
    }
  },
  Ve = class extends Error {
    constructor(e) {
      super(C(3));
    }
  },
  T = class extends Error {
    constructor(e) {
      super(C(4));
    }
  },
  He = class extends Error {
    constructor(e) {
      (super(C(5)), (this.value = e));
    }
  },
  Ue = class extends Error {
    constructor(e) {
      super(C(6));
    }
  },
  We = class extends Error {
    constructor(e) {
      super(C(7));
    }
  },
  E = class extends Error {
    constructor(e) {
      super(C(8));
    }
  },
  Ge = class extends Error {
    constructor(e) {
      super(C(9));
    }
  },
  D = `__SEROVAL_REFS__`,
  Ke = new Map(),
  O = new Map();
function qe(e) {
  return Ke.has(e);
}
function Je(e) {
  return O.has(e);
}
function Ye(e) {
  if (qe(e)) return Ke.get(e);
  throw new He(e);
}
function Xe(e) {
  if (Je(e)) return O.get(e);
  throw new Ue(e);
}
typeof globalThis < `u`
  ? Object.defineProperty(globalThis, D, {
      value: O,
      configurable: !0,
      writable: !1,
      enumerable: !1,
    })
  : typeof window < `u`
    ? Object.defineProperty(window, D, {
        value: O,
        configurable: !0,
        writable: !1,
        enumerable: !1,
      })
    : typeof self < `u`
      ? Object.defineProperty(self, D, {
          value: O,
          configurable: !0,
          writable: !1,
          enumerable: !1,
        })
      : typeof global < `u` &&
        Object.defineProperty(global, D, {
          value: O,
          configurable: !0,
          writable: !1,
          enumerable: !1,
        });
function k(e) {
  return e instanceof EvalError
    ? 1
    : e instanceof RangeError
      ? 2
      : e instanceof ReferenceError
        ? 3
        : e instanceof SyntaxError
          ? 4
          : e instanceof TypeError
            ? 5
            : e instanceof URIError
              ? 6
              : 0;
}
function Ze(e) {
  let t = ye[k(e)];
  return e.name === t
    ? e.constructor.name === t
      ? {}
      : { name: e.constructor.name }
    : { name: e.name };
}
function Qe(e, t) {
  let n = Ze(e),
    r = Object.getOwnPropertyNames(e);
  for (let i = 0, a = r.length, o; i < a; i++)
    ((o = r[i]),
      o !== `name` &&
        o !== `message` &&
        (o === `stack`
          ? t & 4 && ((n ||= {}), (n[o] = e[o]))
          : ((n ||= {}), (n[o] = e[o]))));
  return n;
}
function $e(e) {
  return Object.isFrozen(e)
    ? 3
    : Object.isSealed(e)
      ? 2
      : +!Object.isExtensible(e);
}
function et(e) {
  switch (e) {
    case `Int8Array`:
      return Int8Array;
    case `Int16Array`:
      return Int16Array;
    case `Int32Array`:
      return Int32Array;
    case `Uint8Array`:
      return Uint8Array;
    case `Uint16Array`:
      return Uint16Array;
    case `Uint32Array`:
      return Uint32Array;
    case `Uint8ClampedArray`:
      return Uint8ClampedArray;
    case `Float32Array`:
      return Float32Array;
    case `Float64Array`:
      return Float64Array;
    case `BigInt64Array`:
      return BigInt64Array;
    case `BigUint64Array`:
      return BigUint64Array;
    default:
      throw new We(e);
  }
}
var tt;
function A(e) {
  return (
    (tt ||= Object.getOwnPropertyDescriptor(
      Object.getPrototypeOf(Int8Array.prototype),
      Symbol.toStringTag,
    ).get),
    tt.call(e)
  );
}
function nt(e) {
  switch (e) {
    case 1 / 0:
      return Ee;
    case -1 / 0:
      return De;
  }
  return e === e
    ? Object.is(e, -0)
      ? Te
      : y(
          0,
          void 0,
          e,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
        )
    : Oe;
}
function rt(e) {
  return y(
    1,
    void 0,
    x(e),
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
  );
}
function it(e) {
  return y(
    3,
    void 0,
    `` + e,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
  );
}
function at(e) {
  return y(
    4,
    e,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
  );
}
function ot(e, t) {
  let n = t.valueOf();
  return y(
    5,
    e,
    n === n ? t.toISOString() : ``,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
  );
}
function j(e, t, n) {
  return y(
    36,
    e,
    n.toString(),
    t,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
  );
}
function st(e, t) {
  return y(
    6,
    e,
    void 0,
    x(t.source),
    t.flags,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
  );
}
function ct(e, t) {
  return y(
    17,
    e,
    ge[t],
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
  );
}
function lt(e, t) {
  return y(
    18,
    e,
    x(Ye(t)),
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
  );
}
function ut(e, t, n) {
  return y(
    25,
    e,
    n,
    x(t),
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
  );
}
function dt(e, t, n) {
  return y(
    9,
    e,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    n,
    void 0,
    void 0,
    $e(t),
    void 0,
  );
}
function ft(e, t) {
  return y(
    21,
    e,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    t,
    void 0,
    void 0,
    void 0,
  );
}
var pt = 1e6;
function mt(e, t, n) {
  if (t.length > pt) throw new w(t);
  return y(
    15,
    e,
    void 0,
    A(t),
    void 0,
    void 0,
    void 0,
    void 0,
    n,
    t.byteOffset,
    void 0,
    t.length,
  );
}
function ht(e, t, n) {
  if (t.length > pt) throw new w(t);
  return y(
    16,
    e,
    void 0,
    A(t),
    void 0,
    void 0,
    void 0,
    void 0,
    n,
    t.byteOffset,
    void 0,
    t.length,
  );
}
function gt(e, t, n) {
  if (t.byteLength > pt) throw new w(t);
  return y(
    20,
    e,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    n,
    t.byteOffset,
    void 0,
    t.byteLength,
  );
}
function _t(e, t, n) {
  return y(
    13,
    e,
    k(t),
    void 0,
    x(t.message),
    n,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
  );
}
function vt(e, t, n) {
  return y(
    14,
    e,
    k(t),
    void 0,
    x(t.message),
    n,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
  );
}
function yt(e, t) {
  return y(
    7,
    e,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    t,
    void 0,
    void 0,
    void 0,
    void 0,
  );
}
function bt(e, t) {
  return y(
    28,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    [e, t],
    void 0,
    void 0,
    void 0,
    void 0,
  );
}
function xt(e, t) {
  return y(
    30,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    [e, t],
    void 0,
    void 0,
    void 0,
    void 0,
  );
}
function St(e, t, n) {
  return y(
    31,
    e,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    n,
    t,
    void 0,
    void 0,
    void 0,
  );
}
function Ct(e, t) {
  return y(
    32,
    e,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    t,
    void 0,
    void 0,
    void 0,
  );
}
function wt(e, t) {
  return y(
    33,
    e,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    t,
    void 0,
    void 0,
    void 0,
  );
}
function Tt(e, t) {
  return y(
    34,
    e,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    t,
    void 0,
    void 0,
    void 0,
  );
}
function Et(e, t, n, r) {
  return y(
    35,
    e,
    n,
    void 0,
    void 0,
    void 0,
    void 0,
    t,
    void 0,
    void 0,
    void 0,
    r,
  );
}
var Dt = class {
    constructor(e, t) {
      ((this.value = e), (this.replacement = t));
    }
  },
  Ot = () => {
    let e = { p: 0, s: 0, f: 0 };
    return (
      (e.p = new Promise((t, n) => {
        ((e.s = t), (e.f = n));
      })),
      e
    );
  },
  kt = (e) => (t) => () => {
    let n = 0,
      r = {
        [e]() {
          return r;
        },
        next() {
          if (n > t.d) return { done: !0, value: void 0 };
          let e = n++,
            r = t.v[e];
          if (e === t.t) throw r;
          return { done: e === t.d, value: r };
        },
      };
    return r;
  },
  At = (e, t) => (n) => () => {
    let r = 0,
      i = -1,
      a = !1,
      o = [],
      s = [],
      c = {
        finalize(e = 0, t = s.length) {
          for (; e < t; e++) s[e].s({ done: !0, value: void 0 });
        },
      };
    n.on({
      next(e) {
        let t = s.shift();
        (t && t.s({ done: !1, value: e }), o.push(e));
      },
      throw(e) {
        let t = s.shift();
        (t && t.f(e), c.finalize(), (i = o.length), (a = !0), o.push(e));
      },
      return(e) {
        let t = s.shift();
        (t && t.s({ done: !0, value: e }),
          c.finalize(),
          (i = o.length),
          o.push(e));
      },
    });
    let l = {
      [e]() {
        return l;
      },
      next() {
        if (i === -1) {
          let e = r++;
          if (e >= o.length) {
            let e = t();
            return (s.push(e), e.p);
          }
          return { done: !1, value: o[e] };
        }
        if (r > i) return { done: !0, value: void 0 };
        let e = r++,
          n = o[e];
        if (e !== i) return { done: !1, value: n };
        if (a) throw n;
        return { done: !0, value: n };
      },
    };
    return l;
  },
  jt = (e) => {
    let t = atob(e),
      n = t.length,
      r = new Uint8Array(n);
    for (let e = 0; e < n; e++) r[e] = t.charCodeAt(e);
    return r.buffer;
  },
  Mt = class {
    constructor(e, t, n) {
      ((this.v = e), (this.t = t), (this.d = n));
    }
  };
function Nt(e) {
  return e instanceof Mt;
}
function Pt(e, t, n) {
  return new Mt(e, t, n);
}
function Ft(e) {
  let t = [],
    n = -1,
    r = -1,
    i = e[_]();
  for (;;)
    try {
      let e = i.next();
      if ((t.push(e.value), e.done)) {
        r = t.length - 1;
        break;
      }
    } catch (e) {
      ((n = t.length), (r = n), t.push(e));
      break;
    }
  return Pt(t, n, r);
}
var It = kt(_);
function Lt(e) {
  return It(e);
}
var Rt = {},
  zt = {},
  Bt = { 0: {}, 1: {}, 2: {}, 3: {}, 4: {}, 5: {} },
  Vt = class {
    constructor() {
      ((this.buffer = []),
        (this.listeners = []),
        (this.alive = !0),
        (this.success = !1),
        (this.count = 0));
    }
    flush(e, t) {
      for (let r = 0; r < this.count; r++) {
        var n;
        (n = this.listeners[r]) == null || n[t](e);
      }
    }
    replay(e) {
      for (let t = 0, n = this.buffer.length; t < n; t++) {
        let r = this.buffer[t];
        !this.alive && t === n - 1
          ? e[this.success ? `return` : `throw`](r)
          : e.next(r);
      }
    }
    on(e) {
      let t = this.alive,
        n = 0;
      if (t) {
        for (; n < this.count && this.listeners[n]; n++);
        (n === this.count && this.count++, (this.listeners[n] = e));
      }
      return (
        this.replay(e),
        () => {
          if (this.alive && t) {
            for (
              t = !1, this.listeners[n] = void 0;
              this.count > 0 && !this.listeners[this.count - 1];
            )
              this.count--;
            this.listeners.length = this.count;
          }
        }
      );
    }
    next(e) {
      this.alive && (this.buffer.push(e), this.flush(e, `next`));
    }
    throw(e) {
      this.alive &&
        (this.buffer.push(e),
        this.flush(e, `throw`),
        (this.alive = !1),
        (this.success = !1),
        (this.listeners.length = 0));
    }
    return(e) {
      this.alive &&
        (this.buffer.push(e),
        this.flush(e, `return`),
        (this.alive = !1),
        (this.success = !0),
        (this.listeners.length = 0));
    }
  };
function Ht(e) {
  return e instanceof Vt;
}
function M() {
  return new Vt();
}
function Ut(e, t) {
  let n = M(),
    r = e[h](),
    i = !1,
    a = !1;
  t?.push(() => {
    a ||
      i ||
      ((i = !0),
      Promise.resolve()
        .then(() => r.return?.call(r))
        .catch(() => {}));
  });
  async function o() {
    try {
      for (; !i;) {
        let e = await r.next();
        if (i) return;
        if (e.done) {
          ((a = !0), n.return(e.value));
          break;
        }
        n.next(e.value);
      }
    } catch (e) {
      ((a = !0), i || n.throw(e));
    }
  }
  return (o().catch(() => {}), n);
}
var Wt = At(h, Ot);
function Gt(e) {
  return Wt(e);
}
async function Kt(e) {
  try {
    return [1, await e];
  } catch (e) {
    return [0, e];
  }
}
function qt(e, t) {
  return {
    plugins: t.plugins,
    mode: e,
    marked: new Set(),
    features: 127 ^ (t.disabledFeatures || 0),
    refs: t.refs || new Map(),
    depthLimit: t.depthLimit || 1e3,
    compactArrayBufferViews: t.compactArrayBufferViews ?? !1,
  };
}
function N(e, t) {
  e.marked.add(t);
}
function Jt(e, t) {
  let n = e.refs.size;
  return (e.refs.set(t, n), n);
}
function P(e, t) {
  let n = e.refs.get(t);
  return n == null
    ? { type: 0, value: Jt(e, t) }
    : (N(e, n), { type: 1, value: at(n) });
}
function F(e, t) {
  let n = P(e, t);
  return n.type === 1 ? n : qe(t) ? { type: 2, value: lt(n.value, t) } : n;
}
function I(e, t) {
  let n = F(e, t);
  if (n.type !== 0) return n.value;
  if (t in ge) return ct(n.value, t);
  throw new w(t);
}
function L(e, t) {
  let n = P(e, Bt[t]);
  return n.type === 1
    ? n.value
    : y(
        26,
        n.value,
        t,
        void 0,
        void 0,
        void 0,
        void 0,
        void 0,
        void 0,
        void 0,
        void 0,
        void 0,
      );
}
function Yt(e) {
  let t = P(e, Rt);
  return t.type === 1
    ? t.value
    : y(
        27,
        t.value,
        void 0,
        void 0,
        void 0,
        void 0,
        void 0,
        void 0,
        I(e, _),
        void 0,
        void 0,
        void 0,
      );
}
function Xt(e) {
  let t = P(e, zt);
  return t.type === 1
    ? t.value
    : y(
        29,
        t.value,
        void 0,
        void 0,
        void 0,
        void 0,
        void 0,
        [L(e, 1), I(e, h)],
        void 0,
        void 0,
        void 0,
        void 0,
      );
}
function Zt(e, t, n, r) {
  return y(
    n ? 11 : 10,
    e,
    void 0,
    void 0,
    void 0,
    r,
    void 0,
    void 0,
    void 0,
    void 0,
    $e(t),
    void 0,
  );
}
function Qt(e, t, n, r) {
  return y(
    8,
    t,
    void 0,
    void 0,
    void 0,
    void 0,
    { k: n, v: r },
    void 0,
    L(e, 0),
    void 0,
    void 0,
    void 0,
  );
}
function R(e, t) {
  if (!e.compactArrayBufferViews) return t;
  let n = new Uint8Array(t.buffer, t.byteOffset, t.byteLength).slice().buffer;
  return new (t instanceof DataView ? DataView : et(A(t)))(n);
}
function $t(e) {
  if (typeof Buffer < `u`) return Buffer.from(e).toString(`base64`);
  let t = new Uint8Array(e);
  if (typeof t.toBase64 == `function`) return t.toBase64();
  let n = ``;
  for (let e = 0, r = t.length; e < r; e++) n += String.fromCharCode(t[e]);
  return btoa(n);
}
function en(e, t, n) {
  return y(
    19,
    t,
    $t(n),
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    L(e, 5),
    void 0,
    void 0,
    void 0,
  );
}
function tn(e, t) {
  return { base: qt(e, t), child: void 0 };
}
var nn = class {
  constructor(e, t) {
    ((this._p = e), (this.depth = t));
  }
  parse(e) {
    return V(this._p, this.depth, e);
  }
};
async function rn(e, t, n) {
  let r = [];
  for (let i = 0, a = n.length; i < a; i++)
    i in n ? (r[i] = await V(e, t, n[i])) : (r[i] = 0);
  return r;
}
async function an(e, t, n, r) {
  return dt(n, r, await rn(e, t, r));
}
async function z(e, t, n) {
  let r = Object.entries(n),
    i = [],
    a = [];
  for (let n = 0, o = r.length; n < o; n++)
    (i.push(x(r[n][0])), a.push(await V(e, t, r[n][1])));
  return (
    _ in n &&
      (i.push(I(e.base, _)), a.push(bt(Yt(e.base), await V(e, t, Ft(n))))),
    h in n &&
      (i.push(I(e.base, h)), a.push(xt(Xt(e.base), await V(e, t, Ut(n))))),
    v in n && (i.push(I(e.base, v)), a.push(rt(n[v]))),
    g in n && (i.push(I(e.base, g)), a.push(n[g] ? xe : Se)),
    { k: i, v: a }
  );
}
async function B(e, t, n, r, i) {
  return Zt(n, r, i, await z(e, t, r));
}
async function on(e, t, n, r) {
  return ft(n, await V(e, t, r.valueOf()));
}
async function sn(e, t, n, r) {
  return ((r = R(e.base, r)), mt(n, r, await V(e, t, r.buffer)));
}
async function cn(e, t, n, r) {
  return ((r = R(e.base, r)), ht(n, r, await V(e, t, r.buffer)));
}
async function ln(e, t, n, r) {
  return ((r = R(e.base, r)), gt(n, r, await V(e, t, r.buffer)));
}
async function un(e, t, n, r) {
  let i = Qe(r, e.base.features);
  return _t(n, r, i ? await z(e, t, i) : void 0);
}
async function dn(e, t, n, r) {
  let i = Qe(r, e.base.features);
  return vt(n, r, i ? await z(e, t, i) : void 0);
}
async function fn(e, t, n, r) {
  let i = [],
    a = [];
  for (let [n, o] of r.entries())
    (i.push(await V(e, t, n)), a.push(await V(e, t, o)));
  return Qt(e.base, n, i, a);
}
async function pn(e, t, n, r) {
  let i = [];
  for (let n of r.keys()) i.push(await V(e, t, n));
  return yt(n, i);
}
async function mn(e, t, n, r) {
  let i = e.base.plugins;
  if (i)
    for (let a = 0, o = i.length; a < o; a++) {
      let o = i[a];
      if (o.parse.async && o.test(r))
        return ut(n, o.tag, await o.parse.async(r, new nn(e, t), { id: n }));
    }
}
async function hn(e, t, n, r) {
  let [i, a] = await Kt(r);
  return y(
    12,
    n,
    i,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    await V(e, t, a),
    void 0,
    void 0,
    void 0,
  );
}
function gn(e, t, n, r, i) {
  let a = [],
    o = n.on({
      next: (n) => {
        (N(this.base, t),
          V(this, e, n).then(
            (e) => {
              a.push(Ct(t, e));
            },
            (e) => {
              (i(e), o());
            },
          ));
      },
      throw: (n) => {
        (N(this.base, t),
          V(this, e, n).then(
            (e) => {
              (a.push(wt(t, e)), r(a), o());
            },
            (e) => {
              (i(e), o());
            },
          ));
      },
      return: (n) => {
        (N(this.base, t),
          V(this, e, n).then(
            (e) => {
              (a.push(Tt(t, e)), r(a), o());
            },
            (e) => {
              (i(e), o());
            },
          ));
      },
    });
}
async function _n(e, t, n, r) {
  return St(n, L(e.base, 4), await new Promise(gn.bind(e, t, n, r)));
}
async function vn(e, t, n, r) {
  let i = [];
  for (let n = 0, a = r.v.length; n < a; n++) i[n] = await V(e, t, r.v[n]);
  return Et(n, i, r.t, r.d);
}
async function yn(e, t, n, r) {
  if (Array.isArray(r)) return an(e, t, n, r);
  if (Ht(r)) return _n(e, t, n, r);
  if (Nt(r)) return vn(e, t, n, r);
  let i = r.constructor;
  if (i !== void 0 && typeof i != `function`) {
    let e = Object.getPrototypeOf(r);
    i = e === null ? void 0 : e.constructor;
  }
  if (i === Dt) return V(e, t, r.replacement);
  let a = await mn(e, t, n, r);
  if (a) return a;
  switch (i) {
    case Object:
      return B(e, t, n, r, !1);
    case void 0:
      return B(e, t, n, r, !0);
    case Date:
      return ot(n, r);
    case Error:
    case EvalError:
    case RangeError:
    case ReferenceError:
    case SyntaxError:
    case TypeError:
    case URIError:
      return un(e, t, n, r);
    case Number:
    case Boolean:
    case String:
    case BigInt:
      return on(e, t, n, r);
    case ArrayBuffer:
      return en(e.base, n, r);
    case Int8Array:
    case Int16Array:
    case Int32Array:
    case Uint8Array:
    case Uint16Array:
    case Uint32Array:
    case Uint8ClampedArray:
    case Float32Array:
    case Float64Array:
      return sn(e, t, n, r);
    case DataView:
      return ln(e, t, n, r);
    case Map:
      return fn(e, t, n, r);
    case Set:
      return pn(e, t, n, r);
  }
  if (i === Promise || r instanceof Promise) return hn(e, t, n, r);
  let o = e.base.features;
  if (o & 32 && i === RegExp) return st(n, r);
  if (o & 16)
    switch (i) {
      case BigInt64Array:
      case BigUint64Array:
        return cn(e, t, n, r);
    }
  if (
    o & 1 &&
    typeof AggregateError < `u` &&
    (i === AggregateError || r instanceof AggregateError)
  )
    return dn(e, t, n, r);
  if (o & 64 && typeof Temporal < `u`)
    switch (i) {
      case Temporal.Instant:
        return j(n, 0, r);
      case Temporal.Duration:
        return j(n, 1, r);
      case Temporal.PlainDate:
        return j(n, 2, r);
      case Temporal.PlainDateTime:
        return j(n, 3, r);
      case Temporal.PlainMonthDay:
        return j(n, 4, r);
      case Temporal.PlainTime:
        return j(n, 5, r);
      case Temporal.PlainYearMonth:
        return j(n, 6, r);
      case Temporal.ZonedDateTime:
        return j(n, 7, r);
    }
  if (r instanceof Error) return un(e, t, n, r);
  if (_ in r || h in r) return B(e, t, n, r, !!i);
  throw new w(r);
}
async function bn(e, t, n) {
  let r = F(e.base, n);
  if (r.type !== 0) return r.value;
  let i = await mn(e, t, r.value, n);
  if (i) return i;
  throw new w(n);
}
async function V(e, t, n) {
  if (t >= e.base.depthLimit) throw new Ge(e.base.depthLimit);
  switch (typeof n) {
    case `boolean`:
      return n ? xe : Se;
    case `undefined`:
      return Ce;
    case `string`:
      return rt(n);
    case `number`:
      return nt(n);
    case `bigint`:
      return it(n);
    case `object`:
      if (n) {
        let r = F(e.base, n);
        return r.type === 0 ? await yn(e, t + 1, r.value, n) : r.value;
      }
      return we;
    case `symbol`:
      return I(e.base, n);
    case `function`:
      return bn(e, t, n);
    default:
      throw new w(n);
  }
}
async function xn(e, t) {
  try {
    return await V(e, 0, t);
  } catch (e) {
    throw e instanceof Re ? e : new Re(e);
  }
}
function H(e) {
  return e;
}
function Sn(e, t) {
  for (let n = 0, r = t.length; n < r; n++) {
    let r = t[n];
    e.has(r) || (e.add(r), r.extends && Sn(e, r.extends));
  }
}
function Cn(e) {
  if (e) {
    let t = new Set();
    return (Sn(t, e), [...t]);
  }
}
function wn(e) {
  switch (e) {
    case `constructor`:
    case `__proto__`:
    case `prototype`:
    case `__defineGetter__`:
    case `__defineSetter__`:
    case `__lookupGetter__`:
    case `__lookupSetter__`:
      return !1;
    default:
      return !0;
  }
}
function Tn(e) {
  switch (e) {
    case h:
    case g:
    case v:
    case _:
      return !0;
    default:
      return !1;
  }
}
var En = 1e6,
  Dn = 512,
  On = 1e4,
  kn = 2e4;
function An(e, t) {
  switch (t) {
    case 3:
      return Object.freeze(e);
    case 1:
      return Object.preventExtensions(e);
    case 2:
      return Object.seal(e);
    default:
      return e;
  }
}
var jn = 1e3;
function Mn(e, t) {
  let n = t.maxBase64Length ?? En;
  if (!Number.isSafeInteger(n) || n < 0)
    throw RangeError(`maxBase64Length must be a non-negative safe integer`);
  let r = t.refs || new Map();
  return (
    `types` in r || Object.assign(r, { types: new Map() }),
    {
      mode: e,
      plugins: t.plugins,
      refs: r,
      features: t.features ?? 127 ^ (t.disabledFeatures || 0),
      depthLimit: t.depthLimit || jn,
      maxBase64Length: n,
    }
  );
}
function Nn(e) {
  return { mode: 2, base: Mn(2, e), child: void 0 };
}
var Pn = class {
  constructor(e, t) {
    ((this._p = e), (this.depth = t));
  }
  deserialize(e) {
    return q(this._p, this.depth, e);
  }
};
function Fn(e, t) {
  if (t < 0 || !Number.isFinite(t) || !Number.isInteger(t))
    throw new E({ t: 4, i: t });
  if (e.refs.has(t)) throw Error(`Conflicted ref id: ` + t);
}
function In(e) {
  return (
    !!e &&
    (typeof e == `object` || typeof e == `function`) &&
    `then` in e &&
    typeof e.then == `function`
  );
}
function Ln(e, t, n) {
  return (Fn(e.base, t), e.state.marked.has(t) && e.base.refs.set(t, n), n);
}
function Rn(e, t, n) {
  return (Fn(e.base, t), e.base.refs.set(t, n), n);
}
function U(e, t, n) {
  return e.mode === 1 ? Ln(e, t, n) : Rn(e, t, n);
}
function W(e, t, n) {
  if (Object.hasOwn(t, n)) return t[n];
  throw new E(e);
}
function zn(e, t) {
  return U(e, t.i, Xe(S(t.s)));
}
function G(e, t) {
  if (!Array.isArray(t)) throw new E(e);
}
function Bn(e, t, n) {
  let r = n.a;
  G(n, r);
  let i = r.length,
    a = U(e, n.i, Array(i));
  for (let n = 0, o; n < i; n++) ((o = r[n]), o && (a[n] = q(e, t, o)));
  return (An(a, n.o), a);
}
function Vn(e, t, n) {
  wn(t)
    ? (e[t] = n)
    : Object.defineProperty(e, t, {
        value: n,
        configurable: !0,
        enumerable: !0,
        writable: !0,
      });
}
function Hn(e, t, n, r, i) {
  if (typeof r == `string`) Vn(n, S(r), q(e, t, i));
  else {
    let a = q(e, t, r);
    switch (typeof a) {
      case `string`:
        Vn(n, a, q(e, t, i));
        break;
      case `symbol`:
        Tn(a) && (n[a] = q(e, t, i));
        break;
      default:
        throw new E(r);
    }
  }
}
function Un(e, t, n) {
  e.base.refs.types.set(t, n);
}
function K(e, t, n, r) {
  if (e.base.refs.types.get(n) !== r) throw new E(t);
}
function Wn(e, t, n, r) {
  let i = n.k;
  if ((G(n, i), G(n, n.v), i.length > 0))
    for (let a = 0, o = n.v, s = i.length; a < s; a++) Hn(e, t, r, i[a], o[a]);
  return r;
}
function Gn(e, t, n) {
  let r = U(e, n.i, n.t === 10 ? {} : Object.create(null));
  return (Wn(e, t, n.p, r), An(r, n.o), r);
}
function Kn(e, t) {
  return U(e, t.i, new Date(t.s));
}
function qn(e, t) {
  if (!(e.base.features & 64)) throw new Be(t);
  let n;
  switch (t.c) {
    case 0:
      n = Temporal.Instant.from(t.s);
      break;
    case 1:
      n = Temporal.Duration.from(t.s);
      break;
    case 2:
      n = Temporal.PlainDate.from(t.s);
      break;
    case 3:
      n = Temporal.PlainDateTime.from(t.s);
      break;
    case 4:
      n = Temporal.PlainMonthDay.from(t.s);
      break;
    case 5:
      n = Temporal.PlainTime.from(t.s);
      break;
    case 6:
      n = Temporal.PlainYearMonth.from(t.s);
      break;
    case 7:
      n = Temporal.ZonedDateTime.from(t.s);
      break;
    default:
      throw new E(t);
  }
  return U(e, t.i, n);
}
function Jn(e, t) {
  if (e.base.features & 32) {
    let n = S(t.c);
    if (n.length > kn) throw new E(t);
    return U(e, t.i, new RegExp(n, t.m));
  }
  throw new Be(t);
}
function Yn(e, t, n) {
  let r = U(e, n.i, new Set());
  G(n, n.a);
  for (let i = 0, a = n.a, o = a.length; i < o; i++) r.add(q(e, t, a[i]));
  return r;
}
function Xn(e, t, n) {
  let r = U(e, n.i, new Map());
  (G(n, n.e.k), G(n, n.e.v));
  for (let i = 0, a = n.e.k, o = n.e.v, s = a.length; i < s; i++)
    r.set(q(e, t, a[i]), q(e, t, o[i]));
  return r;
}
function Zn(e, t) {
  if (typeof t.s != `string`) throw new E(t);
  if (t.s.length > e.base.maxBase64Length)
    throw RangeError(
      `ArrayBuffer exceeds maxBase64Length (` + e.base.maxBase64Length + `)`,
    );
  let n = S(t.s),
    r;
  if (n.length < Dn || typeof Buffer > `u`) r = jt(n);
  else {
    let e = atob(n);
    ((r = new ArrayBuffer(e.length)), Buffer.from(r).write(e, `latin1`));
  }
  return U(e, t.i, r);
}
function Qn(e, t, n) {
  let r = et(n.c),
    i = q(e, t, n.f);
  if (!(i instanceof ArrayBuffer)) throw new E(n);
  let a = n.b ?? 0;
  if (a < 0 || a > i.byteLength) throw new E(n);
  return U(e, n.i, new r(i, a, n.l));
}
function $n(e, t, n) {
  let r = q(e, t, n.f);
  if (!(r instanceof ArrayBuffer)) throw new E(n);
  let i = n.b ?? 0;
  if (i < 0 || i > r.byteLength) throw new E(n);
  return U(e, n.i, new DataView(r, i, n.l));
}
function er(e, t, n, r) {
  if (n.p) {
    let i = Wn(e, t, n.p, {});
    Object.defineProperties(r, Object.getOwnPropertyDescriptors(i));
  }
  return r;
}
function tr(e, t, n) {
  return er(e, t, n, U(e, n.i, AggregateError([], S(n.m))));
}
function nr(e, t, n) {
  let r = W(n, be, n.s);
  return er(e, t, n, U(e, n.i, new r(S(n.m))));
}
function rr(e, t, n) {
  let r = Ot(),
    i = U(e, n.i, r.p),
    a = q(e, t, n.f);
  if (In(a)) throw new E(n.f);
  return (n.s ? r.s(a) : r.f(a), i);
}
function ir(e, t, n) {
  return U(e, n.i, Object(q(e, t, n.f)));
}
function ar(e, t, n) {
  let r = e.base.plugins;
  if (r) {
    let i = S(n.c);
    for (let a = 0, o = r.length; a < o; a++) {
      let o = r[a];
      if (o.tag === i)
        return U(e, n.i, o.deserialize(n.s, new Pn(e, t), { id: n.i }));
    }
  }
  throw new Ve(n.c);
}
function or(e, t) {
  let n = U(e, t.i, U(e, t.s, Ot()).p);
  return (Un(e, t.s, 22), n);
}
function sr(e, t, n) {
  let r = e.base.refs.get(n.i);
  if (r) {
    K(e, n, n.i, 22);
    let i = q(e, t, n.a[1]);
    if (In(i)) throw new E(n.a[1]);
    n.t === 23 ? r.s(i) : r.f(i);
    return;
  }
  throw new T(`Promise`);
}
function cr(e, t, n) {
  q(e, t, n.a[0]);
  let r = q(e, t, n.a[1]);
  if (!Nt(r)) throw new E(n.a[1]);
  return Lt(r);
}
function lr(e, t, n) {
  q(e, t, n.a[0]);
  let r = q(e, t, n.a[1]);
  if (!Ht(r)) throw new E(n.a[1]);
  return Gt(r);
}
function ur(e, t, n) {
  let r = U(e, n.i, M());
  Un(e, n.i, 31);
  let i = n.a;
  G(n, i);
  let a = i.length;
  if (a) for (let n = 0; n < a; n++) q(e, t, i[n]);
  return r;
}
function dr(e, t, n) {
  let r = e.base.refs.get(n.i);
  if (r) {
    (K(e, n, n.i, 31), r.next(q(e, t, n.f)));
    return;
  }
  throw new T(`Stream`);
}
function fr(e, t, n) {
  let r = e.base.refs.get(n.i);
  if (r) {
    (K(e, n, n.i, 31), r.throw(q(e, t, n.f)));
    return;
  }
  throw new T(`Stream`);
}
function pr(e, t, n) {
  let r = e.base.refs.get(n.i);
  if (r) {
    (K(e, n, n.i, 31), r.return(q(e, t, n.f)));
    return;
  }
  throw new T(`Stream`);
}
function mr(e, t, n) {
  q(e, t, n.f);
}
function hr(e, t, n) {
  q(e, t, n.a[1]);
}
function gr(e, t) {
  return Number.isInteger(e) && e >= -1 && e < t;
}
function _r(e, t, n) {
  G(n, n.a);
  let r = n.a.length;
  if (!(gr(n.s, r) && gr(n.l, r))) throw new E(n);
  let i = U(e, n.i, Pt([], n.s, n.l));
  for (let a = 0; a < r; a++) i.v[a] = q(e, t, n.a[a]);
  return i;
}
function q(e, t, n) {
  if (t > e.base.depthLimit) throw new Ge(e.base.depthLimit);
  switch (((t += 1), n.t)) {
    case 2:
      return W(n, ve, n.s);
    case 0:
      return Number(n.s);
    case 1:
      return S(String(n.s));
    case 3:
      if (String(n.s).length > On) throw new E(n);
      return BigInt(n.s);
    case 4:
      return e.base.refs.get(n.i);
    case 18:
      return zn(e, n);
    case 9:
      return Bn(e, t, n);
    case 10:
    case 11:
      return Gn(e, t, n);
    case 5:
      return Kn(e, n);
    case 6:
      return Jn(e, n);
    case 7:
      return Yn(e, t, n);
    case 8:
      return Xn(e, t, n);
    case 19:
      return Zn(e, n);
    case 16:
    case 15:
      return Qn(e, t, n);
    case 20:
      return $n(e, t, n);
    case 14:
      return tr(e, t, n);
    case 13:
      return nr(e, t, n);
    case 12:
      return rr(e, t, n);
    case 17:
      return W(n, _e, n.s);
    case 21:
      return ir(e, t, n);
    case 25:
      return ar(e, t, n);
    case 22:
      return or(e, n);
    case 23:
    case 24:
      return sr(e, t, n);
    case 28:
      return cr(e, t, n);
    case 30:
      return lr(e, t, n);
    case 31:
      return ur(e, t, n);
    case 32:
      return dr(e, t, n);
    case 33:
      return fr(e, t, n);
    case 34:
      return pr(e, t, n);
    case 27:
      return mr(e, t, n);
    case 29:
      return hr(e, t, n);
    case 35:
      return _r(e, t, n);
    case 36:
      return qn(e, n);
    default:
      throw new Be(n);
  }
}
function vr(e, t) {
  try {
    return q(e, 0, t);
  } catch (e) {
    throw new ze(e);
  }
}
function yr(e, t) {
  let n = Cn(t.plugins);
  return vr(
    Nn({
      maxBase64Length: t.maxBase64Length,
      plugins: n,
      refs: t.refs,
      features: t.features,
      disabledFeatures: t.disabledFeatures,
      depthLimit: t.depthLimit,
    }),
    e,
  );
}
async function br(e, t = {}) {
  let n = Cn(t.plugins),
    r = tn(1, {
      compactArrayBufferViews: t.compactArrayBufferViews,
      plugins: n,
      disabledFeatures: t.disabledFeatures,
    });
  return {
    t: await xn(r, e),
    f: r.base.features,
    m: Array.from(r.base.marked),
  };
}
function xr(e) {
  return H({
    tag: `$TSR/t/` + e.key,
    test: e.test,
    parse: {
      sync(t, n) {
        return { v: n.parse(e.toSerializable(t)) };
      },
      async async(t, n) {
        return { v: await n.parse(e.toSerializable(t)) };
      },
      stream(t, n) {
        return { v: n.parse(e.toSerializable(t)) };
      },
    },
    serialize: void 0,
    deserialize(t, n) {
      return e.fromSerializable(n.deserialize(t.v));
    },
  });
}
function Sr(e) {
  if (Array.isArray(e)) return e.flatMap((e) => Sr(e));
  if (typeof e != `string`) return [];
  let t = [],
    n = 0,
    r,
    i,
    a,
    o,
    s,
    c = () => {
      for (; n < e.length && /\s/.test(e.charAt(n));) n += 1;
      return n < e.length;
    },
    l = () => ((i = e.charAt(n)), i !== `=` && i !== `;` && i !== `,`);
  for (; n < e.length;) {
    for (r = n, s = !1; c();)
      if (((i = e.charAt(n)), i === `,`)) {
        for (a = n, n += 1, c(), o = n; n < e.length && l();) n += 1;
        n < e.length && e.charAt(n) === `=`
          ? ((s = !0), (n = o), t.push(e.slice(r, a)), (r = n))
          : (n = a + 1);
      } else n += 1;
    (!s || n >= e.length) && t.push(e.slice(r));
  }
  return t;
}
function Cr(e) {
  return e instanceof Headers
    ? e
    : Array.isArray(e) || typeof e == `object`
      ? new Headers(e)
      : null;
}
function wr(...e) {
  return e.reduce((e, t) => {
    let n = Cr(t);
    if (!n) return e;
    for (let [t, r] of n.entries())
      t === `set-cookie`
        ? Sr(r).forEach((t) => e.append(`set-cookie`, t))
        : e.set(t, r);
    return e;
  }, new Headers());
}
var Tr = H({
    tag: `$TSR/Error`,
    test(e) {
      return e instanceof Error;
    },
    parse: {
      sync(e, t) {
        return { message: t.parse(e.message) };
      },
      async async(e, t) {
        return { message: await t.parse(e.message) };
      },
      stream(e, t) {
        return { message: t.parse(e.message) };
      },
    },
    serialize(e, t) {
      return `new Error(` + t.serialize(e.message) + `)`;
    },
    deserialize(e, t) {
      return Error(t.deserialize(e.message));
    },
  }),
  Er = class {
    constructor(e, t) {
      ((this.stream = e), (this.hint = t?.hint ?? `binary`));
    }
  };
function Dr(e) {
  let t = [];
  for (let n = 0; n < e.length; n += 32768)
    t.push(String.fromCharCode.apply(null, e.subarray(n, n + 32768)));
  return btoa(t.join(``));
}
var Or = new TextDecoder(`utf-8`, { fatal: !0, ignoreBOM: !0 });
function kr(e) {
  try {
    return `t` + Or.decode(e);
  } catch {
    return `b` + Dr(e);
  }
}
function Ar(e, t, n) {
  n?.throwIfAborted();
  let r = M(),
    i = e.getReader(),
    a = !0,
    o = () => {
      ((a = !1), n?.removeEventListener(`abort`, c), i.releaseLock());
    },
    s = (e) => (a ? (i.cancel(e).catch(() => {}), o(), !0) : !1),
    c = () => {
      s(n.reason) && r.throw(n.reason);
    };
  return (
    n?.addEventListener(`abort`, c),
    (async () => {
      try {
        for (; a;) {
          let { done: e, value: n } = await i.read();
          if (!a) return;
          if (e) {
            (o(), r.return(void 0));
            return;
          }
          r.next(t(n));
        }
      } catch (e) {
        s(e) && r.throw(e);
      }
    })(),
    [r, s]
  );
}
function jr(e) {
  return H({
    tag: `tss/RawStream`,
    test: (e) => e instanceof Er,
    parse: {
      async: async (t, n) => {
        let r = await n.parse(t.hint === `text`),
          [i] = Ar(t.stream, t.hint === `text` ? kr : Dr, e);
        return { text: r, stream: await n.parse(i) };
      },
    },
    serialize: void 0,
    deserialize: void 0,
  });
}
var Mr = jr(),
  J = {},
  Nr = (e) =>
    new ReadableStream({
      start(t) {
        e.on({
          next(e) {
            try {
              t.enqueue(e);
            } catch {}
          },
          throw(e) {
            t.error(e);
          },
          return() {
            try {
              t.close();
            } catch {}
          },
        });
      },
    }),
  Pr = H({
    tag: `seroval-plugins/web/ReadableStreamFactory`,
    test(e) {
      return e === J;
    },
    parse: {
      sync() {
        return J;
      },
      async async() {
        return await Promise.resolve(J);
      },
      stream() {
        return J;
      },
    },
    serialize() {
      return Nr.toString();
    },
    deserialize() {
      return J;
    },
  });
async function Fr(e, t) {
  try {
    for (;;) {
      let n = await t.read();
      if (n.done) {
        (e.return(n.value), t.releaseLock());
        break;
      }
      e.next(n.value);
    }
  } catch (n) {
    (t.releaseLock(), e.throw(n));
  }
}
function Ir(e) {
  (e.cancel().catch(() => {}), e.releaseLock());
}
function Lr(e) {
  let t = M(),
    n = e.getReader(),
    r = Ir.bind(null, n);
  return (Fr(t, n).catch(r), [t, r]);
}
var Rr = H({
  tag: `seroval/plugins/web/ReadableStream`,
  extends: [Pr],
  test(e) {
    return typeof ReadableStream > `u` ? !1 : e instanceof ReadableStream;
  },
  parse: {
    sync(e, t) {
      return { factory: t.parse(J), stream: t.parse(M()) };
    },
    async async(e, t) {
      return { factory: await t.parse(J), stream: await t.parse(Lr(e)[0]) };
    },
    stream(e, t) {
      let [n, r] = Lr(e);
      return (t.addCleanup(r), { factory: t.parse(J), stream: t.parse(n) });
    },
  },
  serialize(e, t) {
    return `(` + t.serialize(e.factory) + `)(` + t.serialize(e.stream) + `)`;
  },
  deserialize(e, t) {
    let n = t.deserialize(e.stream);
    if (!n || typeof n != `object` || !Ht(n))
      throw Error(`Expected a stream source.`);
    return Nr(n);
  },
});
function zr(e) {
  return [Tr, e ? jr(e) : Mr, Rr];
}
[...zr()];
function Br(e) {
  return H({
    tag: `tss/RawStream`,
    test: () => !1,
    parse: {},
    serialize: void 0,
    deserialize(t, n) {
      return e(n.deserialize(t.streamId));
    },
  });
}
function Vr(e) {
  return [...(m()?.serializationAdapters?.map(xr) ?? []), ...e];
}
function Hr(e) {
  return Vr(zr(e));
}
var Ur = new TextDecoder(),
  Y = new Uint8Array(),
  Wr = new ByteLengthQueuingStrategy({ highWaterMark: 0 });
function Gr(e) {
  let t = e.getReader(),
    n = new Map(),
    r = 0,
    i,
    a,
    o = () => {
      (i?.(), (i = void 0));
    },
    s = (e, t) => {
      let n = e[1];
      ((e[1] = !1), n && (t === 1 ? n.close() : n.error(t[0])));
    },
    c = new ReadableStream({
      start(e) {
        a = e;
      },
      pull: o,
      cancel(e) {
        let i = [e === void 0 ? Error(`Framed response cancelled`) : e];
        ((r = i), o(), t.cancel(e).catch(() => {}));
        for (let e of n.values()) s(e, i);
      },
    });
  function l(e) {
    let t = n.get(e);
    if (t) return t;
    if (n.size >= 1024) throw Error(`Too many raw streams`);
    let i,
      a = [
        new ReadableStream(
          {
            start(e) {
              i = e;
            },
            cancel() {
              a[1] !== !1 && (a[1] = null);
            },
          },
          Wr,
        ),
        i,
      ];
    return (n.set(e, a), r !== 0 && s(a, r), a);
  }
  function u(e) {
    if (e === 0 || e >>> 0 !== e) throw RangeError(`Invalid raw stream ID`);
    return l(e)[0];
  }
  return (
    (async () => {
      let e = Y,
        o = 0;
      async function c() {
        for (; o === e.byteLength;) {
          ((e = Y), (o = 0));
          let n = await t.read();
          if (r !== 0 || n.done) return !1;
          e = n.value;
        }
        return !0;
      }
      async function u(t, n) {
        if (t === 0) return Y;
        if (!(await c())) {
          if (n) return;
          throw Error(`Incomplete frame`);
        }
        if (e.byteLength - o >= t) {
          let n = e.subarray(o, o + t);
          return ((o += t), o === e.byteLength && ((e = Y), (o = 0)), n);
        }
        let r = new Uint8Array(t),
          i = 0;
        for (; i < t;) {
          if (!(await c())) throw Error(`Incomplete frame`);
          let n = Math.min(t - i, e.byteLength - o);
          (r.set(e.subarray(o, o + n), i), (o += n), (i += n));
        }
        return (o === e.byteLength && ((e = Y), (o = 0)), r);
      }
      try {
        for (; r === 0;) {
          let e = await u(9, !0);
          if (r !== 0) return;
          if (!e) {
            for (let e of n.values())
              if (e[1]) throw Error(`Incomplete raw stream`);
            ((r = 1), a.close());
            return;
          }
          let t = e[0],
            o = ((e[1] << 24) | (e[2] << 16) | (e[3] << 8) | e[4]) >>> 0,
            c = ((e[5] << 24) | (e[6] << 16) | (e[7] << 8) | e[8]) >>> 0;
          if (
            ((e = Y),
            t > 3 ||
              (t === 0) != (o === 0) ||
              c > 16777216 ||
              (t === 2 && c !== 0))
          )
            throw Error(`Invalid frame`);
          let d = t === 0 ? void 0 : l(o);
          if (d?.[1] === !1) throw Error(`Raw stream already ended`);
          let f = await u(c);
          if (r !== 0) return;
          if (!d) {
            let e = Ur.decode(f);
            for (f = Y, a.enqueue(e); r === 0 && a.desiredSize <= 0;)
              await new Promise((e) => {
                i = e;
              });
            continue;
          }
          if (t === 1) {
            let e = d[1];
            if (e) {
              if (-e.desiredSize > 134217728) {
                (e.error(Error(`Raw stream ${o} has too many unread bytes`)),
                  (d[1] = null),
                  (f = Y));
                continue;
              }
              let t = f.byteLength * 4 < f.buffer.byteLength ? f.slice() : f;
              ((f = Y), e.enqueue(t));
            }
          } else s(d, t === 2 ? 1 : [Error(Ur.decode(f))]);
        }
      } catch (e) {
        if (r === 0) {
          let i = [e];
          ((r = i), t.cancel(e).catch(() => {}), a.error(e));
          for (let e of n.values()) s(e, i);
        }
      } finally {
        ((e = Y), t.releaseLock());
      }
    })(),
    [c, u]
  );
}
var Kr = class {
    get to() {
      return this._to;
    }
    get id() {
      return this._id;
    }
    get path() {
      return this._path;
    }
    get fullPath() {
      return this._fullPath;
    }
    constructor(e) {
      if (
        ((this.init = (e) => {
          ((this.originalIndex = e), (this._branch = void 0));
          let t = this.options,
            n = !t?.path && !t?.id;
          ((this.parentRoute = this.options.getParentRoute?.()),
            n ? (this._path = d) : this.parentRoute || s());
          let r = n ? d : t?.path;
          r && r !== `/` && (r = f(r));
          let i = t?.id || r,
            a = n
              ? d
              : o(
                  (this.parentRoute.id === `__root__`
                    ? ``
                    : this.parentRoute.id) +
                    `/` +
                    (i ?? ``),
                );
          r === `__root__` && (r = `/`);
          let c =
            a === `__root__`
              ? `/`
              : r === void 0
                ? this.parentRoute.fullPath
                : o(this.parentRoute.fullPath + `/` + r);
          ((this._path = r),
            (this._id = a),
            (this._fullPath = c),
            (this._to = ee(c)));
        }),
        (this.addChildren = (e) => this._addFileChildren(e)),
        (this._addFileChildren = (e) => (
          Array.isArray(e) && (this.children = e),
          typeof e == `object` && e && (this.children = Object.values(e)),
          this
        )),
        (this._addFileTypes = () => this),
        (this.updateLoader = (e) => (Object.assign(this.options, e), this)),
        (this.update = (e) => (Object.assign(this.options, e), this)),
        (this.lazy = (e) => ((this.lazyFn = e), this)),
        (this.redirect = (e) => n({ from: this.fullPath, ...e })),
        (this.options = e || {}),
        (this.isRoot = !e?.getParentRoute),
        e?.id && e?.path)
      )
        throw Error(`Route cannot have both an 'id' and a 'path' option.`);
    }
  },
  qr = class extends Kr {
    constructor(e) {
      super(e);
    }
  },
  X;
function Jr(e, t, n) {
  try {
    return yr(e, t);
  } catch (e) {
    throw (Xr(n), e);
  }
}
async function Yr(e) {
  e.length > 0 && (await Promise.allSettled(e), (e.length = 0));
}
function Xr(e) {
  for (let t of e) t.catch(() => {});
  e.length = 0;
}
var Zr = Object.prototype.hasOwnProperty;
function Qr(e) {
  for (let t in e) if (Zr.call(e, t)) return !0;
  return !1;
}
async function $r(e, t, n) {
  X ||= Hr();
  let r = t[0],
    i = r.fetch ?? n,
    a = r.data instanceof FormData,
    o = new Headers(r.headers);
  if (
    (o.set(`x-tsr-serverFn`, `true`),
    a || o.set(`accept`, `${oe}, application/x-ndjson, application/json`),
    r.method === `GET`)
  ) {
    if (a) throw Error(`FormData is not supported with GET requests`);
    let t = await ei(r);
    if (t !== void 0) {
      let n = u({ payload: t });
      e.includes(`?`) ? (e += `&${n}`) : (e += `?${n}`);
    }
  }
  let s;
  return (
    r.method === `POST` &&
      ((s = await ni(r)),
      typeof s == `string` && o.set(`content-type`, `application/json`)),
    ri(() => i(e, { method: r.method, headers: o, signal: r.signal, body: s }))
  );
}
async function ei(e) {
  let t;
  return (
    e.data !== void 0 && (t = { data: e.data }),
    e.context && Qr(e.context) && ((t ??= {}).context = e.context),
    t ? ti(t, e.signal) : void 0
  );
}
async function ti(e, t) {
  t?.throwIfAborted();
  let n;
  try {
    n = await br(e, { plugins: t ? Hr(t) : X });
  } finally {
    t?.throwIfAborted();
  }
  return JSON.stringify(n);
}
async function ni(e) {
  if (e.data instanceof FormData) {
    let t;
    return (
      e.context && Qr(e.context) && (t = await ti(e.context, e.signal)),
      t !== void 0 && e.data.set(re, t),
      e.data
    );
  }
  return ei(e);
}
async function ri(e) {
  let t;
  try {
    t = await e();
  } catch (e) {
    if (e instanceof Response) t = e;
    else throw e;
  }
  if (t.headers.get(`x-tss-raw`) === `true`) return t;
  let n = t.headers.get(`content-type`);
  if ((n || s(), t.headers.get(`x-tss-serialized`))) {
    let e;
    if (n.includes(`application/x-tss-framed`)) {
      let r = /;\s*v=(\d+)/.exec(n)?.[1];
      if (r && +r != 1) throw Error(`Unsupported framed protocol version ${r}`);
      if (!t.body) throw Error(`No response body for framed response`);
      let [i, a] = Gr(t.body);
      e = await ii(i, [Br(a), ...X]);
    } else if (n.includes(`application/json`)) {
      let n = await t.json(),
        r = [];
      ((e = Jr(n, { plugins: X }, r)), await Yr(r));
    }
    if ((e || s(), e instanceof Error)) throw e;
    return e;
  }
  if (n.includes(`application/json`)) {
    let e = await t.json(),
      n = l(e);
    if (n) throw n;
    if (c(e)) throw e;
    return e;
  }
  if (!t.ok) throw Error(await t.text());
  return t;
}
async function ii(e, t) {
  let n = e.getReader(),
    r = { refs: new Map(), plugins: t },
    i = (e) => {
      n.cancel(e).catch(() => {});
    },
    a,
    o = [];
  try {
    let e = await n.read();
    if (e.done) throw Error(`Stream ended before first object`);
    a = Jr(JSON.parse(e.value), r, o);
  } catch (e) {
    throw (i(e), n.releaseLock(), e);
  }
  return (
    (async () => {
      let e = [];
      try {
        for (;;) {
          let t = await n.read();
          if (t.done) return;
          (Jr(JSON.parse(t.value), r, e), Xr(e));
        }
      } catch (e) {
        (i(e), console.error(`Stream processing error:`, e));
      } finally {
        n.releaseLock();
      }
    })(),
    await Yr(o),
    a
  );
}
function Z(e) {
  let t = `/_serverFn/` + e;
  return Object.assign(
    (...e) => {
      let n = m()?.serverFns?.fetch;
      return $r(t, e, n ?? fetch);
    },
    { url: t, serverFnMeta: { id: e }, [ie]: !0 },
  );
}
var Q = e(i(), 1),
  ai = Q.use,
  oi = Q.useLayoutEffect;
function si(e) {
  return p({
    from: e.from,
    strict: e.strict,
    structuralSharing: e.structuralSharing,
    select: (t) => (e.select ? e.select(t.loaderData) : t.loaderData),
  });
}
function ci(e) {
  let { select: t, ...n } = e;
  return p({ ...n, select: (e) => (t ? t(e.loaderDeps) : e.loaderDeps) });
}
function li(e) {
  return p({
    from: e.from,
    shouldThrow: e.shouldThrow,
    structuralSharing: e.structuralSharing,
    strict: e.strict,
    select: (t) => {
      let n = e.strict === !1 ? t.params : t._strictParams;
      return e.select ? e.select(n) : n;
    },
  });
}
function ui(e) {
  return p({
    from: e.from,
    strict: e.strict,
    shouldThrow: e.shouldThrow,
    structuralSharing: e.structuralSharing,
    select: (t) => (e.select ? e.select(t.search) : t.search),
  });
}
function di(e) {
  return p({
    ...e,
    select: (t) => (e.select ? e.select(t.context) : t.context),
  });
}
var fi = t(),
  pi = class extends Kr {
    constructor(e) {
      (super(e),
        (this.useMatch = (e) => p({ ...e, from: this.id })),
        (this.useRouteContext = (e) => di({ ...e, from: this.id })),
        (this.useSearch = (e) => ui({ ...e, from: this.id })),
        (this.useParams = (e) => li({ ...e, from: this.id })),
        (this.useLoaderDeps = (e) => ci({ ...e, from: this.id })),
        (this.useLoaderData = (e) => si({ ...e, from: this.id })),
        (this.useNavigate = () => ne({ from: this.fullPath })),
        (this.Link = Q.forwardRef((e, t) =>
          (0, fi.jsx)(te, { ref: t, from: this.fullPath, ...e }),
        )));
    }
  };
function mi(e) {
  return new pi(e);
}
function hi() {
  return (e) => _i(e);
}
var gi = class extends qr {
  constructor(e) {
    (super(e),
      (this.useMatch = (e) => p({ ...e, from: this.id })),
      (this.useRouteContext = (e) => di({ ...e, from: this.id })),
      (this.useSearch = (e) => ui({ ...e, from: this.id })),
      (this.useParams = (e) => li({ ...e, from: this.id })),
      (this.useLoaderDeps = (e) => ci({ ...e, from: this.id })),
      (this.useLoaderData = (e) => si({ ...e, from: this.id })),
      (this.useNavigate = () => ne({ from: this.fullPath })),
      (this.Link = Q.forwardRef((e, t) =>
        (0, fi.jsx)(te, { ref: t, from: this.fullPath, ...e }),
      )));
  }
};
function _i(e) {
  return new gi(e);
}
function vi(e) {
  return (e) => {
    let t = mi(e);
    return ((t.isRoot = !1), t);
  };
}
function yi(e, t) {
  let n,
    i,
    a,
    o = () => (
      (n ||=
        ((a = void 0),
        e()
          .then((e) => {
            ((n = void 0), (s.preload = void 0), (i = e[t ?? `default`]));
          })
          .catch((e) => {
            ((n = void 0), (a = e));
          }))),
      n
    ),
    s = function (e) {
      if (a) {
        if (r(a) && typeof sessionStorage < `u`) {
          let e = `tanstack_router_reload:${a.message}`;
          if (!sessionStorage.getItem(e))
            throw (
              sessionStorage.setItem(e, `1`),
              window.location.reload(),
              new Promise(() => {})
            );
        }
        throw a;
      }
      if (!i)
        if (ai) ai(o());
        else throw o();
      return Q.createElement(i, e);
    };
  return ((s.preload = o), s);
}
function bi(e) {
  return e !== `__proto__` && e !== `constructor` && e !== `prototype`;
}
function xi(e, t) {
  let n = Object.create(null);
  if (e) for (let t of Object.keys(e)) bi(t) && (n[t] = e[t]);
  if (t && typeof t == `object`)
    for (let e of Object.keys(t)) bi(e) && (n[e] = t[e]);
  return n;
}
function Si(e) {
  if (!e) return Object.create(null);
  let t = Object.create(null);
  for (let n of Object.keys(e)) bi(n) && (t[n] = e[n]);
  return t;
}
var Ci = () => {
    throw Error(
      `createServerOnlyFn() functions can only be called on the server!`,
    );
  },
  $ = (e, t) => {
    let n = t || e || {};
    n.method === void 0 && (n.method = `GET`);
    let r = (e) => $(void 0, { ...n, validator: e, inputValidator: e });
    return Object.assign((e) => $(void 0, { ...n, ...e }), {
      options: n,
      middleware: (e) => {
        let t = [...(n.middleware || [])];
        e.forEach((e) => {
          ae in e
            ? e.options.middleware && t.push(...e.options.middleware)
            : t.push(e);
        });
        let r = $(void 0, { ...n, middleware: t });
        return ((r[ae] = !0), r);
      },
      validator: r,
      inputValidator: r,
      handler: (...e) => {
        let [t, r] = e,
          i = { ...n, extractedFn: t, serverFn: r },
          a = [...(i.middleware || []), Di(i)];
        return (
          (t.method = n.method),
          Object.assign(
            async (e) => {
              let n = await wi(a, `client`, {
                  ...t,
                  ...i,
                  data: e?.data,
                  headers: e?.headers,
                  signal: e?.signal,
                  fetch: e?.fetch,
                  context: Si(),
                }),
                r = l(n.error);
              if (r) throw r;
              if (n.error) throw n.error;
              return n.result;
            },
            {
              ...t,
              method: n.method,
              __executeServer: async (e) => {
                let r = Ci(),
                  i = r.contextAfterGlobalMiddlewares,
                  o = {
                    ...t,
                    data: e.data,
                    method: e.method ?? n.method,
                    serverFnMeta: t.serverFnMeta,
                    context: xi(e.context, i),
                    request: r.request,
                  };
                return await wi(a, `server`, o).then((e) => ({
                  result: e.result,
                  error: e.error,
                  context: e.sendContext,
                }));
              },
            },
          )
        );
      },
    });
  };
async function wi(e, t, n) {
  let r = Ti([...(m()?.functionMiddleware || []), ...e]);
  if (t === `server`) {
    let e = Ci({ throwIfNotFound: !1 });
    e?.executedRequestMiddlewares &&
      (r = r.filter((t) => !e.executedRequestMiddlewares.has(t)));
  }
  let i = async (e) => {
    let n = r.shift();
    if (!n) return e;
    try {
      let r = `validator` in n.options ? n.options.validator : void 0;
      (!r && `inputValidator` in n.options && (r = n.options.inputValidator),
        r && t === `server` && (e.data = await Ei(r, e.data)));
      let o;
      if (
        (t === `client`
          ? `client` in n.options && (o = n.options.client)
          : `server` in n.options && (o = n.options.server),
        o)
      ) {
        let t = async (t = {}) => {
            let n = {
                ...e,
                ...t,
                context: xi(e.context, t.context),
                sendContext: xi(e.sendContext, t.sendContext),
                headers: wr(e.headers, t.headers),
                _callSiteFetch: e._callSiteFetch,
                fetch: e._callSiteFetch ?? t.fetch ?? e.fetch,
                result:
                  t.result === void 0
                    ? t instanceof Response
                      ? t
                      : e.result
                    : t.result,
                error: t.error ?? e.error,
              },
              r = await i(n);
            if (r.error) throw r.error;
            return r;
          },
          n = await o({ ...e, next: t });
        if (a(n)) return { ...e, error: n };
        if (n instanceof Response) return { ...e, result: n };
        if (!n)
          throw Error(
            `User middleware returned undefined. You must call next() or return a result in your middlewares.`,
          );
        return n;
      }
      return i(e);
    } catch (t) {
      return { ...e, error: t };
    }
  };
  return i({
    ...n,
    headers: n.headers || {},
    sendContext: n.sendContext || {},
    context: n.context || Si(),
    _callSiteFetch: n.fetch,
  });
}
function Ti(e, t = 100) {
  let n = new Set(),
    r = [],
    i = (e, a) => {
      if (a > t)
        throw Error(
          `Middleware nesting depth exceeded maximum of ${t}. Check for circular references.`,
        );
      e.forEach((e) => {
        (e.options.middleware && i(e.options.middleware, a + 1),
          n.has(e) || (n.add(e), r.push(e)));
      });
    };
  return (i(e, 0), r);
}
async function Ei(e, t) {
  if (e == null) return {};
  if (`~standard` in e) {
    let n = await e[`~standard`].validate(t);
    if (n.issues) throw Error(JSON.stringify(n.issues, void 0, 2));
    return n.value;
  }
  if (`parse` in e) return e.parse(t);
  if (typeof e == `function`) return e(t);
  throw Error(`Invalid validator type!`);
}
function Di(e) {
  return {
    "~types": void 0,
    options: {
      inputValidator: e.validator ?? e.inputValidator,
      client: async ({ next: t, sendContext: n, fetch: r, ...i }) => {
        let a = { ...i, context: n, fetch: r };
        return t(await e.extractedFn?.(a));
      },
      server: async ({ next: t, ...n }) => {
        let r = await e.serverFn?.(n);
        return t({ ...n, result: r });
      },
    },
  };
}
var Oi = $({ method: `GET` }).handler(
    Z(`9d95c4e82ea31c43297c77d2547894c3354dd89ed6a21b1fb9fcfee96b38b688`),
  ),
  ki = $({ method: `POST` }).handler(
    Z(`5fb3c24fda6ca9bd2d1a58fca7b8148922b76c101347a713d35c8265eef69c05`),
  ),
  Ai = $({ method: `POST` }).handler(
    Z(`8415b7de9f483254f3b464436f22aa64a17ff793f006d671f417717de92d9bd9`),
  ),
  ji = $({ method: `POST` }).handler(
    Z(`bbaae8c85509236351f95ac414667bd53a4e906009eb060eb2641f85528895d1`),
  ),
  Mi = `modulepreload`,
  Ni = function (e) {
    return `/` + e;
  },
  Pi = {},
  Fi = function (e, t, n) {
    let r = Promise.resolve();
    if (t && t.length > 0) {
      let e = document.getElementsByTagName(`link`),
        i = document.querySelector(`meta[property=csp-nonce]`),
        a = i?.nonce || i?.getAttribute(`nonce`);
      function o(e) {
        return Promise.all(
          e.map((e) =>
            Promise.resolve(e).then(
              (e) => ({ status: `fulfilled`, value: e }),
              (e) => ({ status: `rejected`, reason: e }),
            ),
          ),
        );
      }
      function s(e) {
        return import.meta.resolve
          ? import.meta.resolve(e)
          : new URL(e, import.meta.url).href;
      }
      r = o(
        t.map((t) => {
          if (((t = Ni(t, n)), (t = s(t)), t in Pi)) return;
          Pi[t] = !0;
          let r = t.endsWith(`.css`);
          for (let n = e.length - 1; n >= 0; n--) {
            let i = e[n];
            if (i.href === t && (!r || i.rel === `stylesheet`)) return;
          }
          let i = document.createElement(`link`);
          if (
            ((i.rel = r ? `stylesheet` : Mi),
            r || (i.as = `script`),
            (i.crossOrigin = ``),
            (i.href = t),
            a && i.setAttribute(`nonce`, a),
            document.head.appendChild(i),
            r)
          )
            return new Promise((e, n) => {
              (i.addEventListener(`load`, e),
                i.addEventListener(`error`, () =>
                  n(Error(`Unable to preload CSS for ${t}`)),
                ));
            });
        }),
      );
    }
    function i(e) {
      let t = new Event(`vite:preloadError`, { cancelable: !0 });
      if (((t.payload = e), window.dispatchEvent(t), !t.defaultPrevented))
        throw e;
    }
    return r.then((t) => {
      for (let e of t || []) e.status === `rejected` && i(e.reason);
      return e().catch(i);
    });
  };
export {
  ji as a,
  hi as c,
  Z as d,
  ie as f,
  Ai as i,
  ai as l,
  Oi as n,
  yi as o,
  ki as r,
  vi as s,
  Fi as t,
  oi as u,
};
