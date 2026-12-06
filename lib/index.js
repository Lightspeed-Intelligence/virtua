"use client";

import { forwardRef as e, memo as t, useEffect as o, useImperativeHandle as n, useLayoutEffect as r, useMemo as s, useReducer as l, useRef as i } from "react";

import { jsx as c } from "react/jsx-runtime";

import { flushSync as a } from "react-dom";

var f, u = [], {min: d, max: g, abs: h, floor: p} = Math, $ = (e, t, o) => d(o, g(t, e)), m = e => e.sort((e, t) => e - t), w = setTimeout, _ = clearTimeout, v = "function" == typeof queueMicrotask ? queueMicrotask : e => {
    Promise.resolve().then(e);
}, S = () => {
    let e;
    return [ new Promise(t => {
        e = t;
    }), e ];
}, z = "undefined" != typeof window, y = e => e.ownerDocument, b = e => e.defaultView, x = () => (null == f && (f = /iP(hone|od|ad)/.test(navigator.userAgent) || "MacIntel" === navigator.platform && navigator.maxTouchPoints > 0), 
f), I = e => g(e.t(), e.o()), k = ({l: e, i: t, u: o, h: n, t: r, p: s, $: l, m: i, _: c}, a = 0) => {
    let f = !!a, u = 1, p = 0, $ = 0, m = 0, w = 0, _ = 0, v = 0, S = 0, z = 0, y = null, b = [ 0, f ? g(a - 1, 0) : -1 ], I = !1, k = !1, E = !1, T = !1;
    const R = {
        v: !1,
        S: !1,
        I: 0,
        k: 150,
        T: null,
        R: null
    }, O = /* @__PURE__ */ new Set, M = () => m - $, C = () => M() + _ + w, L = e => t(e) - _, A = e => {
        if (2 === z) return !0;
        if (y && 1 === z) return e < y[0];
        const t = M(), n = L(e), r = o(e);
        return 1 !== S && 0 === z ? n + r <= t : n < t && n + r < t + p;
    }, H = () => x() && (R.v ? k : 0 !== S), P = () => R.S && E, W = () => {
        P() && (T = !0);
    }, D = e => {
        e && (H() || y && 1 === z ? (_ += e, R.R && R.R("defer", {
            jump: e,
            pending: _
        })) : w += e);
    };
    return {
        O: () => {
            O.clear();
        },
        M: () => u,
        l: (t = 200) => {
            if (!I || f) return b;
            let o, n;
            if (P() && !H() && 1 !== z) {
                const s = r();
                let l = d(C(), s - p);
                i() || (l -= g(0, t)), [o, n] = b = e(g(0, l), g(0, s));
            } else if (v) [o, n] = b; else {
                let r = g(0, C()), s = r + p;
                i() || (t = g(0, t), 1 !== S && (r -= t), 2 !== S && (s += t)), [o, n] = b = e(g(0, r), g(0, s)), 
                y && (o = d(o, y[0]), n = g(n, y[1]));
            }
            return [ g(o, 0), d(n, s() - 1) ];
        },
        C: n,
        i: L,
        u: o,
        L: s,
        A: () => m,
        H: C,
        P: () => 0 !== S,
        o: () => p,
        W: () => $,
        t: r,
        D: () => _,
        q: () => k,
        B: () => 1 === z,
        F: P,
        U: (e, t) => {
            E !== e && (E = e, e || (T = !1), R.R && R.R("follow", {
                on: e,
                reason: t
            }), R.T && R.T(e, t));
        },
        j: R,
        J: (e = !0) => T && e && !H() && 1 !== z ? (T = !1, w = 0, v = 0, [ 0, !1, P() ]) : (v = w, 
        w = 0, [ v, 2 === z, !1 ]),
        V: (e, t) => {
            const o = [ e, t ];
            return O.add(o), () => {
                O.delete(o);
            };
        },
        Y: (t, o) => {
            let s, i, a = 0;
            switch (t) {
              case 1:
                {
                    if (o === m && 0 === z) break;
                    const e = v;
                    v = 0;
                    const t = o - m, n = h(t);
                    e && n < h(e) + 1 || 1 === z || (S = t < 0 ? 2 : 1), f && (f = !1), m = o, a = 4;
                    const s = M();
                    s >= -p && s <= r() && (a += 1, i = n > p);
                    break;
                }

              case 2:
                a = 8, W(), (0 !== S || k || T) && (s = !0, a += 1), S = 0, z = 0, y = null, k = !1;
                break;

              case 10:
                z = 0, y = null, a = 1;
                break;

              case 11:
                k = !0;
                break;

              case 12:
                W(), T && (a = 1);
                break;

              case 14:
                (o !== m || v) && (a = 1, o !== m && (a += 4)), v = 0, m = o;
                break;

              case 3:
                {
                    const e = o.filter(([e, t]) => !n(e, t));
                    if (!e.length) break;
                    D(c(e, A, C(), p)), W(), a = 3, i = !0;
                    break;
                }

              case 4:
                p !== o && (p || (I = i = !0), p = o, a = 3, W(), T && (i = !0));
                break;

              case 5:
                W(), o[1] ? (D(l(o[0], !0)), z = 2, a = 1) : (l(o[0]), a = 1);
                break;

              case 6:
                $ = o;
                break;

              case 13:
                {
                    const e = o - $;
                    $ = o, P() ? W() : m > 0 && D(e), a = 1;
                    break;
                }

              case 7:
                z = 1;
                break;

              case 9:
                null != o && (D(o), a = 1);
                break;

              case 8:
                y = e(o, o + p), a = 1;
            }
            a && (u = 1 + (2147483647 & u), s && _ && (w += _, _ = 0), O.forEach(([e, t]) => {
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
        X: t => T(h, e, t),
        i: h,
        u,
        h: (e, t = -1) => a[e] === t,
        _: (t, o, i, c) => {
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
        G: () => [ a.slice(), n ]
    };
}, O = e => "number" == typeof e ? e : e.length, M = (e, t) => "number" == typeof e ? t : e[t], C = (e, t, o = 0) => {
    let n = O(e);
    const r = "number" == typeof t, s = "auto" === t;
    let l = (r ? t : 40) + o, i = -1, c = 0, a = s, f = 0, u = 0, h = null;
    const w = [], _ = [], v = [], S = e => s || !!v[e], z = () => {
        w.length || E(w, n);
    }, y = e => {
        const t = w[e];
        return -1 === t ? l : t;
    }, b = e => {
        if (!n) return 0;
        if (!w.length) return e * l;
        if (i >= e) return _[e];
        i < 0 && (_[0] = 0, i = 0);
        let t = i, o = _[t];
        for (;t < e; ) o += y(t), _[++t] = o;
        return i = e, o;
    }, x = (e, t) => {
        w[e] = t, i = d(e, i);
    }, I = e => w.length ? T(b, n, e) : l ? $(p(e / l), 0, n - 1) : 0, k = () => d(f, n), R = () => g(n - u, k()), M = e => (w.length ? y(e) : l) - o;
    return {
        l: (e, t) => {
            const r = b(k()), s = b(n) - b(R()), l = e + (r ? r - o : 0);
            return [ I(l), I(g(l, t - (s ? s - o : 0))) ];
        },
        X: I,
        i: b,
        u: M,
        _: (e, t, n, r) => {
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
        K: S,
        N: (e = 0, t = 0) => {
            f = e, u = t;
        },
        Z: k,
        ee: R,
        te: (e, t) => "number" == typeof t ? r ? t : null : r || s || "auto" === t ? null : e.map(e => null != e ? e[t] : null),
        oe: (e, t) => {
            if (null == e) return;
            if ("number" == typeof e) {
                const n = e + o;
                if (n === l) return;
                const r = I(t) * (n - l);
                return l = n, r;
            }
            if (e === h && n === v.length) return;
            h = e, v.length = n, z();
            const r = I(t), s = b(r);
            let i;
            for (let t = 0; t < n; t++) {
                const n = e[t], r = "number" != typeof n;
                if (!r || !v[t]) {
                    v[t] = r;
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
        ne(o) {
            (t || (t = new (b(y(o)).ResizeObserver)(e))).observe(o);
        },
        re(e) {
            t.unobserve(e);
        },
        se() {
            t && t.disconnect();
        }
    };
}, j = [ "ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " " ], J = (e, t, o, n, r, s, l) => {
    let i, c, a, f = 0, u = 0, d = 0, p = !1, $ = !1, m = !1, S = !1, z = !1, y = 0, b = !1, I = 0, k = 0;
    const E = e.j, T = o.ownerDocument, R = T && T.defaultView, O = Date.now, M = n ? "scrollLeft" : "scrollTop", C = n ? "left" : "top", L = (e, t = {}) => {
        E.R && E.R(e, t);
    }, A = e => r ? -e : e, H = () => A(o[M]), P = () => g(0, n ? o.scrollWidth - o.clientWidth : o.scrollHeight - o.clientHeight), W = () => P() - H() <= E.I + 1, D = (e, t) => {
        o.scrollTo({
            [C]: A(e),
            behavior: t ? "smooth" : "instant"
        });
    }, q = t => {
        const o = H();
        y = o, c = h(o - t) < 1 ? void 0 : o, e.Y(14, o);
    }, B = () => {
        _(a), R && R.cancelAnimationFrame(I);
    }, F = () => {
        if ($ || m && !(E.v && m && O() - u > 3e3)) return $ = !1, L("scroll_end_rearm", {
            touching: m
        }), void U();
        if (m && (m = !1, L("stale_touch")), E.v && k < 2 && R && !T.hidden) return k++, 
        void (I = R.requestAnimationFrame(F));
        S = b = !1;
        const t = e.q();
        e.Y(2), t && L("gesture_end"), E.S && !e.F() && W() && e.U(!0, "end");
    }, U = (e = E.k) => {
        B(), k = 0, a = w(F, e);
    }, J = () => {
        e.q() || L("gesture_start"), e.Y(11);
    }, V = () => {
        i && i(), e.B() && (L("manual_cancel"), e.Y(10));
    }, Y = () => {
        f = O();
        const t = H(), o = t - y;
        y = t;
        const n = null != c && h(t - c) < 1;
        if (c = void 0, n) return L("echo", {
            offset: t
        }), void (e.q() && U());
        S && (z = !0);
        const r = m || S || $ || p || f - d < 1e3;
        E.v && r && J(), E.S && !e.B() && (!m && t > P() && (b = !0), W() ? e.F() || e.U(!0, "end") : o < 0 && e.F() && !b && e.U(!1, r ? "gesture" : "native")), 
        l && e.Y(6, l()), e.Y(1, t), E.v && !m && !$ && e.F() && e.q() && (b || P() - t <= 1) ? U(0) : U();
    }, X = t => {
        if (t.ctrlKey) return;
        if (V(), d = O(), b = !1, $ || !e.P()) return;
        const o = O() - f;
        150 > o && 50 < o && (n ? t.deltaX : t.deltaY) && ($ = !0);
    }, G = t => {
        u = d = O();
        const o = t ? t.touches : void 0;
        o && o.length || m && (m = !1, x() && (S = !0), E.v && (e.q() ? U() : (S = !1, e.Y(12))));
    }, K = e => {
        m = !0, u = O(), S = z = b = !1, V();
        const o = e.target;
        if (o && o !== t && o.addEventListener) {
            const e = t => {
                o.removeEventListener("touchend", e), o.removeEventListener("touchcancel", e), G(t);
            };
            o.addEventListener("touchend", e, {
                passive: !0
            }), o.addEventListener("touchcancel", e, {
                passive: !0
            });
        }
    }, N = () => {
        u = O(), E.v && J();
    }, Q = () => {
        !1 !== T.hidden && (m = $ = p = !1);
    }, Z = e => {
        e.target === t && (p = !0, V());
    }, ee = () => {
        p && (p = !1, d = O());
    }, te = e => {
        j.includes(e.key) && (d = O());
    };
    return t.addEventListener("scroll", Y), t.addEventListener("wheel", X, {
        passive: !0
    }), t.addEventListener("touchstart", K, {
        passive: !0
    }), t.addEventListener("touchmove", N, {
        passive: !0
    }), t.addEventListener("touchend", G, {
        passive: !0
    }), t.addEventListener("touchcancel", G, {
        passive: !0
    }), t.addEventListener("pointerdown", Z, {
        passive: !0
    }), t.addEventListener("keydown", te, {
        passive: !0
    }), R && (R.addEventListener("pagehide", Q), R.addEventListener("pointerup", ee, {
        passive: !0
    }), T.addEventListener("visibilitychange", Q)), y = H(), {
        le: Y,
        se: () => {
            t.removeEventListener("scroll", Y), t.removeEventListener("wheel", X), t.removeEventListener("touchstart", K), 
            t.removeEventListener("touchmove", N), t.removeEventListener("touchend", G), t.removeEventListener("touchcancel", G), 
            t.removeEventListener("pointerdown", Z), t.removeEventListener("keydown", te), R && (R.removeEventListener("pagehide", Q), 
            R.removeEventListener("pointerup", ee), T.removeEventListener("visibilitychange", Q)), 
            B();
        },
        ie: () => {
            const t = !m, [n, r, l] = e.J(t);
            if (l) {
                const e = H(), t = P();
                return h(t - e) >= 1 && (D(t), L("pin", {
                    from: e,
                    to: t
                })), void q(e);
            }
            if (!n) return;
            z && s && (L("momentum_hack", {
                jump: n
            }), s()), z = !1;
            const c = e.A(), a = c + n, f = e.W() + e.t() - e.o(), u = H();
            a <= 0 || a >= f || c >= f ? D(a) : o.scrollBy({
                [C]: A(n),
                behavior: "instant"
            }), L("flush", {
                jump: n,
                from: c,
                to: a
            }), E.v ? q(u) : y = H(), r && (i && i(), e.o() > e.t() && e.Y(1, H()));
        },
        ce: W,
        ae: t => {
            V(), e.U(!0, "api");
            const o = H(), n = P();
            t && h(n - o) >= 1 ? (e.Y(7), D(n, !0), U()) : e.Y(12);
        },
        fe: (t, o) => {
            let n, r, s;
            i && i(), E.S && e.U(!1, "api");
            const l = i = () => {
                n = !0, _(r), s && s(), i === l && (i = void 0);
            }, c = () => {
                if (n) return;
                if (e.o() && (_(r), r = w(l, 150)), o) {
                    for (let [t, o] = e.l(0); t <= o; t++) if (e.C(t)) return;
                    l();
                }
                e.Y(7);
                const s = t();
                L("manual_scroll", {
                    to: s,
                    smooth: !!o
                }), D(s, o);
            };
            o && e.Y(8, t()), (() => {
                if (n) return;
                let t;
                s = e.V(2, () => {
                    t || (t = !0, v(() => {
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
        for (const {target: c, contentRect: {width: a, height: f}} of r) if (c === o) a || f ? (s || n.le(), 
        s = !0, e.Y(4, t ? a : f)) : s = !1; else if (c.offsetParent) {
            const e = l.get(c);
            null != e && i.push([ e, t ? a : f ]);
        }
        i.length && e.Y(3, i);
    });
    return {
        ue(s, l = s.parentElement) {
            i.ne(o = l), n = J(e, l, l, t, t && "rtl" === getComputedStyle(l).direction, () => {
                const e = t ? "overflowX" : "overflowY", o = l.style, n = o[e];
                o[e] = "hidden", w(() => {
                    o[e] = n;
                });
            }), r[1](!0);
        },
        O() {
            i.se(), n && n.se(), r[1](!1), r = S();
        },
        de: (e, t) => (l.set(e, t), i.ne(e), () => {
            l.delete(e), i.re(e);
        }),
        async ge(e, t) {
            await r[0] && n.fe(e, t);
        },
        async he(e) {
            await r[0] && n.ae(e);
        },
        pe() {
            n && n.ie();
        },
        $e: e.W
    };
}, Y = (e, t) => {
    let o, n, r, s, l, i = S();
    const c = /* @__PURE__ */ new WeakMap, a = U(n => {
        const r = [];
        for (const {target: e, contentRect: {width: s, height: i}} of n) if (e === o) l && l(); else if (e.offsetParent) {
            const o = c.get(e);
            null != o && r.push([ o, t ? s : i ]);
        }
        r.length && e.Y(3, r);
    });
    return {
        ue(c) {
            const f = y(c), u = b(f), d = o = f.scrollingElement, g = t && "rtl" === getComputedStyle(d).direction, h = (e, t, o, n, r = 0) => {
                const s = n ? "offsetLeft" : "offsetTop", l = r + (g ? t.clientWidth - e[s] - e.offsetWidth : e[s]), i = e.offsetParent;
                return e !== o && i ? h(i, t, o, n, l) : l;
            }, p = s = () => h(c, d, f.body, t), $ = l = () => {
                e.Y(4, d[t ? "clientWidth" : "clientHeight"]);
            };
            u.addEventListener("resize", $), a.ne(d), r = () => {
                u.removeEventListener("resize", $);
            }, n = J(e, u, d, t, g, null, p), i[1](!0);
        },
        O() {
            r && r(), a.se(), n && n.se(), i[1](!1), i = S();
        },
        de: (e, t) => (c.set(e, t), a.ne(e), () => {
            c.delete(e), a.re(e);
        }),
        async ge(e, t) {
            await i[0] && n.fe(e, t);
        },
        async he(e) {
            await i[0] && n.ae(e);
        },
        pe() {
            n && n.ie();
        },
        $e: () => s()
    };
}, X = (e, t) => {
    let o, n, r, s = S(), l = !0;
    const i = /* @__PURE__ */ new WeakMap, c = /* @__PURE__ */ new WeakMap, a = U(s => {
        const a = [], f = [];
        for (const {target: u, contentRect: {width: d, height: g}} of s) if (u === o) d || g ? (l || (n.le(), 
        r.le()), l = !0, e.Y(4, g), t.Y(4, d)) : l = !1; else if (u.offsetParent) {
            const e = i.get(u), t = c.get(u);
            null != e && a.push([ e, g ]), null != t && f.push([ t, d ]);
        }
        a.length && e.Y(3, a), f.length && t.Y(3, f);
    });
    return {
        async ge(e, t) {
            await s[0] && (e ? r : n).fe(t);
        },
        ue(l, i = l.parentElement) {
            a.ne(o = i);
            const c = (e, t) => J(e, i, i, t, t && "rtl" === getComputedStyle(i).direction, () => {
                const e = t ? "overflowX" : "overflowY", o = i.style, n = o[e];
                o[e] = "hidden", w(() => {
                    o[e] = n;
                });
            });
            n = c(e, !1), r = c(t, !0), s[1](!0);
        },
        O() {
            a.se(), n && n.se(), r && r.se(), s[1](!1), s = S();
        },
        de: (e, t, o) => (null != t && i.set(e, t), null != o && c.set(e, o), a.ne(e), () => {
            i.delete(e), c.delete(e), a.re(e);
        }),
        pe() {
            n && n.ie(), r && r.ie();
        }
    };
}, G = (e, t) => {
    e.ge(() => t);
}, K = (e, t, o) => {
    G(e, o + t.A());
}, N = (e, t, o, {align: n, smooth: r, offset: s = 0} = {}) => {
    if (o = $(o, 0, t.L() - 1), "nearest" === n) {
        const e = t.i(o), r = t.A();
        if (e < r) n = "start"; else {
            if (!(e + t.u(o) > r + t.o())) return;
            n = "end";
        }
    }
    e.ge(() => s + e.$e() + t.i(o) + ("end" === n ? t.u(o) - t.o() : "center" === n ? (t.u(o) - t.o()) / 2 : 0), r);
}, Q = (e, t, o, n, r, s, l) => {
    const i = t.L(), c = o.Z(), a = o.ee();
    r = $(r, 0, i - 1);
    const f = A(n, c, a), u = H(f, r, a), h = u < 0 ? -1 : f[u], p = () => o.i(c) + (h < 0 || h === r ? 0 : o.i(h + 1) - o.i(h)), m = () => o.i(i) - o.i(a);
    if ("nearest" === s) {
        if (r < c || r >= a) return;
        const e = p(), o = t.A() + e, n = t.o() - e - m(), l = t.u(r);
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
    e.ge(l, () => {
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
}, se = /*#__PURE__*/ t(({me: e, we: t, _e: o, ve: n, Se: r, ze: l, ye: a, be: f}) => {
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
}, [ e, t ]), ie = /*#__PURE__*/ e(({children: e, data: t, bufferSize: o, itemSize: r, shift: s, horizontal: f, keepMounted: u, cache: d, startMargin: g = 0, ssrCount: h, as: p = "div", item: $ = "div", scrollRef: w, onScroll: _, onScrollEnd: S, onResize: z, followEnd: y, followEndThreshold: b = 0, onFollowEndChange: x, deferDuring: E, scrollEndDelay: T = 150, anchorStartMargin: O, onDiagnostic: M}, C) => {
    "use no memo";
    const [L, A] = le(e, t), H = i(null), P = i(!!h), W = re(_), D = re(S), q = re(z), B = re(x), F = re(M), [U, j, J, Y] = ne(() => {
        const e = !!f, t = R(A, r, d), o = k(t, h);
        return [ o, t, V(o, e), e ];
    }), X = U.j, Q = "gesture" === E;
    X.v = Q, X.S = !!y, X.I = b, X.k = T, X.T = (e, t) => B.current && B.current(e, t), 
    X.R = M ? (e, t) => F.current && F.current(e, t) : null, A !== U.L() && U.Y(5, [ A, s ]), 
    g !== U.W() && U.Y(O ? 13 : 6, g);
    const [te, ie] = l(U.M, void 0, U.M), ce = U.P(), ae = U.t() - (Q ? U.D() : 0), fe = [], ue = e => {
        const t = L(e);
        /* @__PURE__ */
        return c(se, {
            we: J.de,
            _e: e,
            ve: U.i(e),
            Se: U.C(e),
            ze: $,
            me: t,
            ye: Y,
            be: P[ee]
        }, oe(t, e));
    };
    Z(() => {
        P[ee] = !1, U.V(1, e => {
            e ? a(ie) : ie();
        }), U.V(4, () => {
            W.current && W.current(U.A());
        }), U.V(8, () => {
            D.current && D.current();
        }), U.V(2, () => {
            q.current && q.current();
        });
        const e = H[ee];
        return w ? v(() => {
            w.current && J.ue(e, w[ee]);
        }) : J.ue(e), () => {
            U.O(), J.O();
        };
    }, []);
    const de = i(!1);
    if (Z(() => {
        if (y) if (de.current) {
            const e = w ? w[ee] : H[ee]?.parentElement, t = !!e && e.scrollHeight - e.clientHeight - e.scrollTop <= b + 1;
            U.U(t, "api");
        } else U.U(!0, "api"); else U.U(!1, "api");
        de[ee] = !0;
    }, [ !!y ]), Z(() => {
        J.pe();
    }, [ te ]), n(C, () => ({
        get cache() {
            return j.G();
        },
        get scrollOffset() {
            return U.A();
        },
        get scrollSize() {
            return I(U);
        },
        get viewportSize() {
            return U.o();
        },
        findItemIndex: e => j.X(e - U.W()),
        getItemOffset: U.i,
        getItemSize: U.u,
        scrollToIndex: (e, t) => N(J, U, e, t),
        scrollTo: e => G(J, e),
        scrollBy: e => K(J, U, e),
        scrollToEnd: e => J.he(e && e.smooth),
        get isFollowingEnd() {
            return U.F();
        },
        get isUserScrolling() {
            return U.q();
        },
        get pendingJump() {
            return U.D();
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
    const [_, v] = le(e, t), S = i(null), z = re(p), y = re($), b = re(m), x = i(!!d), [I, E, T, O] = ne(() => {
        const e = !!f, t = R(v, r, u), o = k(t, d);
        return [ o, t, Y(o, e), e ];
    });
    v !== I.L() && I.Y(5, [ v, s ]);
    const [M, C] = l(I.M, void 0, I.M), L = I.P(), A = I.t(), H = [];
    Z(() => (x[ee] = !1, I.V(1, e => {
        e ? a(C) : C();
    }), I.V(4, () => {
        z.current && z.current();
    }), I.V(8, () => {
        y.current && y.current();
    }), I.V(2, () => {
        b.current && b.current();
    }), T.ue(S[ee]), () => {
        I.O(), T.O();
    }), []), Z(() => {
        T.pe();
    }, [ M ]), n(w, () => ({
        get cache() {
            return E.G();
        },
        get scrollOffset() {
            return I.A();
        },
        get viewportSize() {
            return I.o();
        },
        findItemIndex: e => E.X(e - I.W()),
        getItemOffset: I.i,
        getItemSize: I.u,
        scrollToIndex: (e, t) => N(T, I, e, t)
    }), []);
    for (let [e, t] = I.l(o); e <= t; e++) {
        const t = _(e);
        H.push(/* @__PURE__ */ c(se, {
            we: T.de,
            _e: e,
            ve: I.i(e),
            Se: I.C(e),
            ze: h,
            me: t,
            ye: O,
            be: x[ee]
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
}), fe = /*#__PURE__*/ t(({xe: {Ie: e, ke: t, Ee: o, Te: n, Re: r, Oe: s, Me: l, Ce: a}, me: f, Le: u, Ae: d, He: g, we: h}) => {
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
}), ue = /*#__PURE__*/ t(({xe: {Pe: e, We: t, Ce: o}, me: n, Le: r, De: s, we: l}) => /* @__PURE__ */ c("div", {
    role: "row",
    "aria-rowindex": e + 1,
    style: o,
    children: t.map(t => /* @__PURE__ */ c(fe, {
        xe: t,
        me: n,
        Le: r,
        Ae: M(s, t.Ie),
        He: e,
        we: l
    }, t.Ie))
})), de = ({xe: {qe: e, Ce: t}, me: o, Be: n, De: r, we: s}) => /* @__PURE__ */ c("div", {
    role: "rowgroup",
    style: t,
    children: e.map(e => /* @__PURE__ */ c(ue, {
        xe: e,
        me: o,
        Le: M(n, e.Pe),
        De: r,
        we: s
    }, e.Pe))
}), ge = /*#__PURE__*/ e(({children: e, rows: t, cols: o, rowHeight: r, colWidth: f, headerRows: h, sectionRows: p, footerRows: w, headerCols: _, footerCols: S, spans: z, keepMounted: y, bufferSize: b, gap: x = 0, ariaSort: E, onVerticalScroll: T, onHorizontalScroll: R, onScrollEnd: P, onResize: U, style: j, ...J}, V) => {
    "use no memo";
    const Y = i(null), G = re(T), K = re(R), N = re(P), te = re(U), [oe, se, le, ie, ce] = ne(() => {
        const e = C(t, r, x), n = C(o, f, x), s = k(e), l = k(n);
        return [ s, l, e, n, X(s, l) ];
    }), ae = s(() => le.te(t, r), [ t, r ]), fe = s(() => ie.te(o, f), [ o, f ]), ge = s(() => ((e = u) => {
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
    le.N(h, w), ie.N(_, S);
    const he = O(t), pe = O(o);
    he !== oe.L() && oe.Y(5, [ he ]), pe !== se.L() && se.Y(5, [ pe ]), oe.Y(9, le.oe(ae, oe.H())), 
    se.Y(9, ie.oe(fe, se.H()));
    const $e = () => oe.M() + se.M(), [me, we] = l($e, void 0, $e), _e = oe.P() || se.P(), ve = oe.i(0), Se = se.i(0), ze = oe.L(), ye = se.L(), be = ((e, t, [o, n], [r, s], l, i = u, c = u, a) => {
        const f = e.p(), h = t.p(), p = e.Z(), w = e.ee(), _ = t.Z(), v = t.ee();
        o = $(o, p, w), n = d(n, w - 1), r = $(r, _, v), s = d(s, v - 1);
        const S = A(i, p, w), z = g(_ - 1, 0), y = [], b = [], x = [];
        for (const e of c) e.rowIndex < f && e.colIndex < h && (x.push(e), y.push(e.rowIndex));
        const I = x.length, k = H(S, o, w), E = k < 0 ? -1 : S[k];
        E >= 0 && y.push(E);
        const T = W(m(y), f, p, o, n, w);
        for (let e = 0; e < T.length; e++) for (const t of l.get(T[e]) || u) {
            const {rowIndex: l, colIndex: i} = t, c = D(t, f), a = q(t, h);
            if ((e < 1 || T[e - 1] < l) && i < h && (c - l > 1 || a - i > 1)) {
                let e = (l < p || g(l, o) < d(c, n + 1) || w < c || E >= l && E < c) && (i < _ || g(i, r) < d(a, s + 1) || v < a);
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
        const R = W(y, f, p, o, n, w), O = W(b, h, _, r, s, v), M = R.length, C = O.length, P = /* @__PURE__ */ new Map, U = [], j = [];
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
        for (const e of O) J.push(!t.K(e) && null);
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
                    Fe: i ? -1 : c ? -2 : -3 - d,
                    qe: t,
                    Ce: F(d, e, i || c ? 0 : null, c ? "bottom" : "top", 4)
                }), G = t;
            } else d < 0 && (G = X);
            const $ = u >= 0 && l === d, m = i || c || l === E || l >= o && l <= n, y = $ ? Y : null, b = l * h, x = K && K.get(l), I = x && x.We, k = [];
            let T = 0, R = !e.K(l) && null, M = l + 1, L = !1;
            for (let e = 0; e < C; e++) {
                const o = O[e], n = o < _, c = o >= v, u = n || c || o >= r && o <= s, d = P.get(b + o);
                if (d ? d.rowIndex === l && d.colIndex === o : m && u) {
                    const r = d ? D(d, f) : l + 1, s = d ? q(d, h) : o + 1, u = r - l, p = s - o, m = u > 1, w = p > 1, _ = m || w;
                    let v, S;
                    M = g(M, r);
                    const y = n ? t.i(o) : null, b = c ? t.i(h) - t.i(s) : null;
                    !1 !== R || m || (v = l, R = !0), !1 !== J[e] || w || (S = o, J[e] = !0);
                    const x = i ? "columnheader" : o === z && (n || $) ? "rowheader" : "cell", E = _ ? u : void 0, O = _ ? p : void 0, C = "cell" !== x && a && a.rowIndex === l && a.colIndex === o ? a.order : void 0;
                    let A;
                    if (I) {
                        const e = I.length;
                        for (;T < e && I[T].Ie < o; ) T++;
                        T < e && I[T].Ie === o && (A = I[T]);
                    }
                    if (!A || A.ke !== E || A.Ee !== O || A.Ue !== y || A.je !== b || A.Te !== v || A.Re !== S || A.Oe !== x || A.Me !== C) {
                        let e = "1/l" + o;
                        _ && (e += "/l" + r + "/l" + s);
                        const t = {
                            contain: "layout style",
                            display: "grid",
                            gridArea: e
                        };
                        m && (t.height = "0px", t.minHeight = "100%", t.zIndex = 1), w && (t.width = "0px", 
                        t.minWidth = "100%"), (n || c) && (t[n ? "insetInlineStart" : "insetInlineEnd"] = (n ? y : b) + "px", 
                        t.position = "sticky", t.zIndex = 2), A = {
                            Ie: o,
                            ke: E,
                            Ee: O,
                            Te: v,
                            Re: S,
                            Oe: x,
                            Me: C,
                            Ce: t,
                            Ue: y,
                            je: b
                        }, L = !0;
                    }
                    k.push(A);
                }
            }
            if (V.push(R), k.length) {
                const e = x && !L && x.We.length === k.length && x.Je === y ? x : {
                    Pe: l,
                    We: k,
                    Ce: F(l, M, y, "top", 3),
                    Je: y
                };
                N.set(l, e), G.push(e);
            }
        }
        return L.set(e, N), {
            Ve: B(e, R, V, m(U), "max-content", f),
            Ye: B(t, O, J, m(j), "minmax(max-content,auto)", h),
            Xe: X
        };
    })(le, ie, oe.l(b), se.l(b), ge, p, y, E), xe = re(e => ((e, t, o, n, r, s = u, {rowIndex: l, colIndex: i, rowAlign: c, colAlign: a}) => {
        null != l && Q(e, t, n, s, l, c, !1), null != i && Q(e, o, r, u, i, a, !0);
    })(ce, oe, se, le, ie, p, e));
    return Z(() => {
        const e = e => {
            e ? a(we) : we();
        };
        oe.V(1, e), se.V(1, e);
        let t = !1;
        oe.V(4, () => {
            t = !0, G.current && G.current(oe.A());
        }), se.V(4, () => {
            t = !0, K.current && K.current(se.A());
        });
        const o = () => {
            !t || oe.P() || se.P() || (t = !1, N.current && N.current());
        };
        let n;
        oe.V(8, o), se.V(8, o);
        const r = () => {
            n || (n = !0, v(() => {
                n = !1, te.current && te.current();
            }));
        };
        return oe.V(2, r), se.V(2, r), ce.ue(Y[ee]), () => {
            oe.O(), se.O(), ce.O();
        };
    }, []), Z(() => {
        ce.pe();
    }, [ me ]), n(V, () => ({
        get verticalScrollOffset() {
            return oe.A();
        },
        get horizontalScrollOffset() {
            return se.A();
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
        findRowIndex: le.X,
        findColIndex: ie.X,
        getRowOffset: oe.i,
        getColOffset: se.i,
        getRowSize: oe.u,
        getColSize: se.u,
        scrollToIndex: e => xe[ee](e),
        scrollTo: ({vertical: e, horizontal: t}) => ((e, t, o) => {
            null != t && e.ge(!1, () => t), null != o && e.ge(!0, () => o);
        })(ce, e, t),
        scrollBy: ({vertical: e, horizontal: t}) => ((e, t, o, n, r) => {
            if (null != n) {
                const o = n + t.A();
                e.ge(!1, () => o);
            }
            if (null != r) {
                const t = r + o.A();
                e.ge(!0, () => t);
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
                gridTemplateRows: be.Ve,
                gridTemplateColumns: be.Ye,
                gap: x,
                marginTop: ve,
                marginInlineStart: Se,
                height: I(oe) - ve,
                pointerEvents: _e ? "none" : void 0
            },
            children: be.Xe.map(n => "qe" in n ? /* @__PURE__ */ c(de, {
                xe: n,
                me: e,
                Be: t,
                De: o,
                we: ce.de
            }, n.Fe) : /* @__PURE__ */ c(ue, {
                xe: n,
                me: e,
                Le: M(t, n.Pe),
                De: o,
                we: ce.de
            }, n.Pe))
        })
    });
}), he = (e, t) => t ? `calc(${100 * e}% + ${t}px)` : 100 * e + "%", pe = /*#__PURE__*/ t(({me: e, we: t, _e: o, ve: n, Ge: r, Ke: l, Se: a}) => {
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
}), $e = /*#__PURE__*/ e(({children: e, data: t, lanes: o, gap: r, itemSize: s, bufferSize: f, keepMounted: u, cache: h, onScroll: p, onScrollEnd: $, onResize: w, style: _, ...v}, S) => {
    "use no memo";
    const z = i(null), y = re(p), b = re($), x = re(w), [R, O, M] = ne(() => {
        const e = ((e, t, o = 0, n, r) => {
            let s = g(t, 1), l = r && r[1] || n || 40, i = -1, c = n ? void 0 : /* @__PURE__ */ new Set, a = !n;
            const f = r && r[0], u = f ? E(f.slice(0, d(e, f.length)), g(0, e - f.length)) : E([], e), h = [], p = [], $ = [], w = e => {
                const t = u[e];
                return -1 === t ? l : t;
            }, _ = t => {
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
            }, v = t => t >= e ? z() : (_(t), h[t]), S = e => (_(e), $[e]), z = () => e ? S(e - 1) : 0, y = t => {
                if (!e) return 0;
                const o = T(S, e, t);
                return S(o) <= t ? o + 1 : o;
            };
            return {
                l: (t, o) => {
                    const n = T(v, e, o);
                    return [ d(y(t), n), n ];
                },
                i: v,
                u: w,
                h: (e, t = -1) => u[e] === t,
                _: (t, n, r, f) => {
                    let g = y(r);
                    for (;g > 0 && !n(g - 1); ) g--;
                    for (;g < e && n(g); ) g++;
                    const h = v(g);
                    for (const [e, o] of t) u[e] = o, c && c.add(e), i = d(e - 1, i);
                    let p = v(g) - h;
                    if (c && f) {
                        const e = [];
                        let t = 0;
                        if (c.forEach(n => {
                            const r = u[n];
                            r > 0 && (e.push(r), t += r + o);
                        }), t > f * s) {
                            m(e);
                            const t = e.length, o = t / 2 | 0, n = t % 2 == 0 ? (e[o - 1] + e[o]) / 2 : e[o], s = y(r + p), f = v(s);
                            l = n, i = -1, p += v(s) - f, c = void 0, a = !1;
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
                oe: (e, t = 0, r) => {
                    if ((e = g(e, 1)) === s && t === o) return;
                    const l = y(r), a = v(l);
                    return s = e, o = t, i = -1, c = n ? void 0 : /* @__PURE__ */ new Set, v(l) - a;
                },
                m: () => a,
                G: () => [ u.slice(), l ],
                Ne: () => s,
                Qe: () => o,
                Ze: e => (_(e), p[e])
            };
        })(t.length, o, r, s, h), n = k(e);
        return [ n, e, V(n, !1) ];
    });
    t.length !== R.L() && R.Y(5, [ t.length ]), R.Y(9, O.oe(o, r, R.H()));
    const [C, L] = l(R.M, void 0, R.M), A = R.P(), H = R.t();
    Z(() => (R.V(1, e => {
        e ? a(L) : L();
    }), R.V(4, () => {
        y.current && y.current(R.A());
    }), R.V(8, () => {
        b.current && b.current();
    }), R.V(2, () => {
        x.current && x.current();
    }), M.ue(z[ee]), () => {
        R.O(), M.O();
    }), []), Z(() => {
        M.pe();
    }, [ C ]), n(S, () => ({
        get cache() {
            return O.G();
        },
        get scrollOffset() {
            return R.A();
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
    const P = [], W = O.Ne(), D = O.Qe(), q = he(1 / W, D / W - D), B = o => {
        const n = e(t[o], o), r = O.Ze(o);
        /* @__PURE__ */
        return c(pe, {
            we: M.de,
            _e: o,
            ve: R.i(o),
            Ge: he(r / W, r * D / W),
            Ke: q,
            Se: R.C(o),
            me: n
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
        ...v,
        style: {
            display: "block",
            overflowY: "auto",
            contain: "strict",
            width: "100%",
            height: "100%",
            ..._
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