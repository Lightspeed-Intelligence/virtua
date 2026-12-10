"use client";

import { forwardRef as e, memo as t, useEffect as o, useImperativeHandle as n, useLayoutEffect as r, useMemo as s, useReducer as l, useRef as i } from "react";

import { jsx as c } from "react/jsx-runtime";

import { flushSync as a } from "react-dom";

var f, u = [], {min: d, max: g, abs: h, floor: p} = Math, $ = (e, t, o) => d(o, g(t, e)), m = e => e.sort((e, t) => e - t), w = setTimeout, v = clearTimeout, _ = "function" == typeof queueMicrotask ? queueMicrotask : e => {
    Promise.resolve().then(e);
}, S = () => {
    let e;
    return [ new Promise(t => {
        e = t;
    }), e ];
}, z = "undefined" != typeof window, y = e => e.ownerDocument, b = e => e.defaultView, x = () => (null == f && (f = /iP(hone|od|ad)/.test(navigator.userAgent) || "MacIntel" === navigator.platform && navigator.maxTouchPoints > 0), 
f), I = e => g(e.t(), e.o()), k = ({l: e, i: t, u: o, h: n, t: r, p: s, $: l, m: i, v: c}, a = 0) => {
    let f = !!a, u = 1, p = 0, $ = 0, m = 0, w = 0, v = 0, _ = 0, S = 0, z = 0, y = null, b = [ 0, f ? g(a - 1, 0) : -1 ], I = !1, k = !1, E = !1, T = !1;
    const R = {
        _: !1,
        S: !1,
        I: 0,
        k: 150,
        T: null,
        R: null
    }, O = /* @__PURE__ */ new Set, M = () => m - $, C = () => M() + v + w, L = e => t(e) - v, A = e => {
        if (2 === z) return !0;
        if (y && 1 === z) return e < y[0];
        const t = M(), n = L(e), r = o(e);
        return 1 !== S && 0 === z ? n + r <= t : n < t && n + r < t + p;
    }, H = () => x() && (R._ ? k : 0 !== S), P = () => R.S && E, W = () => T && P() && !R.O?.() && !H() && 1 !== z, D = () => {
        P() && (T = !0);
    }, q = e => {
        e && (H() || 1 === z && (y || P()) ? (v += e, R.R && R.R("defer", {
            jump: e,
            pending: v
        })) : w += e);
    };
    return {
        M: () => {
            O.clear();
        },
        C: () => u,
        l: (t = 200) => {
            if (!I || f) return b;
            let o, n;
            if (W()) {
                const s = r(), l = i() ? 0 : g(0, t);
                [o, n] = b = e(g(0, s - p - l), g(0, s));
            } else if (_) [o, n] = b; else {
                let r = g(0, C()), s = r + p;
                i() || (t = g(0, t), (P() || 1 !== S) && (r -= t), (P() || 2 !== S) && (s += t)), 
                [o, n] = b = e(g(0, r), g(0, s)), y && (o = d(o, y[0]), n = g(n, y[1]));
            }
            return [ g(o, 0), d(n, s() - 1) ];
        },
        L: n,
        i: L,
        u: o,
        A: s,
        H: () => m,
        P: C,
        W: () => 0 !== S,
        o: () => p,
        D: () => $,
        t: r,
        q: () => v,
        B: () => k,
        F: () => 1 === z,
        U: () => 2 === z,
        j: P,
        J: (e, t) => {
            E !== e && (E = e, e || (T = !1), R.R && R.R("follow", {
                on: e,
                reason: t
            }), R.T && R.T(e, t));
        },
        V: R,
        Y: (e = !0) => e && W() ? (T = !1, w = 0, _ = 0, [ 0, !1, P() ]) : (_ = w, w = 0, 
        [ _, 2 === z, !1 ]),
        X: (e, t) => {
            const o = [ e, t ];
            return O.add(o), () => {
                O.delete(o);
            };
        },
        G: (t, o) => {
            let s, i, a = 0;
            switch (t) {
              case 1:
                {
                    if (o === m && 0 === z) break;
                    const e = _;
                    _ = 0;
                    const t = o - m, n = h(t);
                    e && n < h(e) + 1 || 1 === z || (S = t < 0 ? 2 : 1), f && (f = !1), m = o, a = 4;
                    const s = M();
                    s >= -p && s <= r() && (a += 1, i = n > p);
                    break;
                }

              case 2:
                a = 8, D(), (0 !== S || k || T) && (s = !0, a += 1), S = 0, z = 0, y = null, k = !1;
                break;

              case 10:
                z = 0, y = null, a = 1;
                break;

              case 11:
                k = !0;
                break;

              case 12:
                D(), T && (a = 1);
                break;

              case 14:
                (o !== m || _) && (a = 1, o !== m && (a += 4)), _ = 0, m = o;
                break;

              case 3:
                {
                    const e = o.filter(([e, t]) => !n(e, t));
                    if (!e.length) break;
                    q(c(e, A, C(), p)), D(), a = 3, i = !0;
                    break;
                }

              case 4:
                p !== o && (p || (I = i = !0), p = o, a = 3, D(), T && (i = !0));
                break;

              case 5:
                D(), o[1] ? (q(l(o[0], !0)), z = 2, a = 1) : (l(o[0]), a = 1);
                break;

              case 6:
                $ = o;
                break;

              case 13:
                {
                    const e = o - $;
                    $ = o, P() ? D() : m > 0 && q(e), a = 1;
                    break;
                }

              case 7:
                z = 1;
                break;

              case 9:
                null != o && (q(o), a = 1);
                break;

              case 8:
                y = e(o, o + p), a = 1;
            }
            a && (u = 1 + (2147483647 & u), s && v && (w += v, v = 0), O.forEach(([e, t]) => {
                a & e && t(i);
            }));
        }
    };
}, E = (e, t, o) => {
    const n = o ? "unshift" : "push";
    for (let o = 0; o < t; o++) e[n](-1);
    return e;
}, T = (e, t, o, n = 0, r = t - 1) => {
    let s = n;
    for (;n <= r; ) {
        const t = p((n + r) / 2);
        e(t) <= o ? (s = t, n = t + 1) : r = t - 1;
    }
    return $(s, 0, t - 1);
}, R = (e, t, o) => {
    let n = o && o[1] || t || 40, r = -1, s = 0, l = !t, i = 0;
    const c = o && o[0], a = c ? E(c.slice(0, d(e, c.length)), g(0, e - c.length)) : E([], e), f = E([], e + 1), u = e => {
        const t = a[e];
        return -1 === t ? n : t;
    }, h = t => {
        if (!e) return 0;
        if (r >= t) return f[t];
        r < 0 && (f[0] = 0, r = 0);
        let o = r, n = f[o];
        for (;o < t; ) n += u(o), f[++o] = n;
        return r = t, n;
    };
    return {
        l: (t, o) => {
            let n, r;
            return i = d(i, e - 1), h(i) <= t ? (r = T(h, e, o, i), n = T(h, e, t, i, r)) : (n = T(h, e, t, void 0, i), 
            r = T(h, e, o, n)), i = n, [ n, r ];
        },
        K: t => T(h, e, t),
        i: h,
        u,
        h: (e, t = -1) => a[e] === t,
        v: (t, o, i, c) => {
            let f = t.reduce((e, [t, n]) => o(t) ? e + (n - u(t)) : e, 0);
            for (const [e, o] of t) s += -1 === a[e] ? o : o - u(e), a[e] = o, r = d(e, r);
            if (l && c && s > c) {
                let t = 0;
                const o = T(h, e, i + f), s = [];
                a.forEach((e, n) => {
                    -1 !== e && (e && s.push(e), n < o && t++);
                }), r = -1, m(s);
                const c = s.length, u = c / 2 | 0, d = c % 2 == 0 ? (s[u - 1] + s[u]) / 2 : s[u], p = n;
                f += ((n = d) - p) * g(o - t, 0), l = !1;
            }
            return f;
        },
        t: () => h(e),
        p: () => e,
        $: (t, o) => {
            const s = t - e;
            return r = o ? -1 : d(t - 1, r), e = t, s > 0 ? (E(f, s), E(a, s, o), n * s) : (f.splice(s), 
            (o ? a.splice(0, -s) : a.splice(s)).reduce((e, t) => e - (-1 === t ? n : t), 0));
        },
        m: () => l,
        N: () => [ a.slice(), n ]
    };
}, O = e => "number" == typeof e ? e : e.length, M = (e, t) => "number" == typeof e ? t : e[t], C = (e, t, o = 0) => {
    let n = O(e);
    const r = "number" == typeof t, s = "auto" === t;
    let l = (r ? t : 40) + o, i = -1, c = 0, a = s, f = 0, u = 0, h = null;
    const w = [], v = [], _ = [], S = e => s || !!_[e], z = () => {
        w.length || E(w, n);
    }, y = e => {
        const t = w[e];
        return -1 === t ? l : t;
    }, b = e => {
        if (!n) return 0;
        if (!w.length) return e * l;
        if (i >= e) return v[e];
        i < 0 && (v[0] = 0, i = 0);
        let t = i, o = v[t];
        for (;t < e; ) o += y(t), v[++t] = o;
        return i = e, o;
    }, x = (e, t) => {
        w[e] = t, i = d(e, i);
    }, I = e => w.length ? T(b, n, e) : l ? $(p(e / l), 0, n - 1) : 0, k = () => d(f, n), R = () => g(n - u, k()), M = e => (w.length ? y(e) : l) - o;
    return {
        l: (e, t) => {
            const r = b(k()), s = b(n) - b(R()), l = e + (r ? r - o : 0);
            return [ I(l), I(g(l, t - (s ? s - o : 0))) ];
        },
        K: I,
        i: b,
        u: M,
        v: (e, t, n, r) => {
            let s = e.reduce((e, [o, n]) => S(o) && t(o) ? e + (n - M(o)) : e, 0);
            for (const [t, n] of e) S(t) && (z(), c += -1 === w[t] ? n : n - M(t), x(t, n + o));
            if (a && r && c > r) {
                let e = 0;
                const t = I(n + s), o = [];
                w.forEach((n, r) => {
                    -1 !== n && (n && o.push(n), r < t && e++);
                }), i = -1, m(o);
                const r = o.length, c = r / 2 | 0, f = r % 2 == 0 ? (o[c - 1] + o[c]) / 2 : o[c], u = l;
                s += ((l = f) - u) * g(t - e, 0), a = !1;
            }
            return s;
        },
        h: (e, t = -1) => {
            const n = w.length ? w[e] : -1;
            return -1 === t ? S(e) && -1 === n : n === t + o;
        },
        t: () => n ? b(n) - o : 0,
        p: () => n,
        $: e => {
            const t = e - n;
            return i = d(e - 1, i), n = e, w.length && (t > 0 ? E(w, t) : w.splice(t)), 0;
        },
        m: () => a,
        Z: S,
        ee: (e = 0, t = 0) => {
            f = e, u = t;
        },
        te: k,
        oe: R,
        ne: (e, t) => "number" == typeof t ? r ? t : null : r || s || "auto" === t ? null : e.map(e => null != e ? e[t] : null),
        re: (e, t) => {
            if (null == e) return;
            if ("number" == typeof e) {
                const n = e + o;
                if (n === l) return;
                const r = I(t) * (n - l);
                return l = n, r;
            }
            if (e === h && n === _.length) return;
            h = e, _.length = n, z();
            const r = I(t), s = b(r);
            let i;
            for (let t = 0; t < n; t++) {
                const n = e[t], r = "number" != typeof n;
                if (!r || !_[t]) {
                    _[t] = r;
                    const e = r ? -1 : n + o;
                    w[t] !== e && (x(t, e), i = !0);
                }
            }
            return i ? b(r) - s : void 0;
        }
    };
}, L = /*#__PURE__*/ new WeakMap, A = (e, t, o) => {
    const n = [];
    for (const r of e) r >= t && r < o && n.push(r);
    return m(n);
}, H = (e, t, o) => {
    if (t >= o) return -1;
    let n = 0, r = e.length;
    for (;n < r; ) {
        const o = n + r >> 1;
        e[o] <= t ? n = o + 1 : r = o;
    }
    return n - 1;
}, P = (e, t, o, n, r) => {
    const s = t.length;
    for (;o < s && t[o] < n; o++) {
        const n = t[o];
        n > r && (e.push(n), r = n);
    }
    return o;
}, W = (e, t, o, n, r, s) => {
    const l = [];
    for (let e = 0; e < o; e++) l.push(e);
    const i = P(l, e, 0, n, o - 1);
    for (let e = n; e <= r; e++) l.push(e);
    P(l, e, i, s, r);
    for (let e = s; e < t; e++) l.push(e);
    return l;
}, D = (e, t) => d(e.rowIndex + (e.rowSpan || 1), t), q = (e, t) => d(e.colIndex + (e.colSpan || 1), t), B = (e, t, o, n, r, s) => {
    const l = t.length, i = n.length;
    let c = "[l0]", a = 0, f = 0, u = 0;
    for (;a < s; ) {
        for (;u < i && n[u] <= a; ) u++;
        const g = f < l ? t[f] : s;
        let h, p;
        if (g === a) {
            h = a + 1;
            const t = o[f];
            p = null == t ? e.u(a) + "px" : t ? r : "minmax(" + e.u(a) + "px,auto)", f++;
        } else h = d(g, u < i ? n[u] : s), p = "minmax(" + (e.i(h - 1) + e.u(h - 1) - e.i(a)) + "px,auto)";
        c += " " + p + " [l" + h + "]", a = h;
    }
    return c;
}, F = (e, t, o, n, r) => {
    const s = {
        display: "grid",
        gridTemplateRows: "subgrid",
        gridTemplateColumns: "subgrid",
        gridColumn: "1/-1",
        gridRow: "l" + e + "/l" + t
    };
    return null != o && (s.position = "sticky", s[n] = o + "px", s.zIndex = r), s;
}, U = e => {
    let t;
    return {
        se(o) {
            (t || (t = new (b(y(o)).ResizeObserver)(e))).observe(o);
        },
        le(e) {
            t.unobserve(e);
        },
        ie() {
            t && t.disconnect();
        }
    };
}, j = [ "ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " " ], J = (e, t, o, n, r, s, l) => {
    let i, c, a, f, u = 0, d = 0, p = 0, $ = -1e3, m = !1, S = !1, z = !1, y = !1, b = !1, I = 0, k = !1, E = 0, T = 0, R = !1;
    const O = e.V;
    O.O = () => z;
    const M = o.ownerDocument, C = M && M.defaultView, L = Date.now, A = n ? "scrollLeft" : "scrollTop", H = n ? "left" : "top", P = (e, t = {}) => {
        O.R && O.R(e, t);
    }, W = e => r ? -e : e, D = () => W(o[A]), q = () => g(0, n ? o.scrollWidth - o.clientWidth : o.scrollHeight - o.clientHeight), B = () => q() - D() <= O.I + 1, F = (e, t) => {
        o.scrollTo({
            [H]: W(e),
            behavior: t ? "smooth" : "instant"
        });
    }, U = t => {
        const o = D();
        I = o, c = h(o - t) < 1 ? void 0 : o, e.G(14, o), e.U() && !R && Y();
    }, J = () => {
        v(f), C && C.cancelAnimationFrame(E);
    }, V = () => {
        if (S || z && !(O._ && z && L() - d > 3e3)) return S = !1, P("scroll_end_rearm", {
            touching: z
        }), void Y();
        if (z && (z = !1, P("stale_touch")), O._ && T < 2 && C && !M.hidden) return T++, 
        void (E = C.requestAnimationFrame(V));
        y = k = R = !1, a = void 0;
        const t = e.B();
        e.G(2), t && P("gesture_end"), O.S && !e.j() && B() && e.J(!0, "end");
    }, Y = (e = O.k) => {
        J(), T = 0, R = !0, f = w(V, e);
    }, X = () => {
        e.B() || P("gesture_start"), e.G(11);
    }, G = () => {
        a = void 0, i && i(), e.F() && (P("manual_cancel"), e.G(10));
    }, K = () => {
        u = L();
        const t = D(), o = t - I;
        I = t;
        const n = null != c && h(t - c) < 1;
        if (c = void 0, n) return P("echo", {
            offset: t
        }), void (e.B() && Y());
        y && (b = !0);
        const r = z || y || S || m || u - p < 1e3, s = !r && u - $ < 1e3, i = r || O._ && x() && !s && !e.F() && q() - t > 1;
        O._ && i && X();
        let f = !1;
        O.S && !e.F() && (!z && t > q() && (k = !0), B() ? e.j() || e.J(!0, "end") : o < 0 && e.j() && !k && (s ? f = !0 : e.J(!1, i ? "gesture" : "native"))), 
        l && e.G(6, l()), e.G(1, t), f && e.G(12), null != a && e.F() && t >= a - 1 || O._ && !z && !S && e.B() && (e.j() && (k || q() - t <= 1) || t >= 0 && t < 1) ? Y(0) : Y();
    }, N = t => {
        if (t.ctrlKey) return;
        if (G(), p = L(), k = !1, S || !e.W()) return;
        const o = L() - u;
        150 > o && 50 < o && (n ? t.deltaX : t.deltaY) && (S = !0);
    }, Q = t => {
        d = p = L();
        const o = t ? t.touches : void 0;
        o && o.length || z && (z = !1, x() && (y = !0), O._ && (e.B() ? Y() : (y = !1, e.G(12))));
    }, Z = e => {
        z = !0, d = L(), y = b = k = !1, G();
        const o = e.target;
        if (o && o !== t && o.addEventListener) {
            const e = t => {
                o.removeEventListener("touchend", e), o.removeEventListener("touchcancel", e), Q(t);
            };
            o.addEventListener("touchend", e, {
                passive: !0
            }), o.addEventListener("touchcancel", e, {
                passive: !0
            });
        }
    }, ee = () => {
        d = L(), O._ && X();
    }, te = () => {
        !1 !== M.hidden && (z = S = m = !1);
    }, oe = e => {
        e.target === t && "touch" !== e.pointerType && (m = !0, G());
    }, ne = () => {
        m && (m = !1, p = L());
    }, re = e => {
        j.includes(e.key) && (p = L());
    }, se = () => {
        $ = L();
    }, le = C && C.visualViewport;
    return t.addEventListener("scroll", K), t.addEventListener("wheel", N, {
        passive: !0
    }), t.addEventListener("touchstart", Z, {
        passive: !0
    }), t.addEventListener("touchmove", ee, {
        passive: !0
    }), t.addEventListener("touchend", Q, {
        passive: !0
    }), t.addEventListener("touchcancel", Q, {
        passive: !0
    }), t.addEventListener("pointerdown", oe, {
        passive: !0
    }), t.addEventListener("keydown", re, {
        passive: !0
    }), C && (C.addEventListener("pagehide", te), C.addEventListener("pointerup", ne, {
        passive: !0
    }), C.addEventListener("pointercancel", ne, {
        passive: !0
    }), C.addEventListener("resize", se, {
        passive: !0
    }), M.addEventListener("visibilitychange", te)), le && le.addEventListener("resize", se, {
        passive: !0
    }), I = D(), {
        ce: K,
        ie: () => {
            O.O = void 0, t.removeEventListener("scroll", K), t.removeEventListener("wheel", N), 
            t.removeEventListener("touchstart", Z), t.removeEventListener("touchmove", ee), 
            t.removeEventListener("touchend", Q), t.removeEventListener("touchcancel", Q), t.removeEventListener("pointerdown", oe), 
            t.removeEventListener("keydown", re), C && (C.removeEventListener("pagehide", te), 
            C.removeEventListener("pointerup", ne), C.removeEventListener("pointercancel", ne), 
            C.removeEventListener("resize", se), M.removeEventListener("visibilitychange", te)), 
            le && le.removeEventListener("resize", se), J();
        },
        ae: () => {
            const [t, n, r] = e.Y();
            if (r) {
                const e = D(), t = q();
                return h(t - e) >= 1 && (F(t), P("pin", {
                    from: e,
                    to: t
                })), void U(e);
            }
            if (!t) return;
            b && s && (P("momentum_hack", {
                jump: t
            }), s()), b = !1;
            const l = e.H(), c = l + t, a = e.D() + e.t() - e.o(), f = D();
            c <= 0 || c >= a || l >= a ? F(c) : o.scrollBy({
                [H]: W(t),
                behavior: "instant"
            }), P("flush", {
                jump: t,
                from: l,
                to: c
            }), O._ ? U(f) : I = D(), n && (i && i(), !O._ && e.o() > e.t() && e.G(1, D()));
        },
        fe: B,
        ue: t => {
            G(), e.J(!0, "api");
            const o = D(), n = q();
            t && h(n - o) >= 1 ? (e.G(7), a = n, F(n, !0), Y()) : e.G(12);
        },
        de: (t, o) => {
            let n, r, s;
            a = void 0, i && i(), O.S && e.J(!1, "api");
            const l = i = () => {
                n = !0, v(r), s && s(), i === l && (i = void 0);
            }, c = () => {
                if (n) return;
                if (e.o() && (v(r), r = w(l, 150)), o) {
                    for (let [t, o] = e.l(0); t <= o; t++) if (e.L(t)) return;
                    l();
                }
                e.G(7);
                const s = t();
                P("manual_scroll", {
                    to: s,
                    smooth: !!o
                }), F(s, o);
            };
            o && e.G(8, t()), (() => {
                if (n) return;
                let t;
                s = e.X(2, () => {
                    t || (t = !0, _(() => {
                        t = !1, c();
                    }));
                }), c();
            })();
        }
    };
}, V = (e, t) => {
    let o, n, r = S(), s = !0;
    const l = /* @__PURE__ */ new WeakMap, i = U(r => {
        const i = [];
        for (const {target: c, contentRect: {width: a, height: f}} of r) if (c === o) a || f ? (s || n.ce(), 
        s = !0, e.G(4, t ? a : f)) : s = !1; else if (c.offsetParent) {
            const e = l.get(c);
            null != e && i.push([ e, t ? a : f ]);
        }
        i.length && e.G(3, i);
    });
    return {
        ge(s, l = s.parentElement) {
            i.se(o = l), n = J(e, l, l, t, t && "rtl" === getComputedStyle(l).direction, () => {
                const e = t ? "overflowX" : "overflowY", o = l.style, n = o[e];
                o[e] = "hidden", w(() => {
                    o[e] = n;
                });
            }), r[1](!0);
        },
        M() {
            i.ie(), n && n.ie(), r[1](!1), r = S();
        },
        he: (e, t) => (l.set(e, t), i.se(e), () => {
            l.delete(e), i.le(e);
        }),
        async pe(e, t) {
            await r[0] && n.de(e, t);
        },
        async $e(e) {
            await r[0] && n.ue(e);
        },
        me() {
            n && n.ae();
        },
        we: e.D
    };
}, Y = (e, t) => {
    let o, n, r, s, l, i = S();
    const c = /* @__PURE__ */ new WeakMap, a = U(n => {
        const r = [];
        for (const {target: e, contentRect: {width: s, height: i}} of n) if (e === o) l && l(); else if (e.offsetParent) {
            const o = c.get(e);
            null != o && r.push([ o, t ? s : i ]);
        }
        r.length && e.G(3, r);
    });
    return {
        ge(c) {
            const f = y(c), u = b(f), d = o = f.scrollingElement, g = t && "rtl" === getComputedStyle(d).direction, h = (e, t, o, n, r = 0) => {
                const s = n ? "offsetLeft" : "offsetTop", l = r + (g ? t.clientWidth - e[s] - e.offsetWidth : e[s]), i = e.offsetParent;
                return e !== o && i ? h(i, t, o, n, l) : l;
            }, p = s = () => h(c, d, f.body, t), $ = l = () => {
                e.G(4, d[t ? "clientWidth" : "clientHeight"]);
            };
            u.addEventListener("resize", $), a.se(d), r = () => {
                u.removeEventListener("resize", $);
            }, n = J(e, u, d, t, g, null, p), i[1](!0);
        },
        M() {
            r && r(), a.ie(), n && n.ie(), i[1](!1), i = S();
        },
        he: (e, t) => (c.set(e, t), a.se(e), () => {
            c.delete(e), a.le(e);
        }),
        async pe(e, t) {
            await i[0] && n.de(e, t);
        },
        async $e(e) {
            await i[0] && n.ue(e);
        },
        me() {
            n && n.ae();
        },
        we: () => s()
    };
}, X = (e, t) => {
    let o, n, r, s = S(), l = !0;
    const i = /* @__PURE__ */ new WeakMap, c = /* @__PURE__ */ new WeakMap, a = U(s => {
        const a = [], f = [];
        for (const {target: u, contentRect: {width: d, height: g}} of s) if (u === o) d || g ? (l || (n.ce(), 
        r.ce()), l = !0, e.G(4, g), t.G(4, d)) : l = !1; else if (u.offsetParent) {
            const e = i.get(u), t = c.get(u);
            null != e && a.push([ e, g ]), null != t && f.push([ t, d ]);
        }
        a.length && e.G(3, a), f.length && t.G(3, f);
    });
    return {
        async pe(e, t) {
            await s[0] && (e ? r : n).de(t);
        },
        ge(l, i = l.parentElement) {
            a.se(o = i);
            const c = (e, t) => J(e, i, i, t, t && "rtl" === getComputedStyle(i).direction, () => {
                const e = t ? "overflowX" : "overflowY", o = i.style, n = o[e];
                o[e] = "hidden", w(() => {
                    o[e] = n;
                });
            });
            n = c(e, !1), r = c(t, !0), s[1](!0);
        },
        M() {
            a.ie(), n && n.ie(), r && r.ie(), s[1](!1), s = S();
        },
        he: (e, t, o) => (null != t && i.set(e, t), null != o && c.set(e, o), a.se(e), () => {
            i.delete(e), c.delete(e), a.le(e);
        }),
        me() {
            n && n.ae(), r && r.ae();
        }
    };
}, G = (e, t) => {
    e.pe(() => t);
}, K = (e, t, o) => {
    G(e, o + t.H());
}, N = (e, t, o, {align: n, smooth: r, offset: s = 0} = {}) => {
    if (o = $(o, 0, t.A() - 1), "nearest" === n) {
        const e = t.i(o), r = t.H();
        if (e < r) n = "start"; else {
            if (!(e + t.u(o) > r + t.o())) return;
            n = "end";
        }
    }
    e.pe(() => s + e.we() + t.i(o) + ("end" === n ? t.u(o) - t.o() : "center" === n ? (t.u(o) - t.o()) / 2 : 0), r);
}, Q = (e, t, o, n, r, s, l) => {
    const i = t.A(), c = o.te(), a = o.oe();
    r = $(r, 0, i - 1);
    const f = A(n, c, a), u = H(f, r, a), h = u < 0 ? -1 : f[u], p = () => o.i(c) + (h < 0 || h === r ? 0 : o.i(h + 1) - o.i(h)), m = () => o.i(i) - o.i(a);
    if ("nearest" === s) {
        if (r < c || r >= a) return;
        const e = p(), o = t.H() + e, n = t.o() - e - m(), l = t.u(r);
        let i = t.i(r);
        if (h === r) {
            const e = (u + 1 < f.length ? f[u + 1] : a) - 1;
            i = g(i, d(o, t.i(e) + t.u(e) - l));
        }
        if (i < o) s = "start"; else {
            if (!(i + l > o + n)) return;
            s = "end";
        }
    }
    e.pe(l, () => {
        const e = p(), o = t.u(r) - (t.o() - e - m());
        return t.i(r) - e + ("end" === s ? o : "center" === s ? o / 2 : 0);
    });
}, Z = z ? r : o, ee = "current", te = (e, t) => {
    if (Array.isArray(e)) for (const o of e) te(o, t); else null == e || "boolean" == typeof e || t.push(e);
}, oe = (e, t) => {
    const o = e.key;
    return null != o ? o : "_" + t;
}, ne = e => {
    const t = i(null);
    return t.current || (t.current = e());
}, re = e => {
    const t = i(e);
    return Z(() => {
        t[ee] = e;
    }, [ e ]), t;
}, se = /*#__PURE__*/ t(({ve: e, _e: t, Se: o, ze: n, ye: r, be: l, xe: a, Ie: f}) => {
    const u = i(null);
    Z(() => t(u[ee], o), [ o ]);
    const d = s(() => {
        const e = {
            contain: "layout style",
            position: r && f ? void 0 : "absolute",
            [a ? "height" : "width"]: "100%",
            [a ? "top" : "left"]: 0,
            [a ? "insetInlineStart" : "top"]: n,
            visibility: !r || f ? void 0 : "hidden"
        };
        return a && (e.display = "inline-flex"), e;
    }, [ n, r, f, a ]);
    /* @__PURE__ */
    return c(l, "string" == typeof l ? {
        ref: u,
        style: d,
        children: e
    } : {
        ref: u,
        style: d,
        index: o,
        children: e
    });
}), le = (e, t) => s(() => {
    if ("function" == typeof e) return [ o => e(t[o], o), t.length ];
    const o = (e => {
        const t = [];
        return te(e, t), t;
    })(e);
    return [ e => o[e], o.length ];
}, [ e, t ]), ie = /*#__PURE__*/ e(({children: e, data: t, bufferSize: o, itemSize: r, shift: s, horizontal: f, keepMounted: u, cache: d, startMargin: g = 0, ssrCount: h, as: p = "div", item: $ = "div", scrollRef: w, onScroll: v, onScrollEnd: S, onResize: z, followEnd: y, followEndThreshold: b = 0, onFollowEndChange: x, deferDuring: E, scrollEndDelay: T = 150, anchorStartMargin: O, onDiagnostic: M}, C) => {
    "use no memo";
    const [L, A] = le(e, t), H = i(null), P = i(!!h), W = re(v), D = re(S), q = re(z), B = re(x), F = re(M), [U, j, J, Y] = ne(() => {
        const e = !!f, t = R(A, r, d), o = k(t, h);
        return [ o, t, V(o, e), e ];
    }), X = U.V, Q = "gesture" === E;
    X._ = Q, X.S = !!y, X.I = b, X.k = T, X.T = (e, t) => B.current && B.current(e, t), 
    X.R = M ? (e, t) => F.current && F.current(e, t) : null, A !== U.A() && U.G(5, [ A, s ]), 
    g !== U.D() && U.G(O ? 13 : 6, g);
    const [te, ie] = l(U.C, void 0, U.C), ce = U.W(), ae = U.t() - (Q ? U.q() : 0), fe = [], ue = e => {
        const t = L(e);
        /* @__PURE__ */
        return c(se, {
            _e: J.he,
            Se: e,
            ze: U.i(e),
            ye: U.L(e),
            be: $,
            ve: t,
            xe: Y,
            Ie: P[ee]
        }, oe(t, e));
    };
    Z(() => {
        P[ee] = !1, U.X(1, e => {
            e ? a(ie) : ie();
        }), U.X(4, () => {
            W.current && W.current(U.H());
        }), U.X(8, () => {
            D.current && D.current();
        }), U.X(2, () => {
            q.current && q.current();
        });
        const e = H[ee];
        return w ? _(() => {
            w.current && J.ge(e, w[ee]);
        }) : J.ge(e), () => {
            U.M(), J.M();
        };
    }, []);
    const de = i(!1);
    if (Z(() => {
        if (y) if (de.current) {
            const e = w ? w[ee] : H[ee]?.parentElement, t = !!e && e.scrollHeight - e.clientHeight - e.scrollTop <= b + 1;
            U.J(t, "api");
        } else U.J(!0, "api"); else U.J(!1, "api");
        de[ee] = !0;
    }, [ !!y ]), Z(() => {
        J.me();
    }, [ te ]), n(C, () => ({
        get cache() {
            return j.N();
        },
        get scrollOffset() {
            return U.H();
        },
        get scrollSize() {
            return I(U);
        },
        get viewportSize() {
            return U.o();
        },
        findItemIndex: e => j.K(e - U.D()),
        getItemOffset: U.i,
        getItemSize: U.u,
        scrollToIndex: (e, t) => N(J, U, e, t),
        scrollTo: e => G(J, e),
        scrollBy: e => K(J, U, e),
        scrollToEnd: e => J.$e(e && e.smooth),
        get isFollowingEnd() {
            return U.j();
        },
        get isUserScrolling() {
            return U.B();
        },
        get pendingJump() {
            return U.q();
        }
    }), []), u) {
        const e = new Set(u);
        for (let [t, n] = U.l(o); t <= n; t++) e.add(t);
        m([ ...e ]).forEach(e => {
            e < A && fe.push(ue(e));
        });
    } else for (let [e, t] = U.l(o); e <= t; e++) fe.push(ue(e));
    /* @__PURE__ */
    return c(p, {
        ref: H,
        style: {
            contain: "size style",
            overflowAnchor: "none",
            flex: "none",
            position: "relative",
            width: Y ? ae : "100%",
            height: Y ? "100%" : ae,
            pointerEvents: ce ? "none" : void 0
        },
        children: fe
    });
}), ce = /*#__PURE__*/ e(({children: e, data: t, bufferSize: o, itemSize: n, shift: r, horizontal: s, keepMounted: l, cache: i, ssrCount: a, item: f, onScroll: u, onScrollEnd: d, onResize: g, style: h, ...p}, $) => /* @__PURE__ */ c("div", {
    ...p,
    style: {
        display: "block",
        [s ? "overflowX" : "overflowY"]: "auto",
        contain: "strict",
        width: "100%",
        height: "100%",
        ...h
    },
    children: /* @__PURE__ */ c(ie, {
        ref: $,
        data: t,
        bufferSize: o,
        itemSize: n,
        shift: r,
        horizontal: s,
        keepMounted: l,
        cache: i,
        ssrCount: a,
        item: f,
        onScroll: u,
        onScrollEnd: d,
        onResize: g,
        children: e
    })
})), ae = /*#__PURE__*/ e(({children: e, data: t, bufferSize: o, itemSize: r, shift: s, horizontal: f, cache: u, ssrCount: d, as: g = "div", item: h = "div", onScroll: p, onScrollEnd: $, onResize: m}, w) => {
    "use no memo";
    const [v, _] = le(e, t), S = i(null), z = re(p), y = re($), b = re(m), x = i(!!d), [I, E, T, O] = ne(() => {
        const e = !!f, t = R(_, r, u), o = k(t, d);
        return [ o, t, Y(o, e), e ];
    });
    _ !== I.A() && I.G(5, [ _, s ]);
    const [M, C] = l(I.C, void 0, I.C), L = I.W(), A = I.t(), H = [];
    Z(() => (x[ee] = !1, I.X(1, e => {
        e ? a(C) : C();
    }), I.X(4, () => {
        z.current && z.current();
    }), I.X(8, () => {
        y.current && y.current();
    }), I.X(2, () => {
        b.current && b.current();
    }), T.ge(S[ee]), () => {
        I.M(), T.M();
    }), []), Z(() => {
        T.me();
    }, [ M ]), n(w, () => ({
        get cache() {
            return E.N();
        },
        get scrollOffset() {
            return I.H();
        },
        get viewportSize() {
            return I.o();
        },
        findItemIndex: e => E.K(e - I.D()),
        getItemOffset: I.i,
        getItemSize: I.u,
        scrollToIndex: (e, t) => N(T, I, e, t)
    }), []);
    for (let [e, t] = I.l(o); e <= t; e++) {
        const t = v(e);
        H.push(/* @__PURE__ */ c(se, {
            _e: T.he,
            Se: e,
            ze: I.i(e),
            ye: I.L(e),
            be: h,
            ve: t,
            xe: O,
            Ie: x[ee]
        }, oe(t, e)));
    }
    /* @__PURE__ */
    return c(g, {
        ref: S,
        style: {
            contain: "size style",
            overflowAnchor: "none",
            flex: "none",
            position: "relative",
            width: O ? A : "100%",
            height: O ? "100%" : A,
            pointerEvents: L ? "none" : void 0
        },
        children: H
    });
}), fe = /*#__PURE__*/ t(({ke: {Ee: e, Te: t, Re: o, Oe: n, Me: r, Ce: s, Le: l, Ae: a}, ve: f, He: u, Pe: d, We: g, _e: h}) => {
    const p = i(null);
    return Z(() => {
        if (null != n || null != r) return h(p[ee], n, r);
    }, [ n, r, h ]), /* @__PURE__ */ c("div", {
        ref: p,
        role: s,
        "aria-colindex": e + 1,
        "aria-rowspan": t,
        "aria-colspan": o,
        "aria-sort": l,
        style: a,
        children: f(u, d, {
            rowIndex: g,
            colIndex: e
        })
    });
}), ue = /*#__PURE__*/ t(({ke: {De: e, qe: t, Ae: o}, ve: n, He: r, Be: s, _e: l}) => /* @__PURE__ */ c("div", {
    role: "row",
    "aria-rowindex": e + 1,
    style: o,
    children: t.map(t => /* @__PURE__ */ c(fe, {
        ke: t,
        ve: n,
        He: r,
        Pe: M(s, t.Ee),
        We: e,
        _e: l
    }, t.Ee))
})), de = ({ke: {Fe: e, Ae: t}, ve: o, Ue: n, Be: r, _e: s}) => /* @__PURE__ */ c("div", {
    role: "rowgroup",
    style: t,
    children: e.map(e => /* @__PURE__ */ c(ue, {
        ke: e,
        ve: o,
        He: M(n, e.De),
        Be: r,
        _e: s
    }, e.De))
}), ge = /*#__PURE__*/ e(({children: e, rows: t, cols: o, rowHeight: r, colWidth: f, headerRows: h, sectionRows: p, footerRows: w, headerCols: v, footerCols: S, spans: z, keepMounted: y, bufferSize: b, gap: x = 0, ariaSort: E, onVerticalScroll: T, onHorizontalScroll: R, onScrollEnd: P, onResize: U, style: j, ...J}, V) => {
    "use no memo";
    const Y = i(null), G = re(T), K = re(R), N = re(P), te = re(U), [oe, se, le, ie, ce] = ne(() => {
        const e = C(t, r, x), n = C(o, f, x), s = k(e), l = k(n);
        return [ s, l, e, n, X(s, l) ];
    }), ae = s(() => le.ne(t, r), [ t, r ]), fe = s(() => ie.ne(o, f), [ o, f ]), ge = s(() => ((e = u) => {
        const t = /* @__PURE__ */ new Map;
        for (const o of e) {
            const e = o.rowIndex + (o.rowSpan || 1);
            for (let n = o.rowIndex; n < e; n++) {
                const e = t.get(n);
                e ? e.push(o) : t.set(n, [ o ]);
            }
        }
        return t;
    })(z), [ z ]);
    le.ee(h, w), ie.ee(v, S);
    const he = O(t), pe = O(o);
    he !== oe.A() && oe.G(5, [ he ]), pe !== se.A() && se.G(5, [ pe ]), oe.G(9, le.re(ae, oe.P())), 
    se.G(9, ie.re(fe, se.P()));
    const $e = () => oe.C() + se.C(), [me, we] = l($e, void 0, $e), ve = oe.W() || se.W(), _e = oe.i(0), Se = se.i(0), ze = oe.A(), ye = se.A(), be = ((e, t, [o, n], [r, s], l, i = u, c = u, a) => {
        const f = e.p(), h = t.p(), p = e.te(), w = e.oe(), v = t.te(), _ = t.oe();
        o = $(o, p, w), n = d(n, w - 1), r = $(r, v, _), s = d(s, _ - 1);
        const S = A(i, p, w), z = g(v - 1, 0), y = [], b = [], x = [];
        for (const e of c) e.rowIndex < f && e.colIndex < h && (x.push(e), y.push(e.rowIndex));
        const I = x.length, k = H(S, o, w), E = k < 0 ? -1 : S[k];
        E >= 0 && y.push(E);
        const T = W(m(y), f, p, o, n, w);
        for (let e = 0; e < T.length; e++) for (const t of l.get(T[e]) || u) {
            const {rowIndex: l, colIndex: i} = t, c = D(t, f), a = q(t, h);
            if ((e < 1 || T[e - 1] < l) && i < h && (c - l > 1 || a - i > 1)) {
                let e = (l < p || g(l, o) < d(c, n + 1) || w < c || E >= l && E < c) && (i < v || g(i, r) < d(a, s + 1) || _ < a);
                for (let t = 0; !e && t < I; t++) {
                    const o = x[t];
                    e = o.rowIndex >= l && o.rowIndex < c && o.colIndex >= i && o.colIndex < a;
                }
                e && x.push(t);
            }
        }
        for (const {rowIndex: e, colIndex: t} of x) {
            const o = H(S, e, w);
            y.push(e), o >= 0 && y.push(S[o]), b.push(t);
        }
        m(y), m(b);
        const R = W(y, f, p, o, n, w), O = W(b, h, v, r, s, _), M = R.length, C = O.length, P = /* @__PURE__ */ new Map, U = [], j = [];
        for (const e of x) {
            const t = D(e, f), o = q(e, h);
            U.push(t), j.push(o);
            const n = O.indexOf(e.colIndex);
            for (let r = R.indexOf(e.rowIndex); r < M && R[r] < t; r++) {
                const t = R[r] * h;
                for (let r = n; r < C && O[r] < o; r++) P.set(t + O[r], e);
            }
        }
        const J = [];
        for (const e of O) J.push(!t.Z(e) && null);
        const V = [], Y = e.i(p), X = [];
        let G = X;
        const K = L.get(e), N = /* @__PURE__ */ new Map;
        for (const l of R) {
            const i = l < p, c = l >= w, u = H(S, l, w), d = i ? 0 : c ? w : u < 0 ? -1 : S[u];
            if (l === d) {
                const e = i ? p : c ? f : u + 1 < S.length ? S[u + 1] : w;
                U.push(e);
                const t = [];
                X.push({
                    je: i ? -1 : c ? -2 : -3 - d,
                    Fe: t,
                    Ae: F(d, e, i || c ? 0 : null, c ? "bottom" : "top", 4)
                }), G = t;
            } else d < 0 && (G = X);
            const $ = u >= 0 && l === d, m = i || c || l === E || l >= o && l <= n, y = $ ? Y : null, b = l * h, x = K && K.get(l), I = x && x.qe, k = [];
            let T = 0, R = !e.Z(l) && null, M = l + 1, L = !1;
            for (let e = 0; e < C; e++) {
                const o = O[e], n = o < v, c = o >= _, u = n || c || o >= r && o <= s, d = P.get(b + o);
                if (d ? d.rowIndex === l && d.colIndex === o : m && u) {
                    const r = d ? D(d, f) : l + 1, s = d ? q(d, h) : o + 1, u = r - l, p = s - o, m = u > 1, w = p > 1, v = m || w;
                    let _, S;
                    M = g(M, r);
                    const y = n ? t.i(o) : null, b = c ? t.i(h) - t.i(s) : null;
                    !1 !== R || m || (_ = l, R = !0), !1 !== J[e] || w || (S = o, J[e] = !0);
                    const x = i ? "columnheader" : o === z && (n || $) ? "rowheader" : "cell", E = v ? u : void 0, O = v ? p : void 0, C = "cell" !== x && a && a.rowIndex === l && a.colIndex === o ? a.order : void 0;
                    let A;
                    if (I) {
                        const e = I.length;
                        for (;T < e && I[T].Ee < o; ) T++;
                        T < e && I[T].Ee === o && (A = I[T]);
                    }
                    if (!A || A.Te !== E || A.Re !== O || A.Je !== y || A.Ve !== b || A.Oe !== _ || A.Me !== S || A.Ce !== x || A.Le !== C) {
                        let e = "1/l" + o;
                        v && (e += "/l" + r + "/l" + s);
                        const t = {
                            contain: "layout style",
                            display: "grid",
                            gridArea: e
                        };
                        m && (t.height = "0px", t.minHeight = "100%", t.zIndex = 1), w && (t.width = "0px", 
                        t.minWidth = "100%"), (n || c) && (t[n ? "insetInlineStart" : "insetInlineEnd"] = (n ? y : b) + "px", 
                        t.position = "sticky", t.zIndex = 2), A = {
                            Ee: o,
                            Te: E,
                            Re: O,
                            Oe: _,
                            Me: S,
                            Ce: x,
                            Le: C,
                            Ae: t,
                            Je: y,
                            Ve: b
                        }, L = !0;
                    }
                    k.push(A);
                }
            }
            if (V.push(R), k.length) {
                const e = x && !L && x.qe.length === k.length && x.Ye === y ? x : {
                    De: l,
                    qe: k,
                    Ae: F(l, M, y, "top", 3),
                    Ye: y
                };
                N.set(l, e), G.push(e);
            }
        }
        return L.set(e, N), {
            Xe: B(e, R, V, m(U), "max-content", f),
            Ge: B(t, O, J, m(j), "minmax(max-content,auto)", h),
            Ke: X
        };
    })(le, ie, oe.l(b), se.l(b), ge, p, y, E), xe = re(e => ((e, t, o, n, r, s = u, {rowIndex: l, colIndex: i, rowAlign: c, colAlign: a}) => {
        null != l && Q(e, t, n, s, l, c, !1), null != i && Q(e, o, r, u, i, a, !0);
    })(ce, oe, se, le, ie, p, e));
    return Z(() => {
        const e = e => {
            e ? a(we) : we();
        };
        oe.X(1, e), se.X(1, e);
        let t = !1;
        oe.X(4, () => {
            t = !0, G.current && G.current(oe.H());
        }), se.X(4, () => {
            t = !0, K.current && K.current(se.H());
        });
        const o = () => {
            !t || oe.W() || se.W() || (t = !1, N.current && N.current());
        };
        let n;
        oe.X(8, o), se.X(8, o);
        const r = () => {
            n || (n = !0, _(() => {
                n = !1, te.current && te.current();
            }));
        };
        return oe.X(2, r), se.X(2, r), ce.ge(Y[ee]), () => {
            oe.M(), se.M(), ce.M();
        };
    }, []), Z(() => {
        ce.me();
    }, [ me ]), n(V, () => ({
        get verticalScrollOffset() {
            return oe.H();
        },
        get horizontalScrollOffset() {
            return se.H();
        },
        get scrollHeight() {
            return I(oe);
        },
        get scrollWidth() {
            return I(se);
        },
        get viewportHeight() {
            return oe.o();
        },
        get viewportWidth() {
            return se.o();
        },
        findRowIndex: le.K,
        findColIndex: ie.K,
        getRowOffset: oe.i,
        getColOffset: se.i,
        getRowSize: oe.u,
        getColSize: se.u,
        scrollToIndex: e => xe[ee](e),
        scrollTo: ({vertical: e, horizontal: t}) => ((e, t, o) => {
            null != t && e.pe(!1, () => t), null != o && e.pe(!0, () => o);
        })(ce, e, t),
        scrollBy: ({vertical: e, horizontal: t}) => ((e, t, o, n, r) => {
            if (null != n) {
                const o = n + t.H();
                e.pe(!1, () => o);
            }
            if (null != r) {
                const t = r + o.H();
                e.pe(!0, () => t);
            }
        })(ce, oe, se, e, t)
    }), []), /* @__PURE__ */ c("div", {
        role: "table",
        "aria-rowcount": ze,
        "aria-colcount": ye,
        ...J,
        style: {
            overflow: "auto",
            contain: "strict",
            width: "100%",
            height: "100%",
            ...j
        },
        children: /* @__PURE__ */ c("div", {
            ref: Y,
            style: {
                contain: "size style",
                overflowAnchor: "none",
                flex: "none",
                display: "grid",
                gridTemplateRows: be.Xe,
                gridTemplateColumns: be.Ge,
                gap: x,
                marginTop: _e,
                marginInlineStart: Se,
                height: I(oe) - _e,
                pointerEvents: ve ? "none" : void 0
            },
            children: be.Ke.map(n => "Fe" in n ? /* @__PURE__ */ c(de, {
                ke: n,
                ve: e,
                Ue: t,
                Be: o,
                _e: ce.he
            }, n.je) : /* @__PURE__ */ c(ue, {
                ke: n,
                ve: e,
                He: M(t, n.De),
                Be: o,
                _e: ce.he
            }, n.De))
        })
    });
}), he = (e, t) => t ? `calc(${100 * e}% + ${t}px)` : 100 * e + "%", pe = /*#__PURE__*/ t(({ve: e, _e: t, Se: o, ze: n, Ne: r, Qe: l, ye: a}) => {
    const f = i(null);
    Z(() => t(f[ee], o), [ o ]);
    const u = s(() => ({
        contain: "layout style",
        position: "absolute",
        top: n,
        insetInlineStart: r,
        width: l,
        visibility: a ? "hidden" : void 0
    }), [ n, r, l, a ]);
    /* @__PURE__ */
    return c("div", {
        ref: f,
        style: u,
        children: e
    });
}), $e = /*#__PURE__*/ e(({children: e, data: t, lanes: o, gap: r, itemSize: s, bufferSize: f, keepMounted: u, cache: h, onScroll: p, onScrollEnd: $, onResize: w, style: v, ..._}, S) => {
    "use no memo";
    const z = i(null), y = re(p), b = re($), x = re(w), [R, O, M] = ne(() => {
        const e = ((e, t, o = 0, n, r) => {
            let s = g(t, 1), l = r && r[1] || n || 40, i = -1, c = n ? void 0 : /* @__PURE__ */ new Set, a = !n;
            const f = r && r[0], u = f ? E(f.slice(0, d(e, f.length)), g(0, e - f.length)) : E([], e), h = [], p = [], $ = [], w = e => {
                const t = u[e];
                return -1 === t ? l : t;
            }, v = t => {
                if (t = d(t, e - 1), i >= t) return;
                const n = [], r = [];
                for (let e = 0; e < s; e++) n.push(0), r.push(-1);
                for (let e = i, t = s; e >= 0 && t; e--) {
                    const o = p[e];
                    -1 === r[o] && (r[o] = e, n[o] = h[e] + w(e), t--);
                }
                for (;i < t; ) {
                    const e = ++i;
                    let t = 0, l = 1 / 0, c = 1 / 0;
                    for (let e = 0; e < s; e++) {
                        const s = n[e] + (r[e] >= 0 ? o : 0);
                        (s < l || s === l && r[e] < c) && (t = e, l = s, c = r[e]);
                    }
                    h[e] = l, p[e] = t, n[t] = l + w(e), r[t] = e, $[e] = g(e ? $[e - 1] : 0, n[t]);
                }
            }, _ = t => t >= e ? z() : (v(t), h[t]), S = e => (v(e), $[e]), z = () => e ? S(e - 1) : 0, y = t => {
                if (!e) return 0;
                const o = T(S, e, t);
                return S(o) <= t ? o + 1 : o;
            };
            return {
                l: (t, o) => {
                    const n = T(_, e, o);
                    return [ d(y(t), n), n ];
                },
                i: _,
                u: w,
                h: (e, t = -1) => u[e] === t,
                v: (t, n, r, f) => {
                    let g = y(r);
                    for (;g > 0 && !n(g - 1); ) g--;
                    for (;g < e && n(g); ) g++;
                    const h = _(g);
                    for (const [e, o] of t) u[e] = o, c && c.add(e), i = d(e - 1, i);
                    let p = _(g) - h;
                    if (c && f) {
                        const e = [];
                        let t = 0;
                        if (c.forEach(n => {
                            const r = u[n];
                            r > 0 && (e.push(r), t += r + o);
                        }), t > f * s) {
                            m(e);
                            const t = e.length, o = t / 2 | 0, n = t % 2 == 0 ? (e[o - 1] + e[o]) / 2 : e[o], s = y(r + p), f = _(s);
                            l = n, i = -1, p += _(s) - f, c = void 0, a = !1;
                        }
                    }
                    return p;
                },
                t: z,
                p: () => e,
                $: t => {
                    const o = t - e;
                    return i = d(t - 1, i), e = t, o > 0 ? E(u, o) : u.splice(o), 0;
                },
                re: (e, t = 0, r) => {
                    if ((e = g(e, 1)) === s && t === o) return;
                    const l = y(r), a = _(l);
                    return s = e, o = t, i = -1, c = n ? void 0 : /* @__PURE__ */ new Set, _(l) - a;
                },
                m: () => a,
                N: () => [ u.slice(), l ],
                Ze: () => s,
                et: () => o,
                tt: e => (v(e), p[e])
            };
        })(t.length, o, r, s, h), n = k(e);
        return [ n, e, V(n, !1) ];
    });
    t.length !== R.A() && R.G(5, [ t.length ]), R.G(9, O.re(o, r, R.P()));
    const [C, L] = l(R.C, void 0, R.C), A = R.W(), H = R.t();
    Z(() => (R.X(1, e => {
        e ? a(L) : L();
    }), R.X(4, () => {
        y.current && y.current(R.H());
    }), R.X(8, () => {
        b.current && b.current();
    }), R.X(2, () => {
        x.current && x.current();
    }), M.ge(z[ee]), () => {
        R.M(), M.M();
    }), []), Z(() => {
        M.me();
    }, [ C ]), n(S, () => ({
        get cache() {
            return O.N();
        },
        get scrollOffset() {
            return R.H();
        },
        get scrollSize() {
            return I(R);
        },
        get viewportSize() {
            return R.o();
        },
        getItemOffset: R.i,
        getItemSize: R.u,
        scrollToIndex: (e, t) => N(M, R, e, t),
        scrollTo: e => G(M, e),
        scrollBy: e => K(M, R, e)
    }), []);
    const P = [], W = O.Ze(), D = O.et(), q = he(1 / W, D / W - D), B = o => {
        const n = e(t[o], o), r = O.tt(o);
        /* @__PURE__ */
        return c(pe, {
            _e: M.he,
            Se: o,
            ze: R.i(o),
            Ne: he(r / W, r * D / W),
            Qe: q,
            ye: R.L(o),
            ve: n
        }, oe(n, o));
    };
    if (u) {
        const e = new Set(u);
        for (let [t, o] = R.l(f); t <= o; t++) e.add(t);
        m([ ...e ]).forEach(e => {
            e < t.length && P.push(B(e));
        });
    } else for (let [e, t] = R.l(f); e <= t; e++) P.push(B(e));
    /* @__PURE__ */
    return c("div", {
        ..._,
        style: {
            display: "block",
            overflowY: "auto",
            contain: "strict",
            width: "100%",
            height: "100%",
            ...v
        },
        children: /* @__PURE__ */ c("div", {
            ref: z,
            style: {
                contain: "size style",
                overflowAnchor: "none",
                flex: "none",
                position: "relative",
                width: "100%",
                height: H,
                pointerEvents: A ? "none" : void 0
            },
            children: P
        })
    });
});

export { ge as VGrid, ce as VList, $e as VMasonry, ie as Virtualizer, ae as WindowVirtualizer };
//# sourceMappingURL=index.js.map