"use client";

Object.defineProperty(exports, Symbol.toStringTag, {
    value: "Module"
});

let e = require("react"), t = require("react/jsx-runtime"), o = require("react-dom");

var n, r = [], {min: s, max: l, abs: i, floor: c} = Math, a = (e, t, o) => s(o, l(t, e)), u = e => e.sort((e, t) => e - t), f = setTimeout, d = clearTimeout, g = "function" == typeof queueMicrotask ? queueMicrotask : e => {
    Promise.resolve().then(e);
}, h = () => {
    let e;
    return [ new Promise(t => {
        e = t;
    }), e ];
}, p = "undefined" != typeof window, $ = e => e.ownerDocument, w = e => e.defaultView, m = () => (null == n && (n = /iP(hone|od|ad)/.test(navigator.userAgent) || "MacIntel" === navigator.platform && navigator.maxTouchPoints > 0), 
n), v = e => l(e.t(), e.o()), _ = ({l: e, i: t, u: o, h: n, t: r, p: c, $: a, m: u, v: f}, d = 0) => {
    let g = !!d, h = 1, p = 0, $ = 0, w = 0, v = 0, _ = 0, S = 0, z = 0, y = 0, b = null, x = [ 0, g ? l(d - 1, 0) : -1 ], I = !1, k = !1, E = !1, T = !1;
    const R = {
        _: !1,
        S: !1,
        I: 0,
        k: 150,
        T: null,
        R: null
    }, O = /* @__PURE__ */ new Set, M = () => w - $, C = () => M() + _ + v, L = e => t(e) - _, A = e => {
        if (2 === y) return !0;
        if (b && 1 === y) return e < b[0];
        const t = M(), n = L(e), r = o(e);
        return 1 !== z && 0 === y ? n + r <= t : n < t && n + r < t + p;
    }, q = () => m() && (R._ ? k : 0 !== z), H = () => R.S && E, P = () => T && H() && !R.O?.() && !q() && 1 !== y, W = () => {
        H() && (T = !0);
    }, D = e => {
        e && (q() || 1 === y && (b || H()) ? (_ += e, R.R && R.R("defer", {
            jump: e,
            pending: _
        })) : v += e);
    };
    return {
        M: () => {
            O.clear();
        },
        C: () => h,
        l: (t = 200) => {
            if (!I || g) return x;
            let o, n;
            if (P()) {
                const s = r(), i = u() ? 0 : l(0, t);
                [o, n] = x = e(l(0, s - p - i), l(0, s));
            } else if (S) [o, n] = x; else {
                let r = l(0, C()), i = r + p;
                u() || (t = l(0, t), (H() || 1 !== z) && (r -= t), (H() || 2 !== z) && (i += t)), 
                [o, n] = x = e(l(0, r), l(0, i)), b && (o = s(o, b[0]), n = l(n, b[1]));
            }
            return [ l(o, 0), s(n, c() - 1) ];
        },
        L: n,
        i: L,
        u: o,
        A: c,
        q: () => w,
        H: C,
        P: () => 0 !== z,
        o: () => p,
        W: () => $,
        t: r,
        D: () => _,
        j: () => k,
        B: () => 1 === y,
        F: () => 2 === y,
        U: H,
        J: (e, t) => {
            E !== e && (E = e, e || (T = !1), R.R && R.R("follow", {
                on: e,
                reason: t
            }), R.T && R.T(e, t));
        },
        V: R,
        Y: (e = !0) => e && P() ? (T = !1, v = 0, S = 0, [ 0, !1, H() ]) : (S = v, v = 0, 
        [ S, 2 === y, !1 ]),
        X: (e, t) => {
            const o = [ e, t ];
            return O.add(o), () => {
                O.delete(o);
            };
        },
        G: (t, o) => {
            let s, l, c = 0;
            switch (t) {
              case 1:
                {
                    if (o === w && 0 === y) break;
                    const e = S;
                    S = 0;
                    const t = o - w, n = i(t);
                    e && n < i(e) + 1 || 1 === y || (z = t < 0 ? 2 : 1), g && (g = !1), w = o, c = 4;
                    const s = M();
                    s >= -p && s <= r() && (c += 1, l = n > p);
                    break;
                }

              case 2:
                c = 8, W(), (0 !== z || k || T) && (s = !0, c += 1), z = 0, y = 0, b = null, k = !1;
                break;

              case 10:
                y = 0, b = null, c = 1;
                break;

              case 11:
                k = !0;
                break;

              case 12:
                W(), T && (c = 1);
                break;

              case 14:
                (o !== w || S) && (c = 1, o !== w && (c += 4)), S = 0, w = o;
                break;

              case 3:
                {
                    const e = o.filter(([e, t]) => !n(e, t));
                    if (!e.length) break;
                    D(f(e, A, C(), p)), W(), c = 3, l = !0;
                    break;
                }

              case 4:
                p !== o && (p || (I = l = !0), p = o, c = 3, W(), T && (l = !0));
                break;

              case 5:
                W(), o[1] ? (D(a(o[0], !0)), y = 2, c = 1) : (a(o[0]), c = 1);
                break;

              case 6:
                $ = o;
                break;

              case 13:
                {
                    const e = o - $;
                    $ = o, H() ? W() : w > 0 && D(e), c = 1;
                    break;
                }

              case 7:
                y = 1;
                break;

              case 9:
                null != o && (D(o), c = 1);
                break;

              case 8:
                b = e(o, o + p), c = 1;
            }
            c && (h = 1 + (2147483647 & h), s && _ && (v += _, _ = 0), O.forEach(([e, t]) => {
                c & e && t(l);
            }));
        }
    };
}, S = (e, t, o) => {
    const n = o ? "unshift" : "push";
    for (let o = 0; o < t; o++) e[n](-1);
    return e;
}, z = (e, t, o, n = 0, r = t - 1) => {
    let s = n;
    for (;n <= r; ) {
        const t = c((n + r) / 2);
        e(t) <= o ? (s = t, n = t + 1) : r = t - 1;
    }
    return a(s, 0, t - 1);
}, y = (e, t, o) => {
    let n = o && o[1] || t || 40, r = -1, i = 0, c = !t, a = 0;
    const f = o && o[0], d = f ? S(f.slice(0, s(e, f.length)), l(0, e - f.length)) : S([], e), g = S([], e + 1), h = e => {
        const t = d[e];
        return -1 === t ? n : t;
    }, p = t => {
        if (!e) return 0;
        if (r >= t) return g[t];
        r < 0 && (g[0] = 0, r = 0);
        let o = r, n = g[o];
        for (;o < t; ) n += h(o), g[++o] = n;
        return r = t, n;
    };
    return {
        l: (t, o) => {
            let n, r;
            return a = s(a, e - 1), p(a) <= t ? (r = z(p, e, o, a), n = z(p, e, t, a, r)) : (n = z(p, e, t, void 0, a), 
            r = z(p, e, o, n)), a = n, [ n, r ];
        },
        K: t => z(p, e, t),
        i: p,
        u: h,
        h: (e, t = -1) => d[e] === t,
        v: (t, o, a, f) => {
            let g = t.reduce((e, [t, n]) => o(t) ? e + (n - h(t)) : e, 0);
            for (const [e, o] of t) i += -1 === d[e] ? o : o - h(e), d[e] = o, r = s(e, r);
            if (c && f && i > f) {
                let t = 0;
                const o = z(p, e, a + g), s = [];
                d.forEach((e, n) => {
                    -1 !== e && (e && s.push(e), n < o && t++);
                }), r = -1, u(s);
                const i = s.length, f = i / 2 | 0, h = i % 2 == 0 ? (s[f - 1] + s[f]) / 2 : s[f], $ = n;
                g += ((n = h) - $) * l(o - t, 0), c = !1;
            }
            return g;
        },
        t: () => p(e),
        p: () => e,
        $: (t, o) => {
            const l = t - e;
            return r = o ? -1 : s(t - 1, r), e = t, l > 0 ? (S(g, l), S(d, l, o), n * l) : (g.splice(l), 
            (o ? d.splice(0, -l) : d.splice(l)).reduce((e, t) => e - (-1 === t ? n : t), 0));
        },
        m: () => c,
        N: () => [ d.slice(), n ]
    };
}, b = e => "number" == typeof e ? e : e.length, x = (e, t) => "number" == typeof e ? t : e[t], I = (e, t, o = 0) => {
    let n = b(e);
    const r = "number" == typeof t, i = "auto" === t;
    let f = (r ? t : 40) + o, d = -1, g = 0, h = i, p = 0, $ = 0, w = null;
    const m = [], v = [], _ = [], y = e => i || !!_[e], x = () => {
        m.length || S(m, n);
    }, I = e => {
        const t = m[e];
        return -1 === t ? f : t;
    }, k = e => {
        if (!n) return 0;
        if (!m.length) return e * f;
        if (d >= e) return v[e];
        d < 0 && (v[0] = 0, d = 0);
        let t = d, o = v[t];
        for (;t < e; ) o += I(t), v[++t] = o;
        return d = e, o;
    }, E = (e, t) => {
        m[e] = t, d = s(e, d);
    }, T = e => m.length ? z(k, n, e) : f ? a(c(e / f), 0, n - 1) : 0, R = () => s(p, n), O = () => l(n - $, R()), M = e => (m.length ? I(e) : f) - o;
    return {
        l: (e, t) => {
            const r = k(R()), s = k(n) - k(O()), i = e + (r ? r - o : 0);
            return [ T(i), T(l(i, t - (s ? s - o : 0))) ];
        },
        K: T,
        i: k,
        u: M,
        v: (e, t, n, r) => {
            let s = e.reduce((e, [o, n]) => y(o) && t(o) ? e + (n - M(o)) : e, 0);
            for (const [t, n] of e) y(t) && (x(), g += -1 === m[t] ? n : n - M(t), E(t, n + o));
            if (h && r && g > r) {
                let e = 0;
                const t = T(n + s), o = [];
                m.forEach((n, r) => {
                    -1 !== n && (n && o.push(n), r < t && e++);
                }), d = -1, u(o);
                const r = o.length, i = r / 2 | 0, c = r % 2 == 0 ? (o[i - 1] + o[i]) / 2 : o[i], a = f;
                s += ((f = c) - a) * l(t - e, 0), h = !1;
            }
            return s;
        },
        h: (e, t = -1) => {
            const n = m.length ? m[e] : -1;
            return -1 === t ? y(e) && -1 === n : n === t + o;
        },
        t: () => n ? k(n) - o : 0,
        p: () => n,
        $: e => {
            const t = e - n;
            return d = s(e - 1, d), n = e, m.length && (t > 0 ? S(m, t) : m.splice(t)), 0;
        },
        m: () => h,
        Z: y,
        ee: (e = 0, t = 0) => {
            p = e, $ = t;
        },
        te: R,
        oe: O,
        ne: (e, t) => "number" == typeof t ? r ? t : null : r || i || "auto" === t ? null : e.map(e => null != e ? e[t] : null),
        re: (e, t) => {
            if (null == e) return;
            if ("number" == typeof e) {
                const n = e + o;
                if (n === f) return;
                const r = T(t) * (n - f);
                return f = n, r;
            }
            if (e === w && n === _.length) return;
            w = e, _.length = n, x();
            const r = T(t), s = k(r);
            let l;
            for (let t = 0; t < n; t++) {
                const n = e[t], r = "number" != typeof n;
                if (!r || !_[t]) {
                    _[t] = r;
                    const e = r ? -1 : n + o;
                    m[t] !== e && (E(t, e), l = !0);
                }
            }
            return l ? k(r) - s : void 0;
        }
    };
}, k = /*#__PURE__*/ new WeakMap, E = (e, t, o) => {
    const n = [];
    for (const r of e) r >= t && r < o && n.push(r);
    return u(n);
}, T = (e, t, o) => {
    if (t >= o) return -1;
    let n = 0, r = e.length;
    for (;n < r; ) {
        const o = n + r >> 1;
        e[o] <= t ? n = o + 1 : r = o;
    }
    return n - 1;
}, R = (e, t, o, n, r) => {
    const s = t.length;
    for (;o < s && t[o] < n; o++) {
        const n = t[o];
        n > r && (e.push(n), r = n);
    }
    return o;
}, O = (e, t, o, n, r, s) => {
    const l = [];
    for (let e = 0; e < o; e++) l.push(e);
    const i = R(l, e, 0, n, o - 1);
    for (let e = n; e <= r; e++) l.push(e);
    R(l, e, i, s, r);
    for (let e = s; e < t; e++) l.push(e);
    return l;
}, M = (e, t) => s(e.rowIndex + (e.rowSpan || 1), t), C = (e, t) => s(e.colIndex + (e.colSpan || 1), t), L = (e, t, o, n, r, l) => {
    const i = t.length, c = n.length;
    let a = "[l0]", u = 0, f = 0, d = 0;
    for (;u < l; ) {
        for (;d < c && n[d] <= u; ) d++;
        const g = f < i ? t[f] : l;
        let h, p;
        if (g === u) {
            h = u + 1;
            const t = o[f];
            p = null == t ? e.u(u) + "px" : t ? r : "minmax(" + e.u(u) + "px,auto)", f++;
        } else h = s(g, d < c ? n[d] : l), p = "minmax(" + (e.i(h - 1) + e.u(h - 1) - e.i(u)) + "px,auto)";
        a += " " + p + " [l" + h + "]", u = h;
    }
    return a;
}, A = (e, t, o, n, r) => {
    const s = {
        display: "grid",
        gridTemplateRows: "subgrid",
        gridTemplateColumns: "subgrid",
        gridColumn: "1/-1",
        gridRow: "l" + e + "/l" + t
    };
    return null != o && (s.position = "sticky", s[n] = o + "px", s.zIndex = r), s;
}, q = e => {
    let t;
    return {
        se(o) {
            (t || (t = new (w($(o)).ResizeObserver)(e))).observe(o);
        },
        le(e) {
            t.unobserve(e);
        },
        ie() {
            t && t.disconnect();
        }
    };
}, H = [ "ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " " ], P = (e, t, o, n, r, s, c) => {
    let a, u, h, p, $ = 0, w = 0, v = 0, _ = -1e3, S = !1, z = !1, y = !1, b = !1, x = !1, I = 0, k = !1, E = 0, T = 0, R = !1;
    const O = e.V;
    O.O = () => y;
    const M = o.ownerDocument, C = M && M.defaultView, L = Date.now, A = n ? "scrollLeft" : "scrollTop", q = n ? "left" : "top", P = (e, t = {}) => {
        O.R && O.R(e, t);
    }, W = e => r ? -e : e, D = () => W(o[A]), j = () => l(0, n ? o.scrollWidth - o.clientWidth : o.scrollHeight - o.clientHeight), B = () => j() - D() <= O.I + 1, F = (e, t) => {
        o.scrollTo({
            [q]: W(e),
            behavior: t ? "smooth" : "instant"
        });
    }, U = t => {
        const o = D();
        I = o, u = i(o - t) < 1 ? void 0 : o, e.G(14, o), e.F() && !R && Y();
    }, J = () => {
        d(p), C && C.cancelAnimationFrame(E);
    }, V = () => {
        if (z || y && !(O._ && y && L() - w > 3e3)) return z = !1, P("scroll_end_rearm", {
            touching: y
        }), void Y();
        if (y && (y = !1, P("stale_touch")), O._ && T < 2 && C && !M.hidden) return T++, 
        void (E = C.requestAnimationFrame(V));
        b = k = R = !1, h = void 0;
        const t = e.j();
        e.G(2), t && P("gesture_end"), O.S && !e.U() && B() && e.J(!0, "end");
    }, Y = (e = O.k) => {
        J(), T = 0, R = !0, p = f(V, e);
    }, X = () => {
        e.j() || P("gesture_start"), e.G(11);
    }, G = () => {
        h = void 0, a && a(), e.B() && (P("manual_cancel"), e.G(10));
    }, K = () => {
        $ = L();
        const t = D(), o = t - I;
        I = t;
        const n = null != u && i(t - u) < 1;
        if (u = void 0, n) return P("echo", {
            offset: t
        }), void (e.j() && Y());
        b && (x = !0);
        const r = y || b || z || S || $ - v < 1e3, s = !r && $ - _ < 1e3, l = r || O._ && m() && !s && !e.B() && j() - t > 1;
        O._ && l && X();
        let a = !1;
        O.S && !e.B() && (!y && t > j() && (k = !0), B() ? e.U() || e.J(!0, "end") : o < 0 && e.U() && !k && (s ? a = !0 : e.J(!1, l ? "gesture" : "native"))), 
        c && e.G(6, c()), e.G(1, t), a && e.G(12), null != h && e.B() && t >= h - 1 || O._ && !y && !z && e.j() && (e.U() && (k || j() - t <= 1) || t >= 0 && t < 1) ? Y(0) : Y();
    }, N = t => {
        if (t.ctrlKey) return;
        if (G(), v = L(), k = !1, z || !e.P()) return;
        const o = L() - $;
        150 > o && 50 < o && (n ? t.deltaX : t.deltaY) && (z = !0);
    }, Q = t => {
        w = v = L();
        const o = t ? t.touches : void 0;
        o && o.length || y && (y = !1, m() && (b = !0), O._ && (e.j() ? Y() : (b = !1, e.G(12))));
    }, Z = e => {
        y = !0, w = L(), b = x = k = !1, G();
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
        w = L(), O._ && X();
    }, te = () => {
        !1 !== M.hidden && (y = z = S = !1);
    }, oe = e => {
        e.target === t && "touch" !== e.pointerType && (S = !0, G());
    }, ne = () => {
        S && (S = !1, v = L());
    }, re = e => {
        H.includes(e.key) && (v = L());
    }, se = () => {
        _ = L();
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
                const e = D(), t = j();
                return i(t - e) >= 1 && (F(t), P("pin", {
                    from: e,
                    to: t
                })), void U(e);
            }
            if (!t) return;
            x && s && (P("momentum_hack", {
                jump: t
            }), s()), x = !1;
            const l = e.q(), c = l + t, u = e.W() + e.t() - e.o(), f = D();
            c <= 0 || c >= u || l >= u ? F(c) : o.scrollBy({
                [q]: W(t),
                behavior: "instant"
            }), P("flush", {
                jump: t,
                from: l,
                to: c
            }), O._ ? U(f) : I = D(), n && (a && a(), !O._ && e.o() > e.t() && e.G(1, D()));
        },
        ue: B,
        fe: t => {
            G(), e.J(!0, "api");
            const o = D(), n = j();
            t && i(n - o) >= 1 ? (e.G(7), h = n, F(n, !0), Y()) : e.G(12);
        },
        de: (t, o) => {
            let n, r, s;
            h = void 0, a && a(), O.S && e.J(!1, "api");
            const l = a = () => {
                n = !0, d(r), s && s(), a === l && (a = void 0);
            }, i = () => {
                if (n) return;
                if (e.o() && (d(r), r = f(l, 150)), o) {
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
                    t || (t = !0, g(() => {
                        t = !1, i();
                    }));
                }), i();
            })();
        }
    };
}, W = (e, t) => {
    let o, n, r = h(), s = !0;
    const l = /* @__PURE__ */ new WeakMap, i = q(r => {
        const i = [];
        for (const {target: c, contentRect: {width: a, height: u}} of r) if (c === o) a || u ? (s || n.ce(), 
        s = !0, e.G(4, t ? a : u)) : s = !1; else if (c.offsetParent) {
            const e = l.get(c);
            null != e && i.push([ e, t ? a : u ]);
        }
        i.length && e.G(3, i);
    });
    return {
        ge(s, l = s.parentElement) {
            i.se(o = l), n = P(e, l, l, t, t && "rtl" === getComputedStyle(l).direction, () => {
                const e = t ? "overflowX" : "overflowY", o = l.style, n = o[e];
                o[e] = "hidden", f(() => {
                    o[e] = n;
                });
            }), r[1](!0);
        },
        M() {
            i.ie(), n && n.ie(), r[1](!1), r = h();
        },
        he: (e, t) => (l.set(e, t), i.se(e), () => {
            l.delete(e), i.le(e);
        }),
        async pe(e, t) {
            await r[0] && n.de(e, t);
        },
        async $e(e) {
            await r[0] && n.fe(e);
        },
        we() {
            n && n.ae();
        },
        me: e.W
    };
}, D = (e, t) => {
    let o, n, r, s, l, i = h();
    const c = /* @__PURE__ */ new WeakMap, a = q(n => {
        const r = [];
        for (const {target: e, contentRect: {width: s, height: i}} of n) if (e === o) l && l(); else if (e.offsetParent) {
            const o = c.get(e);
            null != o && r.push([ o, t ? s : i ]);
        }
        r.length && e.G(3, r);
    });
    return {
        ge(c) {
            const u = $(c), f = w(u), d = o = u.scrollingElement, g = t && "rtl" === getComputedStyle(d).direction, h = (e, t, o, n, r = 0) => {
                const s = n ? "offsetLeft" : "offsetTop", l = r + (g ? t.clientWidth - e[s] - e.offsetWidth : e[s]), i = e.offsetParent;
                return e !== o && i ? h(i, t, o, n, l) : l;
            }, p = s = () => h(c, d, u.body, t), m = l = () => {
                e.G(4, d[t ? "clientWidth" : "clientHeight"]);
            };
            f.addEventListener("resize", m), a.se(d), r = () => {
                f.removeEventListener("resize", m);
            }, n = P(e, f, d, t, g, null, p), i[1](!0);
        },
        M() {
            r && r(), a.ie(), n && n.ie(), i[1](!1), i = h();
        },
        he: (e, t) => (c.set(e, t), a.se(e), () => {
            c.delete(e), a.le(e);
        }),
        async pe(e, t) {
            await i[0] && n.de(e, t);
        },
        async $e(e) {
            await i[0] && n.fe(e);
        },
        we() {
            n && n.ae();
        },
        me: () => s()
    };
}, j = (e, t) => {
    let o, n, r, s = h(), l = !0;
    const i = /* @__PURE__ */ new WeakMap, c = /* @__PURE__ */ new WeakMap, a = q(s => {
        const a = [], u = [];
        for (const {target: f, contentRect: {width: d, height: g}} of s) if (f === o) d || g ? (l || (n.ce(), 
        r.ce()), l = !0, e.G(4, g), t.G(4, d)) : l = !1; else if (f.offsetParent) {
            const e = i.get(f), t = c.get(f);
            null != e && a.push([ e, g ]), null != t && u.push([ t, d ]);
        }
        a.length && e.G(3, a), u.length && t.G(3, u);
    });
    return {
        async pe(e, t) {
            await s[0] && (e ? r : n).de(t);
        },
        ge(l, i = l.parentElement) {
            a.se(o = i);
            const c = (e, t) => P(e, i, i, t, t && "rtl" === getComputedStyle(i).direction, () => {
                const e = t ? "overflowX" : "overflowY", o = i.style, n = o[e];
                o[e] = "hidden", f(() => {
                    o[e] = n;
                });
            });
            n = c(e, !1), r = c(t, !0), s[1](!0);
        },
        M() {
            a.ie(), n && n.ie(), r && r.ie(), s[1](!1), s = h();
        },
        he: (e, t, o) => (null != t && i.set(e, t), null != o && c.set(e, o), a.se(e), () => {
            i.delete(e), c.delete(e), a.le(e);
        }),
        we() {
            n && n.ae(), r && r.ae();
        }
    };
}, B = (e, t) => {
    e.pe(() => t);
}, F = (e, t, o) => {
    B(e, o + t.q());
}, U = (e, t, o, {align: n, smooth: r, offset: s = 0} = {}) => {
    if (o = a(o, 0, t.A() - 1), "nearest" === n) {
        const e = t.i(o), r = t.q();
        if (e < r) n = "start"; else {
            if (!(e + t.u(o) > r + t.o())) return;
            n = "end";
        }
    }
    e.pe(() => s + e.me() + t.i(o) + ("end" === n ? t.u(o) - t.o() : "center" === n ? (t.u(o) - t.o()) / 2 : 0), r);
}, J = (e, t, o, n, r, i, c) => {
    const u = t.A(), f = o.te(), d = o.oe();
    r = a(r, 0, u - 1);
    const g = E(n, f, d), h = T(g, r, d), p = h < 0 ? -1 : g[h], $ = () => o.i(f) + (p < 0 || p === r ? 0 : o.i(p + 1) - o.i(p)), w = () => o.i(u) - o.i(d);
    if ("nearest" === i) {
        if (r < f || r >= d) return;
        const e = $(), o = t.q() + e, n = t.o() - e - w(), c = t.u(r);
        let a = t.i(r);
        if (p === r) {
            const e = (h + 1 < g.length ? g[h + 1] : d) - 1;
            a = l(a, s(o, t.i(e) + t.u(e) - c));
        }
        if (a < o) i = "start"; else {
            if (!(a + c > o + n)) return;
            i = "end";
        }
    }
    e.pe(c, () => {
        const e = $(), o = t.u(r) - (t.o() - e - w());
        return t.i(r) - e + ("end" === i ? o : "center" === i ? o / 2 : 0);
    });
}, V = p ? e.useLayoutEffect : e.useEffect, Y = "current", X = (e, t) => {
    if (Array.isArray(e)) for (const o of e) X(o, t); else null == e || "boolean" == typeof e || t.push(e);
}, G = (e, t) => {
    const o = e.key;
    return null != o ? o : "_" + t;
}, K = t => {
    const o = (0, e.useRef)(null);
    return o.current || (o.current = t());
}, N = t => {
    const o = (0, e.useRef)(t);
    return V(() => {
        o[Y] = t;
    }, [ t ]), o;
}, Q = /*#__PURE__*/ /*#__PURE__*/ (0, e.memo)(({ve: o, _e: n, Se: r, ze: s, ye: l, be: i, xe: c, Ie: a}) => {
    const u = (0, e.useRef)(null);
    V(() => n(u[Y], r), [ r ]);
    const f = (0, e.useMemo)(() => {
        const e = {
            contain: "layout style",
            position: l && a ? void 0 : "absolute",
            [c ? "height" : "width"]: "100%",
            [c ? "top" : "left"]: 0,
            [c ? "insetInlineStart" : "top"]: s,
            visibility: !l || a ? void 0 : "hidden"
        };
        return c && (e.display = "inline-flex"), e;
    }, [ s, l, a, c ]);
    return "string" == typeof i ? /* @__PURE__ */ /* @__PURE__ */ (0, t.jsx)(i, {
        ref: u,
        style: f,
        children: o
    }) : /* @__PURE__ */ /* @__PURE__ */ (0, t.jsx)(i, {
        ref: u,
        style: f,
        index: r,
        children: o
    });
}), Z = (t, o) => (0, e.useMemo)(() => {
    if ("function" == typeof t) return [ e => t(o[e], e), o.length ];
    const e = (e => {
        const t = [];
        return X(e, t), t;
    })(t);
    return [ t => e[t], e.length ];
}, [ t, o ]), ee = /*#__PURE__*/ /*#__PURE__*/ (0, e.forwardRef)(({children: n, data: r, bufferSize: s, itemSize: l, shift: i, horizontal: c, keepMounted: a, cache: f, startMargin: d = 0, ssrCount: h, as: p = "div", item: $ = "div", scrollRef: w, onScroll: m, onScrollEnd: S, onResize: z, followEnd: b, followEndThreshold: x = 0, onFollowEndChange: I, deferDuring: k, scrollEndDelay: E = 150, anchorStartMargin: T, onDiagnostic: R}, O) => {
    "use no memo";
    const [M, C] = Z(n, r), L = (0, e.useRef)(null), A = (0, e.useRef)(!!h), q = N(m), H = N(S), P = N(z), D = N(I), j = N(R), [J, X, ee, te] = K(() => {
        const e = !!c, t = y(C, l, f), o = _(t, h);
        return [ o, t, W(o, e), e ];
    }), oe = J.V, ne = "gesture" === k;
    oe._ = ne, oe.S = !!b, oe.I = x, oe.k = E, oe.T = (e, t) => D.current && D.current(e, t), 
    oe.R = R ? (e, t) => j.current && j.current(e, t) : null, C !== J.A() && J.G(5, [ C, i ]), 
    d !== J.W() && J.G(T ? 13 : 6, d);
    const [re, se] = (0, e.useReducer)(J.C, void 0, J.C), le = J.P(), ie = J.t() - (ne ? J.D() : 0), ce = [], ae = e => {
        const o = M(e);
        /* @__PURE__ */ /* @__PURE__ */
        return (0, t.jsx)(Q, {
            _e: ee.he,
            Se: e,
            ze: J.i(e),
            ye: J.L(e),
            be: $,
            ve: o,
            xe: te,
            Ie: A[Y]
        }, G(o, e));
    };
    V(() => {
        A[Y] = !1, J.X(1, e => {
            e ? (0, o.flushSync)(se) : se();
        }), J.X(4, () => {
            q.current && q.current(J.q());
        }), J.X(8, () => {
            H.current && H.current();
        }), J.X(2, () => {
            P.current && P.current();
        });
        const e = L[Y];
        return w ? g(() => {
            w.current && ee.ge(e, w[Y]);
        }) : ee.ge(e), () => {
            J.M(), ee.M();
        };
    }, []);
    const ue = (0, e.useRef)(!1);
    if (V(() => {
        if (b) if (ue.current) {
            const e = w ? w[Y] : L[Y]?.parentElement, t = !!e && e.scrollHeight - e.clientHeight - e.scrollTop <= x + 1;
            J.J(t, "api");
        } else J.J(!0, "api"); else J.J(!1, "api");
        ue[Y] = !0;
    }, [ !!b ]), V(() => {
        ee.we();
    }, [ re ]), (0, e.useImperativeHandle)(O, () => ({
        get cache() {
            return X.N();
        },
        get scrollOffset() {
            return J.q();
        },
        get scrollSize() {
            return v(J);
        },
        get viewportSize() {
            return J.o();
        },
        findItemIndex: e => X.K(e - J.W()),
        getItemOffset: J.i,
        getItemSize: J.u,
        scrollToIndex: (e, t) => U(ee, J, e, t),
        scrollTo: e => B(ee, e),
        scrollBy: e => F(ee, J, e),
        scrollToEnd: e => ee.$e(e && e.smooth),
        get isFollowingEnd() {
            return J.U();
        },
        get isUserScrolling() {
            return J.j();
        },
        get pendingJump() {
            return J.D();
        }
    }), []), a) {
        const e = new Set(a);
        for (let [t, o] = J.l(s); t <= o; t++) e.add(t);
        u([ ...e ]).forEach(e => {
            e < C && ce.push(ae(e));
        });
    } else for (let [e, t] = J.l(s); e <= t; e++) ce.push(ae(e));
    /* @__PURE__ */ /* @__PURE__ */
    return (0, t.jsx)(p, {
        ref: L,
        style: {
            contain: "size style",
            overflowAnchor: "none",
            flex: "none",
            position: "relative",
            width: te ? ie : "100%",
            height: te ? "100%" : ie,
            pointerEvents: le ? "none" : void 0
        },
        children: ce
    });
}), te = /*#__PURE__*/ /*#__PURE__*/ (0, e.forwardRef)(({children: e, data: o, bufferSize: n, itemSize: r, shift: s, horizontal: l, keepMounted: i, cache: c, ssrCount: a, item: u, onScroll: f, onScrollEnd: d, onResize: g, style: h, ...p}, $) => /* @__PURE__ */ /* @__PURE__ */ (0, 
t.jsx)("div", {
    ...p,
    style: {
        display: "block",
        [l ? "overflowX" : "overflowY"]: "auto",
        contain: "strict",
        width: "100%",
        height: "100%",
        ...h
    },
    children: /* @__PURE__ */ /* @__PURE__ */ (0, t.jsx)(ee, {
        ref: $,
        data: o,
        bufferSize: n,
        itemSize: r,
        shift: s,
        horizontal: l,
        keepMounted: i,
        cache: c,
        ssrCount: a,
        item: u,
        onScroll: f,
        onScrollEnd: d,
        onResize: g,
        children: e
    })
})), oe = /*#__PURE__*/ /*#__PURE__*/ (0, e.forwardRef)(({children: n, data: r, bufferSize: s, itemSize: l, shift: i, horizontal: c, cache: a, ssrCount: u, as: f = "div", item: d = "div", onScroll: g, onScrollEnd: h, onResize: p}, $) => {
    "use no memo";
    const [w, m] = Z(n, r), v = (0, e.useRef)(null), S = N(g), z = N(h), b = N(p), x = (0, 
    e.useRef)(!!u), [I, k, E, T] = K(() => {
        const e = !!c, t = y(m, l, a), o = _(t, u);
        return [ o, t, D(o, e), e ];
    });
    m !== I.A() && I.G(5, [ m, i ]);
    const [R, O] = (0, e.useReducer)(I.C, void 0, I.C), M = I.P(), C = I.t(), L = [];
    V(() => (x[Y] = !1, I.X(1, e => {
        e ? (0, o.flushSync)(O) : O();
    }), I.X(4, () => {
        S.current && S.current();
    }), I.X(8, () => {
        z.current && z.current();
    }), I.X(2, () => {
        b.current && b.current();
    }), E.ge(v[Y]), () => {
        I.M(), E.M();
    }), []), V(() => {
        E.we();
    }, [ R ]), (0, e.useImperativeHandle)($, () => ({
        get cache() {
            return k.N();
        },
        get scrollOffset() {
            return I.q();
        },
        get viewportSize() {
            return I.o();
        },
        findItemIndex: e => k.K(e - I.W()),
        getItemOffset: I.i,
        getItemSize: I.u,
        scrollToIndex: (e, t) => U(E, I, e, t)
    }), []);
    for (let [e, o] = I.l(s); e <= o; e++) {
        const o = w(e);
        L.push(/* @__PURE__ */ /* @__PURE__ */ (0, t.jsx)(Q, {
            _e: E.he,
            Se: e,
            ze: I.i(e),
            ye: I.L(e),
            be: d,
            ve: o,
            xe: T,
            Ie: x[Y]
        }, G(o, e)));
    }
    /* @__PURE__ */ /* @__PURE__ */
    return (0, t.jsx)(f, {
        ref: v,
        style: {
            contain: "size style",
            overflowAnchor: "none",
            flex: "none",
            position: "relative",
            width: T ? C : "100%",
            height: T ? "100%" : C,
            pointerEvents: M ? "none" : void 0
        },
        children: L
    });
}), ne = /*#__PURE__*/ /*#__PURE__*/ (0, e.memo)(({ke: {Ee: o, Te: n, Re: r, Oe: s, Me: l, Ce: i, Le: c, Ae: a}, ve: u, qe: f, He: d, Pe: g, _e: h}) => {
    const p = (0, e.useRef)(null);
    return V(() => {
        if (null != s || null != l) return h(p[Y], s, l);
    }, [ s, l, h ]), /* @__PURE__ */ /* @__PURE__ */ (0, t.jsx)("div", {
        ref: p,
        role: i,
        "aria-colindex": o + 1,
        "aria-rowspan": n,
        "aria-colspan": r,
        "aria-sort": c,
        style: a,
        children: u(f, d, {
            rowIndex: g,
            colIndex: o
        })
    });
}), re = /*#__PURE__*/ /*#__PURE__*/ (0, e.memo)(({ke: {We: e, De: o, Ae: n}, ve: r, qe: s, je: l, _e: i}) => /* @__PURE__ */ /* @__PURE__ */ (0, 
t.jsx)("div", {
    role: "row",
    "aria-rowindex": e + 1,
    style: n,
    children: o.map(o => /* @__PURE__ */ /* @__PURE__ */ (0, t.jsx)(ne, {
        ke: o,
        ve: r,
        qe: s,
        He: x(l, o.Ee),
        Pe: e,
        _e: i
    }, o.Ee))
})), se = ({ke: {Be: e, Ae: o}, ve: n, Fe: r, je: s, _e: l}) => /* @__PURE__ */ /* @__PURE__ */ (0, 
t.jsx)("div", {
    role: "rowgroup",
    style: o,
    children: e.map(e => /* @__PURE__ */ /* @__PURE__ */ (0, t.jsx)(re, {
        ke: e,
        ve: n,
        qe: x(r, e.We),
        je: s,
        _e: l
    }, e.We))
}), le = /*#__PURE__*/ /*#__PURE__*/ (0, e.forwardRef)(({children: n, rows: i, cols: c, rowHeight: f, colWidth: d, headerRows: h, sectionRows: p, footerRows: $, headerCols: w, footerCols: m, spans: S, keepMounted: z, bufferSize: y, gap: R = 0, ariaSort: q, onVerticalScroll: H, onHorizontalScroll: P, onScrollEnd: W, onResize: D, style: B, ...F}, U) => {
    "use no memo";
    const X = (0, e.useRef)(null), G = N(H), Q = N(P), Z = N(W), ee = N(D), [te, oe, ne, le, ie] = K(() => {
        const e = I(i, f, R), t = I(c, d, R), o = _(e), n = _(t);
        return [ o, n, e, t, j(o, n) ];
    }), ce = (0, e.useMemo)(() => ne.ne(i, f), [ i, f ]), ae = (0, e.useMemo)(() => le.ne(c, d), [ c, d ]), ue = (0, 
    e.useMemo)(() => ((e = r) => {
        const t = /* @__PURE__ */ new Map;
        for (const o of e) {
            const e = o.rowIndex + (o.rowSpan || 1);
            for (let n = o.rowIndex; n < e; n++) {
                const e = t.get(n);
                e ? e.push(o) : t.set(n, [ o ]);
            }
        }
        return t;
    })(S), [ S ]);
    ne.ee(h, $), le.ee(w, m);
    const fe = b(i), de = b(c);
    fe !== te.A() && te.G(5, [ fe ]), de !== oe.A() && oe.G(5, [ de ]), te.G(9, ne.re(ce, te.H())), 
    oe.G(9, le.re(ae, oe.H()));
    const ge = () => te.C() + oe.C(), [he, pe] = (0, e.useReducer)(ge, void 0, ge), $e = te.P() || oe.P(), we = te.i(0), me = oe.i(0), ve = te.A(), _e = oe.A(), Se = ((e, t, [o, n], [i, c], f, d = r, g = r, h) => {
        const p = e.p(), $ = t.p(), w = e.te(), m = e.oe(), v = t.te(), _ = t.oe();
        o = a(o, w, m), n = s(n, m - 1), i = a(i, v, _), c = s(c, _ - 1);
        const S = E(d, w, m), z = l(v - 1, 0), y = [], b = [], x = [];
        for (const e of g) e.rowIndex < p && e.colIndex < $ && (x.push(e), y.push(e.rowIndex));
        const I = x.length, R = T(S, o, m), q = R < 0 ? -1 : S[R];
        q >= 0 && y.push(q);
        const H = O(u(y), p, w, o, n, m);
        for (let e = 0; e < H.length; e++) for (const t of f.get(H[e]) || r) {
            const {rowIndex: r, colIndex: a} = t, u = M(t, p), f = C(t, $);
            if ((e < 1 || H[e - 1] < r) && a < $ && (u - r > 1 || f - a > 1)) {
                let e = (r < w || l(r, o) < s(u, n + 1) || m < u || q >= r && q < u) && (a < v || l(a, i) < s(f, c + 1) || _ < f);
                for (let t = 0; !e && t < I; t++) {
                    const o = x[t];
                    e = o.rowIndex >= r && o.rowIndex < u && o.colIndex >= a && o.colIndex < f;
                }
                e && x.push(t);
            }
        }
        for (const {rowIndex: e, colIndex: t} of x) {
            const o = T(S, e, m);
            y.push(e), o >= 0 && y.push(S[o]), b.push(t);
        }
        u(y), u(b);
        const P = O(y, p, w, o, n, m), W = O(b, $, v, i, c, _), D = P.length, j = W.length, B = /* @__PURE__ */ new Map, F = [], U = [];
        for (const e of x) {
            const t = M(e, p), o = C(e, $);
            F.push(t), U.push(o);
            const n = W.indexOf(e.colIndex);
            for (let r = P.indexOf(e.rowIndex); r < D && P[r] < t; r++) {
                const t = P[r] * $;
                for (let r = n; r < j && W[r] < o; r++) B.set(t + W[r], e);
            }
        }
        const J = [];
        for (const e of W) J.push(!t.Z(e) && null);
        const V = [], Y = e.i(w), X = [];
        let G = X;
        const K = k.get(e), N = /* @__PURE__ */ new Map;
        for (const r of P) {
            const s = r < w, a = r >= m, u = T(S, r, m), f = s ? 0 : a ? m : u < 0 ? -1 : S[u];
            if (r === f) {
                const e = s ? w : a ? p : u + 1 < S.length ? S[u + 1] : m;
                F.push(e);
                const t = [];
                X.push({
                    Ue: s ? -1 : a ? -2 : -3 - f,
                    Be: t,
                    Ae: A(f, e, s || a ? 0 : null, a ? "bottom" : "top", 4)
                }), G = t;
            } else f < 0 && (G = X);
            const d = u >= 0 && r === f, g = s || a || r === q || r >= o && r <= n, y = d ? Y : null, b = r * $, x = K && K.get(r), I = x && x.De, k = [];
            let E = 0, R = !e.Z(r) && null, O = r + 1, L = !1;
            for (let e = 0; e < j; e++) {
                const o = W[e], n = o < v, a = o >= _, u = n || a || o >= i && o <= c, f = B.get(b + o);
                if (f ? f.rowIndex === r && f.colIndex === o : g && u) {
                    const i = f ? M(f, p) : r + 1, c = f ? C(f, $) : o + 1, u = i - r, g = c - o, w = u > 1, m = g > 1, v = w || m;
                    let _, S;
                    O = l(O, i);
                    const y = n ? t.i(o) : null, b = a ? t.i($) - t.i(c) : null;
                    !1 !== R || w || (_ = r, R = !0), !1 !== J[e] || m || (S = o, J[e] = !0);
                    const x = s ? "columnheader" : o === z && (n || d) ? "rowheader" : "cell", T = v ? u : void 0, A = v ? g : void 0, q = "cell" !== x && h && h.rowIndex === r && h.colIndex === o ? h.order : void 0;
                    let H;
                    if (I) {
                        const e = I.length;
                        for (;E < e && I[E].Ee < o; ) E++;
                        E < e && I[E].Ee === o && (H = I[E]);
                    }
                    if (!H || H.Te !== T || H.Re !== A || H.Je !== y || H.Ve !== b || H.Oe !== _ || H.Me !== S || H.Ce !== x || H.Le !== q) {
                        let e = "1/l" + o;
                        v && (e += "/l" + i + "/l" + c);
                        const t = {
                            contain: "layout style",
                            display: "grid",
                            gridArea: e
                        };
                        w && (t.height = "0px", t.minHeight = "100%", t.zIndex = 1), m && (t.width = "0px", 
                        t.minWidth = "100%"), (n || a) && (t[n ? "insetInlineStart" : "insetInlineEnd"] = (n ? y : b) + "px", 
                        t.position = "sticky", t.zIndex = 2), H = {
                            Ee: o,
                            Te: T,
                            Re: A,
                            Oe: _,
                            Me: S,
                            Ce: x,
                            Le: q,
                            Ae: t,
                            Je: y,
                            Ve: b
                        }, L = !0;
                    }
                    k.push(H);
                }
            }
            if (V.push(R), k.length) {
                const e = x && !L && x.De.length === k.length && x.Ye === y ? x : {
                    We: r,
                    De: k,
                    Ae: A(r, O, y, "top", 3),
                    Ye: y
                };
                N.set(r, e), G.push(e);
            }
        }
        return k.set(e, N), {
            Xe: L(e, P, V, u(F), "max-content", p),
            Ge: L(t, W, J, u(U), "minmax(max-content,auto)", $),
            Ke: X
        };
    })(ne, le, te.l(y), oe.l(y), ue, p, z, q), ze = N(e => ((e, t, o, n, s, l = r, {rowIndex: i, colIndex: c, rowAlign: a, colAlign: u}) => {
        null != i && J(e, t, n, l, i, a, !1), null != c && J(e, o, s, r, c, u, !0);
    })(ie, te, oe, ne, le, p, e));
    return V(() => {
        const e = e => {
            e ? (0, o.flushSync)(pe) : pe();
        };
        te.X(1, e), oe.X(1, e);
        let t = !1;
        te.X(4, () => {
            t = !0, G.current && G.current(te.q());
        }), oe.X(4, () => {
            t = !0, Q.current && Q.current(oe.q());
        });
        const n = () => {
            !t || te.P() || oe.P() || (t = !1, Z.current && Z.current());
        };
        let r;
        te.X(8, n), oe.X(8, n);
        const s = () => {
            r || (r = !0, g(() => {
                r = !1, ee.current && ee.current();
            }));
        };
        return te.X(2, s), oe.X(2, s), ie.ge(X[Y]), () => {
            te.M(), oe.M(), ie.M();
        };
    }, []), V(() => {
        ie.we();
    }, [ he ]), (0, e.useImperativeHandle)(U, () => ({
        get verticalScrollOffset() {
            return te.q();
        },
        get horizontalScrollOffset() {
            return oe.q();
        },
        get scrollHeight() {
            return v(te);
        },
        get scrollWidth() {
            return v(oe);
        },
        get viewportHeight() {
            return te.o();
        },
        get viewportWidth() {
            return oe.o();
        },
        findRowIndex: ne.K,
        findColIndex: le.K,
        getRowOffset: te.i,
        getColOffset: oe.i,
        getRowSize: te.u,
        getColSize: oe.u,
        scrollToIndex: e => ze[Y](e),
        scrollTo: ({vertical: e, horizontal: t}) => ((e, t, o) => {
            null != t && e.pe(!1, () => t), null != o && e.pe(!0, () => o);
        })(ie, e, t),
        scrollBy: ({vertical: e, horizontal: t}) => ((e, t, o, n, r) => {
            if (null != n) {
                const o = n + t.q();
                e.pe(!1, () => o);
            }
            if (null != r) {
                const t = r + o.q();
                e.pe(!0, () => t);
            }
        })(ie, te, oe, e, t)
    }), []), /* @__PURE__ */ /* @__PURE__ */ (0, t.jsx)("div", {
        role: "table",
        "aria-rowcount": ve,
        "aria-colcount": _e,
        ...F,
        style: {
            overflow: "auto",
            contain: "strict",
            width: "100%",
            height: "100%",
            ...B
        },
        children: /* @__PURE__ */ /* @__PURE__ */ (0, t.jsx)("div", {
            ref: X,
            style: {
                contain: "size style",
                overflowAnchor: "none",
                flex: "none",
                display: "grid",
                gridTemplateRows: Se.Xe,
                gridTemplateColumns: Se.Ge,
                gap: R,
                marginTop: we,
                marginInlineStart: me,
                height: v(te) - we,
                pointerEvents: $e ? "none" : void 0
            },
            children: Se.Ke.map(e => "Be" in e ? /* @__PURE__ */ /* @__PURE__ */ (0, t.jsx)(se, {
                ke: e,
                ve: n,
                Fe: i,
                je: c,
                _e: ie.he
            }, e.Ue) : /* @__PURE__ */ /* @__PURE__ */ (0, t.jsx)(re, {
                ke: e,
                ve: n,
                qe: x(i, e.We),
                je: c,
                _e: ie.he
            }, e.We))
        })
    });
}), ie = (e, t) => t ? `calc(${100 * e}% + ${t}px)` : 100 * e + "%", ce = /*#__PURE__*/ /*#__PURE__*/ (0, 
e.memo)(({ve: o, _e: n, Se: r, ze: s, Ne: l, Qe: i, ye: c}) => {
    const a = (0, e.useRef)(null);
    V(() => n(a[Y], r), [ r ]);
    const u = (0, e.useMemo)(() => ({
        contain: "layout style",
        position: "absolute",
        top: s,
        insetInlineStart: l,
        width: i,
        visibility: c ? "hidden" : void 0
    }), [ s, l, i, c ]);
    /* @__PURE__ */ /* @__PURE__ */
    return (0, t.jsx)("div", {
        ref: a,
        style: u,
        children: o
    });
}), ae = /*#__PURE__*/ /*#__PURE__*/ (0, e.forwardRef)(({children: n, data: r, lanes: i, gap: c, itemSize: a, bufferSize: f, keepMounted: d, cache: g, onScroll: h, onScrollEnd: p, onResize: $, style: w, ...m}, y) => {
    "use no memo";
    const b = (0, e.useRef)(null), x = N(h), I = N(p), k = N($), [E, T, R] = K(() => {
        const e = ((e, t, o = 0, n, r) => {
            let i = l(t, 1), c = r && r[1] || n || 40, a = -1, f = n ? void 0 : /* @__PURE__ */ new Set, d = !n;
            const g = r && r[0], h = g ? S(g.slice(0, s(e, g.length)), l(0, e - g.length)) : S([], e), p = [], $ = [], w = [], m = e => {
                const t = h[e];
                return -1 === t ? c : t;
            }, v = t => {
                if (t = s(t, e - 1), a >= t) return;
                const n = [], r = [];
                for (let e = 0; e < i; e++) n.push(0), r.push(-1);
                for (let e = a, t = i; e >= 0 && t; e--) {
                    const o = $[e];
                    -1 === r[o] && (r[o] = e, n[o] = p[e] + m(e), t--);
                }
                for (;a < t; ) {
                    const e = ++a;
                    let t = 0, s = 1 / 0, c = 1 / 0;
                    for (let e = 0; e < i; e++) {
                        const l = n[e] + (r[e] >= 0 ? o : 0);
                        (l < s || l === s && r[e] < c) && (t = e, s = l, c = r[e]);
                    }
                    p[e] = s, $[e] = t, n[t] = s + m(e), r[t] = e, w[e] = l(e ? w[e - 1] : 0, n[t]);
                }
            }, _ = t => t >= e ? b() : (v(t), p[t]), y = e => (v(e), w[e]), b = () => e ? y(e - 1) : 0, x = t => {
                if (!e) return 0;
                const o = z(y, e, t);
                return y(o) <= t ? o + 1 : o;
            };
            return {
                l: (t, o) => {
                    const n = z(_, e, o);
                    return [ s(x(t), n), n ];
                },
                i: _,
                u: m,
                h: (e, t = -1) => h[e] === t,
                v: (t, n, r, l) => {
                    let g = x(r);
                    for (;g > 0 && !n(g - 1); ) g--;
                    for (;g < e && n(g); ) g++;
                    const p = _(g);
                    for (const [e, o] of t) h[e] = o, f && f.add(e), a = s(e - 1, a);
                    let $ = _(g) - p;
                    if (f && l) {
                        const e = [];
                        let t = 0;
                        if (f.forEach(n => {
                            const r = h[n];
                            r > 0 && (e.push(r), t += r + o);
                        }), t > l * i) {
                            u(e);
                            const t = e.length, o = t / 2 | 0, n = t % 2 == 0 ? (e[o - 1] + e[o]) / 2 : e[o], s = x(r + $), l = _(s);
                            c = n, a = -1, $ += _(s) - l, f = void 0, d = !1;
                        }
                    }
                    return $;
                },
                t: b,
                p: () => e,
                $: t => {
                    const o = t - e;
                    return a = s(t - 1, a), e = t, o > 0 ? S(h, o) : h.splice(o), 0;
                },
                re: (e, t = 0, r) => {
                    if ((e = l(e, 1)) === i && t === o) return;
                    const s = x(r), c = _(s);
                    return i = e, o = t, a = -1, f = n ? void 0 : /* @__PURE__ */ new Set, _(s) - c;
                },
                m: () => d,
                N: () => [ h.slice(), c ],
                Ze: () => i,
                et: () => o,
                tt: e => (v(e), $[e])
            };
        })(r.length, i, c, a, g), t = _(e);
        return [ t, e, W(t, !1) ];
    });
    r.length !== E.A() && E.G(5, [ r.length ]), E.G(9, T.re(i, c, E.H()));
    const [O, M] = (0, e.useReducer)(E.C, void 0, E.C), C = E.P(), L = E.t();
    V(() => (E.X(1, e => {
        e ? (0, o.flushSync)(M) : M();
    }), E.X(4, () => {
        x.current && x.current(E.q());
    }), E.X(8, () => {
        I.current && I.current();
    }), E.X(2, () => {
        k.current && k.current();
    }), R.ge(b[Y]), () => {
        E.M(), R.M();
    }), []), V(() => {
        R.we();
    }, [ O ]), (0, e.useImperativeHandle)(y, () => ({
        get cache() {
            return T.N();
        },
        get scrollOffset() {
            return E.q();
        },
        get scrollSize() {
            return v(E);
        },
        get viewportSize() {
            return E.o();
        },
        getItemOffset: E.i,
        getItemSize: E.u,
        scrollToIndex: (e, t) => U(R, E, e, t),
        scrollTo: e => B(R, e),
        scrollBy: e => F(R, E, e)
    }), []);
    const A = [], q = T.Ze(), H = T.et(), P = ie(1 / q, H / q - H), D = e => {
        const o = n(r[e], e), s = T.tt(e);
        /* @__PURE__ */ /* @__PURE__ */
        return (0, t.jsx)(ce, {
            _e: R.he,
            Se: e,
            ze: E.i(e),
            Ne: ie(s / q, s * H / q),
            Qe: P,
            ye: E.L(e),
            ve: o
        }, G(o, e));
    };
    if (d) {
        const e = new Set(d);
        for (let [t, o] = E.l(f); t <= o; t++) e.add(t);
        u([ ...e ]).forEach(e => {
            e < r.length && A.push(D(e));
        });
    } else for (let [e, t] = E.l(f); e <= t; e++) A.push(D(e));
    /* @__PURE__ */ /* @__PURE__ */
    return (0, t.jsx)("div", {
        ...m,
        style: {
            display: "block",
            overflowY: "auto",
            contain: "strict",
            width: "100%",
            height: "100%",
            ...w
        },
        children: /* @__PURE__ */ /* @__PURE__ */ (0, t.jsx)("div", {
            ref: b,
            style: {
                contain: "size style",
                overflowAnchor: "none",
                flex: "none",
                position: "relative",
                width: "100%",
                height: L,
                pointerEvents: C ? "none" : void 0
            },
            children: A
        })
    });
});

exports.VGrid = le, exports.VList = te, exports.VMasonry = ae, exports.Virtualizer = ee, 
exports.WindowVirtualizer = oe;
//# sourceMappingURL=index.cjs.map