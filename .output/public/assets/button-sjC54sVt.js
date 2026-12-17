import { r as e, t } from "./jsx-runtime-BkSabwWG.js";
import {
  C as n,
  N as r,
  S as i,
  T as a,
  _ as o,
  b as s,
  i as c,
  r as l,
  t as u,
} from "./matchContext-N8S3KqoB.js";
var d = `Error preloading route! ☝️`,
  f = e(r(), 1),
  p = t();
function m(...e) {
  let t = f.useRef(e),
    n = t.current;
  return (
    e.forEach((e, t) => {
      s(n[t], e, !1, !0) || (n[t] = e);
    }),
    t.current
  );
}
function h(e, t) {
  e.preloadRoute(t).catch((e) => {
    (console.warn(e), console.warn(d));
  });
}
function g(e, t) {
  let r = typeof e == `string` && n(e);
  if (r) return t.has(r) ? e : null;
}
function ee(e, t, n, r) {
  let i = o(e.pathname, r),
    a = o(t.pathname, r);
  return (n?.exact
    ? i !== a
    : !(i.startsWith(a) && (i.length === a.length || i[a.length] === `/`))) ||
    ((n?.includeSearch ?? !0) &&
      !s(e.search, t.search, !n?.exact, n?.explicitUndefined))
    ? !1
    : !n?.includeHash || e.hash === t.hash;
}
function te(e, t, r) {
  let i = c(),
    a = f.useRef(null),
    o = f.useCallback(
      (e) => {
        if (((a.current = e), typeof t == `function`)) return t(e);
        t && (t.current = e);
      },
      [t],
    ),
    {
      activeOptions: s,
      to: d,
      preload: p,
      preloadDelay: te,
      disabled: _,
      target: v,
      onClick: y,
      onBlur: ae,
      onFocus: S,
      onMouseEnter: oe,
      onMouseLeave: C,
      onTouchStart: w,
    } = e,
    [T, E, D] = m(e.search, e.params, s),
    O = f.useContext(l),
    k = ((i.stores._linkScopes ??= {})[O] ??= u(i, O)),
    [A, j, se] = f.useMemo(() => {
      let t = g(d, i.protocolAllowlist);
      if (t !== void 0) {
        let n = [t ?? void 0];
        return [e, () => n];
      }
      let r = { ...e },
        a,
        o,
        s,
        c = () => {
          let e = k[0]();
          if (e !== a) {
            r._fromLocation = e;
            let t = i.buildLocation(r),
              s = ie(t, i, _),
              c = _ || (s && !n(s)) ? ee(e, t, D, i.basepath) : void 0;
            ((!o || o[0] !== s || o[1] !== c) && (o = [s, c]), (a = e));
          }
          return o;
        };
      return [
        r,
        c,
        D?.includeHash &&
          (() => {
            let e = c();
            return e[1] ? (s ??= [e[0], !1]) : e;
          }),
      ];
    }, [
      i,
      k,
      e.from,
      e.hash,
      e.href,
      d,
      T,
      E,
      e.state,
      e.mask,
      e.unsafeRelative,
      D,
      _,
    ]),
    [M, N] = f.useSyncExternalStore(k[1], j, se || j),
    P = N === void 0 && M,
    F = _ || M === void 0,
    I = f.useRef(!1),
    L = e.reloadDocument || P || F ? !1 : (p ?? i.options.defaultPreload),
    R = te ?? i.options.defaultPreloadDelay ?? 0,
    z = f.useCallback(
      (e) => {
        let t = e?.isIntersecting;
        if (!(t ?? L === `intent`)) {
          t === !1 && b(a);
          return;
        }
        if (!R) {
          h(i, A);
          return;
        }
        a.t ??= setTimeout(() => {
          ((a.t = void 0), h(i, A));
        }, R);
      },
      [i, A, a, L, R],
    );
  f.useEffect(() => {
    if (!L) return;
    L === `render` && !I.current && ((I.current = !0), h(i, A));
    let e = !0,
      t;
    return (
      L === `viewport` &&
        a.current &&
        typeof IntersectionObserver == `function` &&
        ((t = new IntersectionObserver(
          (t) => {
            e && z(t.pop());
          },
          { rootMargin: `100px` },
        )),
        t.observe(a.current)),
      () => {
        ((e = !1), t?.disconnect(), b(a));
      }
    );
  }, [i, A, L, z, a]);
  let B = ne(e, r);
  if (((B.ref = t ? o : a), P)) return ((B.href = P), B);
  let V = (t) => {
      let n = v ?? t.currentTarget.getAttribute(`target`);
      !F &&
        !(t.metaKey || t.altKey || t.ctrlKey || t.shiftKey) &&
        !t.defaultPrevented &&
        (!n || n === `_self`) &&
        t.button === 0 &&
        (t.preventDefault(),
        b(a),
        i.navigate({ ...e, _fromLocation: A._fromLocation }));
    },
    H = () => {
      L === `intent` && h(i, A);
    },
    ce = () => {
      L === `intent` && b(a);
    };
  return (
    (B.onClick = x(y, V)),
    (B.onBlur = x(ae, ce)),
    (B.onFocus = x(S, z)),
    (B.onMouseEnter = x(oe, z)),
    (B.onMouseLeave = x(C, ce)),
    (B.onTouchStart = x(w, H)),
    re(B, e, N, M, F, r)
  );
}
var _ = {},
  v = { className: `active` },
  y = new Set([
    `to`,
    `params`,
    `search`,
    `hash`,
    `state`,
    `mask`,
    `from`,
    `unsafeRelative`,
    `reloadDocument`,
    `preload`,
    `preloadDelay`,
    `preloadIntentProximity`,
    `hashScrollIntoView`,
    `replace`,
    `startTransition`,
    `resetScroll`,
    `viewTransition`,
    `ignoreBlocker`,
    `activeProps`,
    `inactiveProps`,
    `activeOptions`,
    `_asChild`,
  ]);
function ne(e, t) {
  let n = {};
  for (let r in e)
    y.has(r) ||
      (r === `type` && t !== void 0) ||
      (r === `disabled` && t === `a`) ||
      (n[r] = e[r]);
  return n;
}
function re(e, t, n, r, a, o) {
  let {
      activeProps: s,
      inactiveProps: c,
      className: l,
      style: u,
      target: d,
    } = t,
    f = i(n ? s : c, {}) ?? (n ? v : _);
  (Object.assign(e, f),
    (e.href = r),
    o !== `a` && (e.disabled = a),
    (e.target = d));
  let p = f.style;
  (u || p) && (e.style = u && p ? { ...u, ...p } : u || p);
  let m = f.className;
  return (
    (l || m) && (e.className = l ? (m ? `${l} ${m}` : l) : m),
    a && ((e.role = `link`), (e[`aria-disabled`] = !0)),
    n && ((e[`data-status`] = `active`), (e[`aria-current`] = `page`)),
    e
  );
}
var b = (e) => {
    (clearTimeout(e.t), (e.t = void 0));
  },
  x = (e, t) =>
    e ? (n) => n.defaultPrevented || (e(n), n.defaultPrevented || t(n)) : t;
function ie(e, t, n) {
  if (n) return;
  let r = e.maskedLocation ?? e,
    i = r.external ? r.publicHref : t.history.createHref(r.publicHref) || `/`;
  if (!((r.external || i !== r.publicHref) && a(i, t.protocolAllowlist)))
    return i;
}
var ae = f.memo(
  f.forwardRef((e, t) => {
    let n = e._asChild || `a`,
      r = te(e, t, n),
      i =
        typeof e.children == `function`
          ? e.children({ isActive: r[`data-status`] === `active` })
          : e.children;
    return f.createElement(n, r, i);
  }),
  S,
);
function S(e, t) {
  let n = 0;
  for (let r in t)
    if ((n++, e[r] !== t[r] && (!y.has(r) || !s(e[r], t[r], !1, !0))))
      return !1;
  for (let t in e) n--;
  return n === 0;
}
var oe = Object.defineProperty,
  C = (e, t) => oe(e, `name`, { value: t, configurable: !0 });
function w(e, t) {
  if (typeof e == `function`) return e(t);
  e != null && (e.current = t);
}
C(w, `setRef`);
function T(...e) {
  return (t) => {
    let n = !1,
      r = e.map((e) => {
        let r = w(e, t);
        return (!n && typeof r == `function` && (n = !0), r);
      });
    if (n)
      return () => {
        for (let t = 0; t < r.length; t++) {
          let n = r[t];
          typeof n == `function` ? n() : w(e[t], null);
        }
      };
  };
}
C(T, `composeRefs`);
function E(...e) {
  return f.useCallback(T(...e), e);
}
C(E, `useComposedRefs`);
var D = Object.defineProperty,
  O = (e, t) => D(e, `name`, { value: t, configurable: !0 });
function k(e) {
  let t = f.forwardRef((t, n) => {
    let { children: r, ...i } = t,
      a = null,
      o = !1,
      s = [];
    (L(r) && typeof V == `function` && (r = V(r._payload)),
      f.Children.forEach(r, (e) => {
        if (F(e)) {
          o = !0;
          let t = e,
            n = `child` in t.props ? t.props.child : t.props.children;
          (L(n) && typeof V == `function` && (n = V(n._payload)),
            (a = M(t, n)),
            s.push(a?.props?.children));
        } else s.push(e);
      }),
      a
        ? (a = f.cloneElement(a, void 0, s))
        : !o && f.Children.count(r) === 1 && f.isValidElement(r) && (a = r));
    let c = a ? P(a) : void 0,
      l = E(n, c);
    if (!a) {
      if (r || r === 0) throw Error(o ? B(e) : z(e));
      return r;
    }
    let u = N(i, a.props ?? {});
    return (a.type !== f.Fragment && (u.ref = n ? l : c), f.cloneElement(a, u));
  });
  return ((t.displayName = `${e}.Slot`), t);
}
O(k, `createSlot`);
var A = k(`Slot`),
  j = Symbol.for(`radix.slottable`);
function se(e) {
  let t = O(
    (e) => (`child` in e ? e.children(e.child) : e.children),
    `Slottable`,
  );
  return ((t.displayName = `${e}.Slottable`), (t.__radixId = j), t);
}
O(se, `createSlottable`);
var M = O((e, t) => {
  if (`child` in e.props) {
    let t = e.props.child;
    return f.isValidElement(t)
      ? f.cloneElement(t, void 0, e.props.children(t.props.children))
      : null;
  }
  return f.isValidElement(t) ? t : null;
}, `getSlottableElementFromSlottable`);
function N(e, t) {
  let n = { ...t };
  for (let r in t) {
    let i = e[r],
      a = t[r];
    /^on[A-Z]/.test(r)
      ? i && a
        ? (n[r] = (...e) => {
            let t = a(...e);
            return (i(...e), t);
          })
        : i && (n[r] = i)
      : r === `style`
        ? (n[r] = { ...i, ...a })
        : r === `className` && (n[r] = [i, a].filter(Boolean).join(` `));
  }
  return { ...e, ...n };
}
O(N, `mergeProps`);
function P(e) {
  let t = Object.getOwnPropertyDescriptor(e.props, `ref`)?.get,
    n = t && `isReactWarning` in t && t.isReactWarning;
  return n
    ? e.ref
    : ((t = Object.getOwnPropertyDescriptor(e, `ref`)?.get),
      (n = t && `isReactWarning` in t && t.isReactWarning),
      n ? e.props.ref : e.props.ref || e.ref);
}
O(P, `getElementRef`);
function F(e) {
  return (
    f.isValidElement(e) &&
    typeof e.type == `function` &&
    `__radixId` in e.type &&
    e.type.__radixId === j
  );
}
O(F, `isSlottable`);
var I = Symbol.for(`react.lazy`);
function L(e) {
  return (
    typeof e == `object` &&
    !!e &&
    `$$typeof` in e &&
    e.$$typeof === I &&
    `_payload` in e &&
    R(e._payload)
  );
}
O(L, `isLazyComponent`);
function R(e) {
  return typeof e == `object` && !!e && `then` in e;
}
O(R, `isPromiseLike`);
var z = O(
    (e) =>
      `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`,
    `createSlotError`,
  ),
  B = O(
    (e) =>
      `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`,
    `createSlottableError`,
  ),
  V = f.use;
function H(e) {
  var t,
    n,
    r = ``;
  if (typeof e == `string` || typeof e == `number`) r += e;
  else if (typeof e == `object`)
    if (Array.isArray(e)) {
      var i = e.length;
      for (t = 0; t < i; t++)
        e[t] && (n = H(e[t])) && (r && (r += ` `), (r += n));
    } else for (n in e) e[n] && (r && (r += ` `), (r += n));
  return r;
}
function ce() {
  for (var e, t, n = 0, r = ``, i = arguments.length; n < i; n++)
    (e = arguments[n]) && (t = H(e)) && (r && (r += ` `), (r += t));
  return r;
}
var le = (e) => (typeof e == `boolean` ? `${e}` : e === 0 ? `0` : e),
  ue = ce,
  de = (e, t) => (n) => {
    if (t?.variants == null) return ue(e, n?.class, n?.className);
    let { variants: r, defaultVariants: i } = t,
      a = Object.keys(r).map((e) => {
        let t = n?.[e],
          a = i?.[e];
        if (t === null) return null;
        let o = le(t) || le(a);
        return r[e][o];
      }),
      o =
        n &&
        Object.entries(n).reduce((e, t) => {
          let [n, r] = t;
          return (r === void 0 || (e[n] = r), e);
        }, {});
    return ue(
      e,
      a,
      t?.compoundVariants?.reduce((e, t) => {
        let { class: n, className: r, ...a } = t;
        return Object.entries(a).every((e) => {
          let [t, n] = e;
          return Array.isArray(n)
            ? n.includes({ ...i, ...o }[t])
            : { ...i, ...o }[t] === n;
        })
          ? [...e, n, r]
          : e;
      }, []),
      n?.class,
      n?.className,
    );
  },
  fe = (e, t) => {
    let n = Array(e.length + t.length);
    for (let t = 0; t < e.length; t++) n[t] = e[t];
    for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
    return n;
  },
  pe = (e, t) => ({ classGroupId: e, validator: t }),
  me = (e = new Map(), t = null, n) => ({
    nextPart: e,
    validators: t,
    classGroupId: n,
  }),
  he = `-`,
  ge = [],
  _e = `arbitrary..`,
  ve = (e) => {
    let t = xe(e),
      { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
    return {
      getClassGroupId: (e) => {
        if (e.startsWith(`[`) && e.endsWith(`]`)) return be(e);
        let n = e.split(he);
        return ye(n, +(n[0] === `` && n.length > 1), t);
      },
      getConflictingClassGroupIds: (e, t) => {
        if (t) {
          let t = r[e],
            i = n[e];
          return t ? (i ? fe(i, t) : t) : i || ge;
        }
        return n[e] || ge;
      },
    };
  },
  ye = (e, t, n) => {
    if (e.length - t === 0) return n.classGroupId;
    let r = e[t],
      i = n.nextPart.get(r);
    if (i) {
      let n = ye(e, t + 1, i);
      if (n) return n;
    }
    let a = n.validators;
    if (a === null) return;
    let o = t === 0 ? e.join(he) : e.slice(t).join(he),
      s = a.length;
    for (let e = 0; e < s; e++) {
      let t = a[e];
      if (t.validator(o)) return t.classGroupId;
    }
  },
  be = (e) =>
    e.slice(1, -1).indexOf(`:`) === -1
      ? void 0
      : (() => {
          let t = e.slice(1, -1),
            n = t.indexOf(`:`),
            r = t.slice(0, n);
          return r ? _e + r : void 0;
        })(),
  xe = (e) => {
    let { theme: t, classGroups: n } = e;
    return Se(n, t);
  },
  Se = (e, t) => {
    let n = me();
    for (let r in e) {
      let i = e[r];
      Ce(i, n, r, t);
    }
    return n;
  },
  Ce = (e, t, n, r) => {
    let i = e.length;
    for (let a = 0; a < i; a++) {
      let i = e[a];
      we(i, t, n, r);
    }
  },
  we = (e, t, n, r) => {
    if (typeof e == `string`) {
      Te(e, t, n);
      return;
    }
    if (typeof e == `function`) {
      Ee(e, t, n, r);
      return;
    }
    De(e, t, n, r);
  },
  Te = (e, t, n) => {
    let r = e === `` ? t : Oe(t, e);
    r.classGroupId = n;
  },
  Ee = (e, t, n, r) => {
    if (ke(e)) {
      Ce(e(r), t, n, r);
      return;
    }
    (t.validators === null && (t.validators = []), t.validators.push(pe(n, e)));
  },
  De = (e, t, n, r) => {
    let i = Object.entries(e),
      a = i.length;
    for (let e = 0; e < a; e++) {
      let [a, o] = i[e];
      Ce(o, Oe(t, a), n, r);
    }
  },
  Oe = (e, t) => {
    let n = e,
      r = t.split(he),
      i = r.length;
    for (let e = 0; e < i; e++) {
      let t = r[e],
        i = n.nextPart.get(t);
      (i || ((i = me()), n.nextPart.set(t, i)), (n = i));
    }
    return n;
  },
  ke = (e) => `isThemeGetter` in e && e.isThemeGetter === !0,
  Ae = (e) => {
    if (e < 1) return { get: () => void 0, set: () => {} };
    let t = 0,
      n = Object.create(null),
      r = Object.create(null),
      i = (i, a) => {
        ((n[i] = a),
          t++,
          t > e && ((t = 0), (r = n), (n = Object.create(null))));
      };
    return {
      get(e) {
        let t = n[e];
        if (t !== void 0) return t;
        if ((t = r[e]) !== void 0) return (i(e, t), t);
      },
      set(e, t) {
        e in n ? (n[e] = t) : i(e, t);
      },
    };
  },
  je = `!`,
  Me = `:`,
  Ne = [],
  Pe = (e, t, n, r, i) => ({
    modifiers: e,
    hasImportantModifier: t,
    baseClassName: n,
    maybePostfixModifierPosition: r,
    isExternal: i,
  }),
  Fe = (e) => {
    let { prefix: t, experimentalParseClassName: n } = e,
      r = (e) => {
        let t = [],
          n = 0,
          r = 0,
          i = 0,
          a,
          o = e.length;
        for (let s = 0; s < o; s++) {
          let o = e[s];
          if (n === 0 && r === 0) {
            if (o === Me) {
              (t.push(e.slice(i, s)), (i = s + 1));
              continue;
            }
            if (o === `/`) {
              a = s;
              continue;
            }
          }
          o === `[`
            ? n++
            : o === `]`
              ? n--
              : o === `(`
                ? r++
                : o === `)` && r--;
        }
        let s = t.length === 0 ? e : e.slice(i),
          c = s,
          l = !1;
        s.endsWith(je)
          ? ((c = s.slice(0, -1)), (l = !0))
          : s.startsWith(je) && ((c = s.slice(1)), (l = !0));
        let u = a && a > i ? a - i : void 0;
        return Pe(t, l, c, u);
      };
    if (t) {
      let e = t + Me,
        n = r;
      r = (t) =>
        t.startsWith(e) ? n(t.slice(e.length)) : Pe(Ne, !1, t, void 0, !0);
    }
    if (n) {
      let e = r;
      r = (t) => n({ className: t, parseClassName: e });
    }
    return r;
  },
  Ie = (e) => {
    let t = new Map();
    return (
      e.orderSensitiveModifiers.forEach((e, n) => {
        t.set(e, 1e6 + n);
      }),
      (e) => {
        let n = [],
          r = [];
        for (let i = 0; i < e.length; i++) {
          let a = e[i],
            o = a[0] === `[`,
            s = t.has(a);
          o || s
            ? (r.length > 0 && (r.sort(), n.push(...r), (r = [])), n.push(a))
            : r.push(a);
        }
        return (r.length > 0 && (r.sort(), n.push(...r)), n);
      }
    );
  },
  Le = (e) => ({
    cache: Ae(e.cacheSize),
    parseClassName: Fe(e),
    sortModifiers: Ie(e),
    postfixLookupClassGroupIds: Re(e),
    ...ve(e),
  }),
  Re = (e) => {
    let t = Object.create(null),
      n = e.postfixLookupClassGroups;
    if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
    return t;
  },
  ze = /\s+/,
  Be = (e, t) => {
    let {
        parseClassName: n,
        getClassGroupId: r,
        getConflictingClassGroupIds: i,
        sortModifiers: a,
        postfixLookupClassGroupIds: o,
      } = t,
      s = [],
      c = e.trim().split(ze),
      l = ``;
    for (let e = c.length - 1; e >= 0; --e) {
      let t = c[e],
        {
          isExternal: u,
          modifiers: d,
          hasImportantModifier: f,
          baseClassName: p,
          maybePostfixModifierPosition: m,
        } = n(t);
      if (u) {
        l = t + (l.length > 0 ? ` ` + l : l);
        continue;
      }
      let h = !!m,
        g;
      if (h) {
        g = r(p.substring(0, m));
        let e = g && o[g] ? r(p) : void 0;
        e && e !== g && ((g = e), (h = !1));
      } else g = r(p);
      if (!g) {
        if (!h) {
          l = t + (l.length > 0 ? ` ` + l : l);
          continue;
        }
        if (((g = r(p)), !g)) {
          l = t + (l.length > 0 ? ` ` + l : l);
          continue;
        }
        h = !1;
      }
      let ee = d.length === 0 ? `` : d.length === 1 ? d[0] : a(d).join(`:`),
        te = f ? ee + je : ee,
        _ = te + g;
      if (s.indexOf(_) > -1) continue;
      s.push(_);
      let v = i(g, h);
      for (let e = 0; e < v.length; ++e) {
        let t = v[e];
        s.push(te + t);
      }
      l = t + (l.length > 0 ? ` ` + l : l);
    }
    return l;
  },
  Ve = (...e) => {
    let t = 0,
      n,
      r,
      i = ``;
    for (; t < e.length;)
      (n = e[t++]) && (r = He(n)) && (i && (i += ` `), (i += r));
    return i;
  },
  He = (e) => {
    if (typeof e == `string`) return e;
    let t,
      n = ``;
    for (let r = 0; r < e.length; r++)
      e[r] && (t = He(e[r])) && (n && (n += ` `), (n += t));
    return n;
  },
  Ue = (e, ...t) => {
    let n,
      r,
      i,
      a,
      o = (o) => (
        (n = Le(t.reduce((e, t) => t(e), e()))),
        (r = n.cache.get),
        (i = n.cache.set),
        (a = s),
        s(o)
      ),
      s = (e) => {
        let t = r(e);
        if (t) return t;
        let a = Be(e, n);
        return (i(e, a), a);
      };
    return ((a = o), (...e) => a(Ve(...e)));
  },
  We = [],
  U = (e) => {
    let t = (t) => t[e] || We;
    return ((t.isThemeGetter = !0), t);
  },
  Ge = /^\[(?:(\w[\w-]*):)?(.+)\]$/i,
  Ke = /^\((?:(\w[\w-]*):)?(.+)\)$/i,
  qe = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,
  Je = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
  Ye =
    /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
  Xe = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/,
  Ze = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
  Qe =
    /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
  W = (e) => qe.test(e),
  G = (e) => !!e && !Number.isNaN(Number(e)),
  K = (e) => !!e && Number.isInteger(Number(e)),
  $e = (e) => e.endsWith(`%`) && G(e.slice(0, -1)),
  q = (e) => Je.test(e),
  et = () => !0,
  tt = (e) => Ye.test(e) && !Xe.test(e),
  nt = () => !1,
  rt = (e) => Ze.test(e),
  it = (e) => Qe.test(e),
  at = (e) => !J(e) && !X(e),
  ot = (e) =>
    e.startsWith(`@container`) &&
    ((e[10] === `/` && e[11] !== void 0) ||
      (e[11] === `s` && e[16] !== void 0 && e.startsWith(`-size/`, 10)) ||
      (e[11] === `n` && e[18] !== void 0 && e.startsWith(`-normal/`, 10))),
  st = (e) => Q(e, St, nt),
  J = (e) => Ge.test(e),
  Y = (e) => Q(e, Ct, tt),
  ct = (e) => Q(e, wt, G),
  lt = (e) => Q(e, Et, et),
  ut = (e) => Q(e, Tt, nt),
  dt = (e) => Q(e, bt, nt),
  ft = (e) => Q(e, xt, it),
  pt = (e) => Q(e, Dt, rt),
  X = (e) => Ke.test(e),
  Z = (e) => $(e, Ct),
  mt = (e) => $(e, Tt),
  ht = (e) => $(e, bt),
  gt = (e) => $(e, St),
  _t = (e) => $(e, xt),
  vt = (e) => $(e, Dt, !0),
  yt = (e) => $(e, Et, !0),
  Q = (e, t, n) => {
    let r = Ge.exec(e);
    return r ? (r[1] ? t(r[1]) : n(r[2])) : !1;
  },
  $ = (e, t, n = !1) => {
    let r = Ke.exec(e);
    return r ? (r[1] ? t(r[1]) : n) : !1;
  },
  bt = (e) => e === `position` || e === `percentage`,
  xt = (e) => e === `image` || e === `url`,
  St = (e) => e === `length` || e === `size` || e === `bg-size`,
  Ct = (e) => e === `length`,
  wt = (e) => e === `number`,
  Tt = (e) => e === `family-name`,
  Et = (e) => e === `number` || e === `weight`,
  Dt = (e) => e === `shadow`,
  Ot = Ue(() => {
    let e = U(`color`),
      t = U(`font`),
      n = U(`text`),
      r = U(`font-weight`),
      i = U(`tracking`),
      a = U(`leading`),
      o = U(`breakpoint`),
      s = U(`container`),
      c = U(`spacing`),
      l = U(`radius`),
      u = U(`shadow`),
      d = U(`inset-shadow`),
      f = U(`text-shadow`),
      p = U(`drop-shadow`),
      m = U(`blur`),
      h = U(`perspective`),
      g = U(`aspect`),
      ee = U(`ease`),
      te = U(`animate`),
      _ = () => [
        `auto`,
        `avoid`,
        `all`,
        `avoid-page`,
        `page`,
        `left`,
        `right`,
        `column`,
      ],
      v = () => [
        `center`,
        `top`,
        `bottom`,
        `left`,
        `right`,
        `top-left`,
        `left-top`,
        `top-right`,
        `right-top`,
        `bottom-right`,
        `right-bottom`,
        `bottom-left`,
        `left-bottom`,
      ],
      y = () => [...v(), X, J],
      ne = () => [`auto`, `hidden`, `clip`, `visible`, `scroll`],
      re = () => [`auto`, `contain`, `none`],
      b = () => [X, J, c],
      x = () => [W, `full`, `auto`, ...b()],
      ie = () => [K, `none`, `subgrid`, X, J],
      ae = () => [`auto`, { span: [`full`, K, X, J] }, K, X, J],
      S = () => [K, `auto`, X, J],
      oe = () => [`auto`, `min`, `max`, `fr`, X, J],
      C = () => [
        `start`,
        `end`,
        `center`,
        `between`,
        `around`,
        `evenly`,
        `stretch`,
        `baseline`,
        `center-safe`,
        `end-safe`,
      ],
      w = () => [
        `start`,
        `end`,
        `center`,
        `stretch`,
        `center-safe`,
        `end-safe`,
      ],
      T = () => [`auto`, ...b()],
      E = () => [
        W,
        `auto`,
        `full`,
        `dvw`,
        `dvh`,
        `lvw`,
        `lvh`,
        `svw`,
        `svh`,
        `min`,
        `max`,
        `fit`,
        ...b(),
      ],
      D = () => [
        W,
        `screen`,
        `full`,
        `dvw`,
        `lvw`,
        `svw`,
        `min`,
        `max`,
        `fit`,
        ...b(),
      ],
      O = () => [
        W,
        `screen`,
        `full`,
        `lh`,
        `dvh`,
        `lvh`,
        `svh`,
        `min`,
        `max`,
        `fit`,
        ...b(),
      ],
      k = () => [e, X, J],
      A = () => [...v(), ht, dt, { position: [X, J] }],
      j = () => [`no-repeat`, { repeat: [``, `x`, `y`, `space`, `round`] }],
      se = () => [`auto`, `cover`, `contain`, gt, st, { size: [X, J] }],
      M = () => [$e, Z, Y],
      N = () => [``, `none`, `full`, l, X, J],
      P = () => [``, G, Z, Y],
      F = () => [`solid`, `dashed`, `dotted`, `double`],
      I = () => [
        `normal`,
        `multiply`,
        `screen`,
        `overlay`,
        `darken`,
        `lighten`,
        `color-dodge`,
        `color-burn`,
        `hard-light`,
        `soft-light`,
        `difference`,
        `exclusion`,
        `hue`,
        `saturation`,
        `color`,
        `luminosity`,
      ],
      L = () => [G, $e, ht, dt],
      R = () => [``, `none`, m, X, J],
      z = () => [`none`, G, X, J],
      B = () => [`none`, G, X, J],
      V = () => [G, X, J],
      H = () => [W, `full`, ...b()];
    return {
      cacheSize: 500,
      theme: {
        animate: [`spin`, `ping`, `pulse`, `bounce`],
        aspect: [`video`],
        blur: [q],
        breakpoint: [q],
        color: [et],
        container: [q],
        "drop-shadow": [q],
        ease: [`in`, `out`, `in-out`],
        font: [at],
        "font-weight": [
          `thin`,
          `extralight`,
          `light`,
          `normal`,
          `medium`,
          `semibold`,
          `bold`,
          `extrabold`,
          `black`,
        ],
        "inset-shadow": [q],
        leading: [`none`, `tight`, `snug`, `normal`, `relaxed`, `loose`],
        perspective: [
          `dramatic`,
          `near`,
          `normal`,
          `midrange`,
          `distant`,
          `none`,
        ],
        radius: [q],
        shadow: [q],
        spacing: [`px`, G],
        text: [q],
        "text-shadow": [q],
        tracking: [`tighter`, `tight`, `normal`, `wide`, `wider`, `widest`],
      },
      classGroups: {
        aspect: [{ aspect: [`auto`, `square`, W, J, X, g] }],
        container: [`container`],
        "container-type": [{ "@container": [``, `normal`, `size`, X, J] }],
        "container-named": [ot],
        columns: [{ columns: [G, J, X, s] }],
        "break-after": [{ "break-after": _() }],
        "break-before": [{ "break-before": _() }],
        "break-inside": [
          { "break-inside": [`auto`, `avoid`, `avoid-page`, `avoid-column`] },
        ],
        "box-decoration": [{ "box-decoration": [`slice`, `clone`] }],
        box: [{ box: [`border`, `content`] }],
        display: [
          `block`,
          `inline-block`,
          `inline`,
          `flex`,
          `inline-flex`,
          `table`,
          `inline-table`,
          `table-caption`,
          `table-cell`,
          `table-column`,
          `table-column-group`,
          `table-footer-group`,
          `table-header-group`,
          `table-row-group`,
          `table-row`,
          `flow-root`,
          `grid`,
          `inline-grid`,
          `contents`,
          `list-item`,
          `hidden`,
        ],
        sr: [`sr-only`, `not-sr-only`],
        float: [{ float: [`right`, `left`, `none`, `start`, `end`] }],
        clear: [{ clear: [`left`, `right`, `both`, `none`, `start`, `end`] }],
        isolation: [`isolate`, `isolation-auto`],
        "object-fit": [
          { object: [`contain`, `cover`, `fill`, `none`, `scale-down`] },
        ],
        "object-position": [{ object: y() }],
        overflow: [{ overflow: ne() }],
        "overflow-x": [{ "overflow-x": ne() }],
        "overflow-y": [{ "overflow-y": ne() }],
        overscroll: [{ overscroll: re() }],
        "overscroll-x": [{ "overscroll-x": re() }],
        "overscroll-y": [{ "overscroll-y": re() }],
        position: [`static`, `fixed`, `absolute`, `relative`, `sticky`],
        inset: [{ inset: x() }],
        "inset-x": [{ "inset-x": x() }],
        "inset-y": [{ "inset-y": x() }],
        start: [{ "inset-s": x(), start: x() }],
        end: [{ "inset-e": x(), end: x() }],
        "inset-bs": [{ "inset-bs": x() }],
        "inset-be": [{ "inset-be": x() }],
        top: [{ top: x() }],
        right: [{ right: x() }],
        bottom: [{ bottom: x() }],
        left: [{ left: x() }],
        visibility: [`visible`, `invisible`, `collapse`],
        z: [{ z: [K, `auto`, X, J] }],
        basis: [{ basis: [W, `full`, `auto`, s, ...b()] }],
        "flex-direction": [
          { flex: [`row`, `row-reverse`, `col`, `col-reverse`] },
        ],
        "flex-wrap": [{ flex: [`nowrap`, `wrap`, `wrap-reverse`] }],
        flex: [{ flex: [G, W, `auto`, `initial`, `none`, J] }],
        grow: [{ grow: [``, G, X, J] }],
        shrink: [{ shrink: [``, G, X, J] }],
        order: [{ order: [K, `first`, `last`, `none`, X, J] }],
        "grid-cols": [{ "grid-cols": ie() }],
        "col-start-end": [{ col: ae() }],
        "col-start": [{ "col-start": S() }],
        "col-end": [{ "col-end": S() }],
        "grid-rows": [{ "grid-rows": ie() }],
        "row-start-end": [{ row: ae() }],
        "row-start": [{ "row-start": S() }],
        "row-end": [{ "row-end": S() }],
        "grid-flow": [
          { "grid-flow": [`row`, `col`, `dense`, `row-dense`, `col-dense`] },
        ],
        "auto-cols": [{ "auto-cols": oe() }],
        "auto-rows": [{ "auto-rows": oe() }],
        gap: [{ gap: b() }],
        "gap-x": [{ "gap-x": b() }],
        "gap-y": [{ "gap-y": b() }],
        "justify-content": [{ justify: [...C(), `normal`] }],
        "justify-items": [{ "justify-items": [...w(), `normal`] }],
        "justify-self": [{ "justify-self": [`auto`, ...w()] }],
        "align-content": [{ content: [`normal`, ...C()] }],
        "align-items": [{ items: [...w(), { baseline: [``, `last`] }] }],
        "align-self": [{ self: [`auto`, ...w(), { baseline: [``, `last`] }] }],
        "place-content": [{ "place-content": C() }],
        "place-items": [{ "place-items": [...w(), `baseline`] }],
        "place-self": [{ "place-self": [`auto`, ...w()] }],
        p: [{ p: b() }],
        px: [{ px: b() }],
        py: [{ py: b() }],
        ps: [{ ps: b() }],
        pe: [{ pe: b() }],
        pbs: [{ pbs: b() }],
        pbe: [{ pbe: b() }],
        pt: [{ pt: b() }],
        pr: [{ pr: b() }],
        pb: [{ pb: b() }],
        pl: [{ pl: b() }],
        m: [{ m: T() }],
        mx: [{ mx: T() }],
        my: [{ my: T() }],
        ms: [{ ms: T() }],
        me: [{ me: T() }],
        mbs: [{ mbs: T() }],
        mbe: [{ mbe: T() }],
        mt: [{ mt: T() }],
        mr: [{ mr: T() }],
        mb: [{ mb: T() }],
        ml: [{ ml: T() }],
        "space-x": [{ "space-x": b() }],
        "space-x-reverse": [`space-x-reverse`],
        "space-y": [{ "space-y": b() }],
        "space-y-reverse": [`space-y-reverse`],
        size: [{ size: E() }],
        "inline-size": [{ inline: [`auto`, ...D()] }],
        "min-inline-size": [{ "min-inline": [`auto`, ...D()] }],
        "max-inline-size": [{ "max-inline": [`none`, ...D()] }],
        "block-size": [{ block: [`auto`, ...O()] }],
        "min-block-size": [{ "min-block": [`auto`, ...O()] }],
        "max-block-size": [{ "max-block": [`none`, ...O()] }],
        w: [{ w: [s, `screen`, ...E()] }],
        "min-w": [{ "min-w": [s, `screen`, `none`, ...E()] }],
        "max-w": [
          { "max-w": [s, `screen`, `none`, `prose`, { screen: [o] }, ...E()] },
        ],
        h: [{ h: [`screen`, `lh`, ...E()] }],
        "min-h": [{ "min-h": [`screen`, `lh`, `none`, ...E()] }],
        "max-h": [{ "max-h": [`screen`, `lh`, ...E()] }],
        "font-size": [{ text: [`base`, n, Z, Y] }],
        "font-smoothing": [`antialiased`, `subpixel-antialiased`],
        "font-style": [`italic`, `not-italic`],
        "font-weight": [{ font: [r, yt, lt] }],
        "font-stretch": [
          {
            "font-stretch": [
              `ultra-condensed`,
              `extra-condensed`,
              `condensed`,
              `semi-condensed`,
              `normal`,
              `semi-expanded`,
              `expanded`,
              `extra-expanded`,
              `ultra-expanded`,
              $e,
              J,
            ],
          },
        ],
        "font-family": [{ font: [mt, ut, t] }],
        "font-features": [{ "font-features": [J] }],
        "fvn-normal": [`normal-nums`],
        "fvn-ordinal": [`ordinal`],
        "fvn-slashed-zero": [`slashed-zero`],
        "fvn-figure": [`lining-nums`, `oldstyle-nums`],
        "fvn-spacing": [`proportional-nums`, `tabular-nums`],
        "fvn-fraction": [`diagonal-fractions`, `stacked-fractions`],
        tracking: [{ tracking: [i, X, J] }],
        "line-clamp": [{ "line-clamp": [G, `none`, X, ct] }],
        leading: [{ leading: [a, ...b()] }],
        "list-image": [{ "list-image": [`none`, X, J] }],
        "list-style-position": [{ list: [`inside`, `outside`] }],
        "list-style-type": [{ list: [`disc`, `decimal`, `none`, X, J] }],
        "text-alignment": [
          { text: [`left`, `center`, `right`, `justify`, `start`, `end`] },
        ],
        "placeholder-color": [{ placeholder: k() }],
        "text-color": [{ text: k() }],
        "text-decoration": [
          `underline`,
          `overline`,
          `line-through`,
          `no-underline`,
        ],
        "text-decoration-style": [{ decoration: [...F(), `wavy`] }],
        "text-decoration-thickness": [
          { decoration: [G, `from-font`, `auto`, X, Y] },
        ],
        "text-decoration-color": [{ decoration: k() }],
        "underline-offset": [{ "underline-offset": [G, `auto`, X, J] }],
        "text-transform": [
          `uppercase`,
          `lowercase`,
          `capitalize`,
          `normal-case`,
        ],
        "text-overflow": [`truncate`, `text-ellipsis`, `text-clip`],
        "text-wrap": [{ text: [`wrap`, `nowrap`, `balance`, `pretty`] }],
        indent: [{ indent: b() }],
        "tab-size": [{ tab: [K, X, J] }],
        "vertical-align": [
          {
            align: [
              `baseline`,
              `top`,
              `middle`,
              `bottom`,
              `text-top`,
              `text-bottom`,
              `sub`,
              `super`,
              X,
              J,
            ],
          },
        ],
        whitespace: [
          {
            whitespace: [
              `normal`,
              `nowrap`,
              `pre`,
              `pre-line`,
              `pre-wrap`,
              `break-spaces`,
            ],
          },
        ],
        break: [{ break: [`normal`, `words`, `all`, `keep`] }],
        wrap: [{ wrap: [`break-word`, `anywhere`, `normal`] }],
        hyphens: [{ hyphens: [`none`, `manual`, `auto`] }],
        content: [{ content: [`none`, X, J] }],
        "bg-attachment": [{ bg: [`fixed`, `local`, `scroll`] }],
        "bg-clip": [{ "bg-clip": [`border`, `padding`, `content`, `text`] }],
        "bg-origin": [{ "bg-origin": [`border`, `padding`, `content`] }],
        "bg-position": [{ bg: A() }],
        "bg-repeat": [{ bg: j() }],
        "bg-size": [{ bg: se() }],
        "bg-image": [
          {
            bg: [
              `none`,
              {
                linear: [
                  { to: [`t`, `tr`, `r`, `br`, `b`, `bl`, `l`, `tl`] },
                  K,
                  X,
                  J,
                ],
                radial: [``, X, J],
                conic: [K, X, J],
              },
              _t,
              ft,
            ],
          },
        ],
        "bg-color": [{ bg: k() }],
        "gradient-from-pos": [{ from: M() }],
        "gradient-via-pos": [{ via: M() }],
        "gradient-to-pos": [{ to: M() }],
        "gradient-from": [{ from: k() }],
        "gradient-via": [{ via: k() }],
        "gradient-to": [{ to: k() }],
        rounded: [{ rounded: N() }],
        "rounded-s": [{ "rounded-s": N() }],
        "rounded-e": [{ "rounded-e": N() }],
        "rounded-t": [{ "rounded-t": N() }],
        "rounded-r": [{ "rounded-r": N() }],
        "rounded-b": [{ "rounded-b": N() }],
        "rounded-l": [{ "rounded-l": N() }],
        "rounded-ss": [{ "rounded-ss": N() }],
        "rounded-se": [{ "rounded-se": N() }],
        "rounded-ee": [{ "rounded-ee": N() }],
        "rounded-es": [{ "rounded-es": N() }],
        "rounded-tl": [{ "rounded-tl": N() }],
        "rounded-tr": [{ "rounded-tr": N() }],
        "rounded-br": [{ "rounded-br": N() }],
        "rounded-bl": [{ "rounded-bl": N() }],
        "border-w": [{ border: P() }],
        "border-w-x": [{ "border-x": P() }],
        "border-w-y": [{ "border-y": P() }],
        "border-w-s": [{ "border-s": P() }],
        "border-w-e": [{ "border-e": P() }],
        "border-w-bs": [{ "border-bs": P() }],
        "border-w-be": [{ "border-be": P() }],
        "border-w-t": [{ "border-t": P() }],
        "border-w-r": [{ "border-r": P() }],
        "border-w-b": [{ "border-b": P() }],
        "border-w-l": [{ "border-l": P() }],
        "divide-x": [{ "divide-x": P() }],
        "divide-x-reverse": [`divide-x-reverse`],
        "divide-y": [{ "divide-y": P() }],
        "divide-y-reverse": [`divide-y-reverse`],
        "border-style": [{ border: [...F(), `hidden`, `none`] }],
        "divide-style": [{ divide: [...F(), `hidden`, `none`] }],
        "border-color": [{ border: k() }],
        "border-color-x": [{ "border-x": k() }],
        "border-color-y": [{ "border-y": k() }],
        "border-color-s": [{ "border-s": k() }],
        "border-color-e": [{ "border-e": k() }],
        "border-color-bs": [{ "border-bs": k() }],
        "border-color-be": [{ "border-be": k() }],
        "border-color-t": [{ "border-t": k() }],
        "border-color-r": [{ "border-r": k() }],
        "border-color-b": [{ "border-b": k() }],
        "border-color-l": [{ "border-l": k() }],
        "divide-color": [{ divide: k() }],
        "outline-style": [{ outline: [...F(), `none`, `hidden`] }],
        "outline-offset": [{ "outline-offset": [G, X, J] }],
        "outline-w": [{ outline: [``, G, Z, Y] }],
        "outline-color": [{ outline: k() }],
        shadow: [{ shadow: [``, `none`, u, vt, pt] }],
        "shadow-color": [{ shadow: k() }],
        "inset-shadow": [{ "inset-shadow": [`none`, d, vt, pt] }],
        "inset-shadow-color": [{ "inset-shadow": k() }],
        "ring-w": [{ ring: P() }],
        "ring-w-inset": [`ring-inset`],
        "ring-color": [{ ring: k() }],
        "ring-offset-w": [{ "ring-offset": [G, Y] }],
        "ring-offset-color": [{ "ring-offset": k() }],
        "inset-ring-w": [{ "inset-ring": P() }],
        "inset-ring-color": [{ "inset-ring": k() }],
        "text-shadow": [{ "text-shadow": [`none`, f, vt, pt] }],
        "text-shadow-color": [{ "text-shadow": k() }],
        opacity: [{ opacity: [G, X, J] }],
        "mix-blend": [{ "mix-blend": [...I(), `plus-darker`, `plus-lighter`] }],
        "bg-blend": [{ "bg-blend": I() }],
        "mask-clip": [
          {
            "mask-clip": [
              `border`,
              `padding`,
              `content`,
              `fill`,
              `stroke`,
              `view`,
            ],
          },
          `mask-no-clip`,
        ],
        "mask-composite": [
          { mask: [`add`, `subtract`, `intersect`, `exclude`] },
        ],
        "mask-image-linear-pos": [{ "mask-linear": [G] }],
        "mask-image-linear-from-pos": [{ "mask-linear-from": L() }],
        "mask-image-linear-to-pos": [{ "mask-linear-to": L() }],
        "mask-image-linear-from-color": [{ "mask-linear-from": k() }],
        "mask-image-linear-to-color": [{ "mask-linear-to": k() }],
        "mask-image-t-from-pos": [{ "mask-t-from": L() }],
        "mask-image-t-to-pos": [{ "mask-t-to": L() }],
        "mask-image-t-from-color": [{ "mask-t-from": k() }],
        "mask-image-t-to-color": [{ "mask-t-to": k() }],
        "mask-image-r-from-pos": [{ "mask-r-from": L() }],
        "mask-image-r-to-pos": [{ "mask-r-to": L() }],
        "mask-image-r-from-color": [{ "mask-r-from": k() }],
        "mask-image-r-to-color": [{ "mask-r-to": k() }],
        "mask-image-b-from-pos": [{ "mask-b-from": L() }],
        "mask-image-b-to-pos": [{ "mask-b-to": L() }],
        "mask-image-b-from-color": [{ "mask-b-from": k() }],
        "mask-image-b-to-color": [{ "mask-b-to": k() }],
        "mask-image-l-from-pos": [{ "mask-l-from": L() }],
        "mask-image-l-to-pos": [{ "mask-l-to": L() }],
        "mask-image-l-from-color": [{ "mask-l-from": k() }],
        "mask-image-l-to-color": [{ "mask-l-to": k() }],
        "mask-image-x-from-pos": [{ "mask-x-from": L() }],
        "mask-image-x-to-pos": [{ "mask-x-to": L() }],
        "mask-image-x-from-color": [{ "mask-x-from": k() }],
        "mask-image-x-to-color": [{ "mask-x-to": k() }],
        "mask-image-y-from-pos": [{ "mask-y-from": L() }],
        "mask-image-y-to-pos": [{ "mask-y-to": L() }],
        "mask-image-y-from-color": [{ "mask-y-from": k() }],
        "mask-image-y-to-color": [{ "mask-y-to": k() }],
        "mask-image-radial": [{ "mask-radial": [X, J] }],
        "mask-image-radial-from-pos": [{ "mask-radial-from": L() }],
        "mask-image-radial-to-pos": [{ "mask-radial-to": L() }],
        "mask-image-radial-from-color": [{ "mask-radial-from": k() }],
        "mask-image-radial-to-color": [{ "mask-radial-to": k() }],
        "mask-image-radial-shape": [{ "mask-radial": [`circle`, `ellipse`] }],
        "mask-image-radial-size": [
          {
            "mask-radial": [
              { closest: [`side`, `corner`], farthest: [`side`, `corner`] },
            ],
          },
        ],
        "mask-image-radial-pos": [{ "mask-radial-at": v() }],
        "mask-image-conic-pos": [{ "mask-conic": [G] }],
        "mask-image-conic-from-pos": [{ "mask-conic-from": L() }],
        "mask-image-conic-to-pos": [{ "mask-conic-to": L() }],
        "mask-image-conic-from-color": [{ "mask-conic-from": k() }],
        "mask-image-conic-to-color": [{ "mask-conic-to": k() }],
        "mask-mode": [{ mask: [`alpha`, `luminance`, `match`] }],
        "mask-origin": [
          {
            "mask-origin": [
              `border`,
              `padding`,
              `content`,
              `fill`,
              `stroke`,
              `view`,
            ],
          },
        ],
        "mask-position": [{ mask: A() }],
        "mask-repeat": [{ mask: j() }],
        "mask-size": [{ mask: se() }],
        "mask-type": [{ "mask-type": [`alpha`, `luminance`] }],
        "mask-image": [{ mask: [`none`, X, J] }],
        filter: [{ filter: [``, `none`, X, J] }],
        blur: [{ blur: R() }],
        brightness: [{ brightness: [G, X, J] }],
        contrast: [{ contrast: [G, X, J] }],
        "drop-shadow": [{ "drop-shadow": [``, `none`, p, vt, pt] }],
        "drop-shadow-color": [{ "drop-shadow": k() }],
        grayscale: [{ grayscale: [``, G, X, J] }],
        "hue-rotate": [{ "hue-rotate": [G, X, J] }],
        invert: [{ invert: [``, G, X, J] }],
        saturate: [{ saturate: [G, X, J] }],
        sepia: [{ sepia: [``, G, X, J] }],
        "backdrop-filter": [{ "backdrop-filter": [``, `none`, X, J] }],
        "backdrop-blur": [{ "backdrop-blur": R() }],
        "backdrop-brightness": [{ "backdrop-brightness": [G, X, J] }],
        "backdrop-contrast": [{ "backdrop-contrast": [G, X, J] }],
        "backdrop-grayscale": [{ "backdrop-grayscale": [``, G, X, J] }],
        "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [G, X, J] }],
        "backdrop-invert": [{ "backdrop-invert": [``, G, X, J] }],
        "backdrop-opacity": [{ "backdrop-opacity": [G, X, J] }],
        "backdrop-saturate": [{ "backdrop-saturate": [G, X, J] }],
        "backdrop-sepia": [{ "backdrop-sepia": [``, G, X, J] }],
        "border-collapse": [{ border: [`collapse`, `separate`] }],
        "border-spacing": [{ "border-spacing": b() }],
        "border-spacing-x": [{ "border-spacing-x": b() }],
        "border-spacing-y": [{ "border-spacing-y": b() }],
        "table-layout": [{ table: [`auto`, `fixed`] }],
        caption: [{ caption: [`top`, `bottom`] }],
        transition: [
          {
            transition: [
              ``,
              `all`,
              `colors`,
              `opacity`,
              `shadow`,
              `transform`,
              `none`,
              X,
              J,
            ],
          },
        ],
        "transition-behavior": [{ transition: [`normal`, `discrete`] }],
        duration: [{ duration: [G, `initial`, X, J] }],
        ease: [{ ease: [`linear`, `initial`, ee, X, J] }],
        delay: [{ delay: [G, X, J] }],
        animate: [{ animate: [`none`, te, X, J] }],
        backface: [{ backface: [`hidden`, `visible`] }],
        perspective: [{ perspective: [h, X, J] }],
        "perspective-origin": [{ "perspective-origin": y() }],
        rotate: [{ rotate: z() }],
        "rotate-x": [{ "rotate-x": z() }],
        "rotate-y": [{ "rotate-y": z() }],
        "rotate-z": [{ "rotate-z": z() }],
        scale: [{ scale: B() }],
        "scale-x": [{ "scale-x": B() }],
        "scale-y": [{ "scale-y": B() }],
        "scale-z": [{ "scale-z": B() }],
        "scale-3d": [`scale-3d`],
        skew: [{ skew: V() }],
        "skew-x": [{ "skew-x": V() }],
        "skew-y": [{ "skew-y": V() }],
        transform: [{ transform: [X, J, ``, `none`, `gpu`, `cpu`] }],
        "transform-origin": [{ origin: y() }],
        "transform-style": [{ transform: [`3d`, `flat`] }],
        translate: [{ translate: H() }],
        "translate-x": [{ "translate-x": H() }],
        "translate-y": [{ "translate-y": H() }],
        "translate-z": [{ "translate-z": H() }],
        "translate-none": [`translate-none`],
        zoom: [{ zoom: [K, X, J] }],
        accent: [{ accent: k() }],
        appearance: [{ appearance: [`none`, `auto`] }],
        "caret-color": [{ caret: k() }],
        "color-scheme": [
          {
            scheme: [
              `normal`,
              `dark`,
              `light`,
              `light-dark`,
              `only-dark`,
              `only-light`,
            ],
          },
        ],
        cursor: [
          {
            cursor: [
              `auto`,
              `default`,
              `pointer`,
              `wait`,
              `text`,
              `move`,
              `help`,
              `not-allowed`,
              `none`,
              `context-menu`,
              `progress`,
              `cell`,
              `crosshair`,
              `vertical-text`,
              `alias`,
              `copy`,
              `no-drop`,
              `grab`,
              `grabbing`,
              `all-scroll`,
              `col-resize`,
              `row-resize`,
              `n-resize`,
              `e-resize`,
              `s-resize`,
              `w-resize`,
              `ne-resize`,
              `nw-resize`,
              `se-resize`,
              `sw-resize`,
              `ew-resize`,
              `ns-resize`,
              `nesw-resize`,
              `nwse-resize`,
              `zoom-in`,
              `zoom-out`,
              X,
              J,
            ],
          },
        ],
        "field-sizing": [{ "field-sizing": [`fixed`, `content`] }],
        "pointer-events": [{ "pointer-events": [`auto`, `none`] }],
        resize: [{ resize: [`none`, ``, `y`, `x`] }],
        "scroll-behavior": [{ scroll: [`auto`, `smooth`] }],
        "scrollbar-thumb-color": [{ "scrollbar-thumb": k() }],
        "scrollbar-track-color": [{ "scrollbar-track": k() }],
        "scrollbar-gutter": [
          { "scrollbar-gutter": [`auto`, `stable`, `both`] },
        ],
        "scrollbar-w": [{ scrollbar: [`auto`, `thin`, `none`] }],
        "scroll-m": [{ "scroll-m": b() }],
        "scroll-mx": [{ "scroll-mx": b() }],
        "scroll-my": [{ "scroll-my": b() }],
        "scroll-ms": [{ "scroll-ms": b() }],
        "scroll-me": [{ "scroll-me": b() }],
        "scroll-mbs": [{ "scroll-mbs": b() }],
        "scroll-mbe": [{ "scroll-mbe": b() }],
        "scroll-mt": [{ "scroll-mt": b() }],
        "scroll-mr": [{ "scroll-mr": b() }],
        "scroll-mb": [{ "scroll-mb": b() }],
        "scroll-ml": [{ "scroll-ml": b() }],
        "scroll-p": [{ "scroll-p": b() }],
        "scroll-px": [{ "scroll-px": b() }],
        "scroll-py": [{ "scroll-py": b() }],
        "scroll-ps": [{ "scroll-ps": b() }],
        "scroll-pe": [{ "scroll-pe": b() }],
        "scroll-pbs": [{ "scroll-pbs": b() }],
        "scroll-pbe": [{ "scroll-pbe": b() }],
        "scroll-pt": [{ "scroll-pt": b() }],
        "scroll-pr": [{ "scroll-pr": b() }],
        "scroll-pb": [{ "scroll-pb": b() }],
        "scroll-pl": [{ "scroll-pl": b() }],
        "snap-align": [{ snap: [`start`, `end`, `center`, `align-none`] }],
        "snap-stop": [{ snap: [`normal`, `always`] }],
        "snap-type": [{ snap: [`none`, `x`, `y`, `both`] }],
        "snap-strictness": [{ snap: [`mandatory`, `proximity`] }],
        touch: [{ touch: [`auto`, `none`, `manipulation`] }],
        "touch-x": [{ "touch-pan": [`x`, `left`, `right`] }],
        "touch-y": [{ "touch-pan": [`y`, `up`, `down`] }],
        "touch-pz": [`touch-pinch-zoom`],
        select: [{ select: [`none`, `text`, `all`, `auto`] }],
        "will-change": [
          { "will-change": [`auto`, `scroll`, `contents`, `transform`, X, J] },
        ],
        fill: [{ fill: [`none`, ...k()] }],
        "stroke-w": [{ stroke: [G, Z, Y, ct] }],
        stroke: [{ stroke: [`none`, ...k()] }],
        "forced-color-adjust": [{ "forced-color-adjust": [`auto`, `none`] }],
      },
      conflictingClassGroups: {
        "container-named": [`container-type`],
        overflow: [`overflow-x`, `overflow-y`],
        overscroll: [`overscroll-x`, `overscroll-y`],
        inset: [
          `inset-x`,
          `inset-y`,
          `inset-bs`,
          `inset-be`,
          `start`,
          `end`,
          `top`,
          `right`,
          `bottom`,
          `left`,
        ],
        "inset-x": [`right`, `left`],
        "inset-y": [`top`, `bottom`],
        flex: [`basis`, `grow`, `shrink`],
        gap: [`gap-x`, `gap-y`],
        p: [`px`, `py`, `ps`, `pe`, `pbs`, `pbe`, `pt`, `pr`, `pb`, `pl`],
        px: [`pr`, `pl`],
        py: [`pt`, `pb`],
        m: [`mx`, `my`, `ms`, `me`, `mbs`, `mbe`, `mt`, `mr`, `mb`, `ml`],
        mx: [`mr`, `ml`],
        my: [`mt`, `mb`],
        size: [`w`, `h`],
        "font-size": [`leading`],
        "fvn-normal": [
          `fvn-ordinal`,
          `fvn-slashed-zero`,
          `fvn-figure`,
          `fvn-spacing`,
          `fvn-fraction`,
        ],
        "fvn-ordinal": [`fvn-normal`],
        "fvn-slashed-zero": [`fvn-normal`],
        "fvn-figure": [`fvn-normal`],
        "fvn-spacing": [`fvn-normal`],
        "fvn-fraction": [`fvn-normal`],
        "line-clamp": [`display`, `overflow`],
        rounded: [
          `rounded-s`,
          `rounded-e`,
          `rounded-t`,
          `rounded-r`,
          `rounded-b`,
          `rounded-l`,
          `rounded-ss`,
          `rounded-se`,
          `rounded-ee`,
          `rounded-es`,
          `rounded-tl`,
          `rounded-tr`,
          `rounded-br`,
          `rounded-bl`,
        ],
        "rounded-s": [`rounded-ss`, `rounded-es`],
        "rounded-e": [`rounded-se`, `rounded-ee`],
        "rounded-t": [`rounded-tl`, `rounded-tr`],
        "rounded-r": [`rounded-tr`, `rounded-br`],
        "rounded-b": [`rounded-br`, `rounded-bl`],
        "rounded-l": [`rounded-tl`, `rounded-bl`],
        "border-spacing": [`border-spacing-x`, `border-spacing-y`],
        "border-w": [
          `border-w-x`,
          `border-w-y`,
          `border-w-s`,
          `border-w-e`,
          `border-w-bs`,
          `border-w-be`,
          `border-w-t`,
          `border-w-r`,
          `border-w-b`,
          `border-w-l`,
        ],
        "border-w-x": [`border-w-r`, `border-w-l`],
        "border-w-y": [`border-w-t`, `border-w-b`],
        "border-color": [
          `border-color-x`,
          `border-color-y`,
          `border-color-s`,
          `border-color-e`,
          `border-color-bs`,
          `border-color-be`,
          `border-color-t`,
          `border-color-r`,
          `border-color-b`,
          `border-color-l`,
        ],
        "border-color-x": [`border-color-r`, `border-color-l`],
        "border-color-y": [`border-color-t`, `border-color-b`],
        translate: [`translate-x`, `translate-y`, `translate-none`],
        "translate-none": [
          `translate`,
          `translate-x`,
          `translate-y`,
          `translate-z`,
        ],
        "scroll-m": [
          `scroll-mx`,
          `scroll-my`,
          `scroll-ms`,
          `scroll-me`,
          `scroll-mbs`,
          `scroll-mbe`,
          `scroll-mt`,
          `scroll-mr`,
          `scroll-mb`,
          `scroll-ml`,
        ],
        "scroll-mx": [`scroll-mr`, `scroll-ml`],
        "scroll-my": [`scroll-mt`, `scroll-mb`],
        "scroll-p": [
          `scroll-px`,
          `scroll-py`,
          `scroll-ps`,
          `scroll-pe`,
          `scroll-pbs`,
          `scroll-pbe`,
          `scroll-pt`,
          `scroll-pr`,
          `scroll-pb`,
          `scroll-pl`,
        ],
        "scroll-px": [`scroll-pr`, `scroll-pl`],
        "scroll-py": [`scroll-pt`, `scroll-pb`],
        touch: [`touch-x`, `touch-y`, `touch-pz`],
        "touch-x": [`touch`],
        "touch-y": [`touch`],
        "touch-pz": [`touch`],
      },
      conflictingClassGroupModifiers: { "font-size": [`leading`] },
      postfixLookupClassGroups: [`container-type`],
      orderSensitiveModifiers: [
        `*`,
        `**`,
        `after`,
        `backdrop`,
        `before`,
        `details-content`,
        `file`,
        `first-letter`,
        `first-line`,
        `marker`,
        `placeholder`,
        `selection`,
      ],
    };
  });
function kt(...e) {
  return Ot(ce(e));
}
var At = de(
    `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0`,
    {
      variants: {
        variant: {
          default: `bg-primary text-primary-foreground shadow hover:bg-primary/90`,
          destructive: `bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90`,
          outline: `border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground`,
          secondary: `bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80`,
          ghost: `hover:bg-accent hover:text-accent-foreground`,
          link: `text-primary underline-offset-4 hover:underline`,
        },
        size: {
          default: `h-9 px-4 py-2`,
          sm: `h-8 rounded-md px-3 text-xs`,
          lg: `h-10 rounded-md px-8`,
          icon: `h-9 w-9`,
        },
      },
      defaultVariants: { variant: `default`, size: `default` },
    },
  ),
  jt = f.forwardRef(
    ({ className: e, variant: t, size: n, asChild: r = !1, ...i }, a) =>
      (0, p.jsx)(r ? A : `button`, {
        className: kt(At({ variant: t, size: n, className: e })),
        ref: a,
        ...i,
      }),
  );
jt.displayName = `Button`;
export { ae as n, jt as t };
