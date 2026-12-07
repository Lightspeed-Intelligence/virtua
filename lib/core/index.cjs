Object.defineProperty(exports, Symbol.toStringTag, {
    value: "Module"
});

var e, t = [], {min: o, max: n, abs: r, floor: s} = Math, l = (e, t, r) => o(r, n(t, e)), c = e => e.sort((e, t) => e - t), i = setTimeout, a = clearTimeout, u = "function" == typeof queueMicrotask ? queueMicrotask : e => {
    Promise.resolve().then(e);
}, f = () => {
    let e;
    return [ new Promise(t => {
        e = t;
    }), e ];
}, p = "undefined" != typeof window, $ = e => e.ownerDocument, g = e => e.defaultView, d = () => (null == e && (e = /iP(hone|od|ad)/.test(navigator.userAgent) || "MacIntel" === navigator.platform && navigator.maxTouchPoints > 0), 
e), m = (e, t, o) => {
    const n = o ? "unshift" : "push";
    for (let o = 0; o < t; o++) e[n](-1);
    return e;
}, h = (e, t, o, n = 0, r = t - 1) => {
    let c = n;
    for (;n <= r; ) {
        const t = s((n + r) / 2);
        e(t) <= o ? (c = t, n = t + 1) : r = t - 1;
    }
    return l(c, 0, t - 1);
}, w = e => "number" == typeof e ? e : e.length, v = /*#__PURE__*/ new WeakMap, x = (e, t, o) => {
    const n = [];
    for (const r of e) r >= t && r < o && n.push(r);
    return c(n);
}, b = (e, t, o) => {
    if (t >= o) return -1;
    let n = 0, r = e.length;
    for (;n < r; ) {
        const o = n + r >> 1;
        e[o] <= t ? n = o + 1 : r = o;
    }
    return n - 1;
}, S = (e, t, o, n, r) => {
    const s = t.length;
    for (;o < s && t[o] < n; o++) {
        const n = t[o];
        n > r && (e.push(n), r = n);
    }
    return o;
}, y = (e, t, o, n, r, s) => {
    const l = [];
    for (let e = 0; e < o; e++) l.push(e);
    const c = S(l, e, 0, n, o - 1);
    for (let e = n; e <= r; e++) l.push(e);
    S(l, e, c, s, r);
    for (let e = s; e < t; e++) l.push(e);
    return l;
}, k = (e, t) => o(e.rowIndex + (e.rowSpan || 1), t), _ = (e, t) => o(e.colIndex + (e.colSpan || 1), t), I = (e, t, n, r, s, l) => {
    const c = t.length, i = r.length;
    let a = "[l0]", u = 0, f = 0, p = 0;
    for (;u < l; ) {
        for (;p < i && r[p] <= u; ) p++;
        const $ = f < c ? t[f] : l;
        let g, d;
        if ($ === u) {
            g = u + 1;
            const t = n[f];
            d = null == t ? e.$getItemSize(u) + "px" : t ? s : "minmax(" + e.$getItemSize(u) + "px,auto)", 
            f++;
        } else g = o($, p < i ? r[p] : l), d = "minmax(" + (e.$getItemOffset(g - 1) + e.$getItemSize(g - 1) - e.$getItemOffset(u)) + "px,auto)";
        a += " " + d + " [l" + g + "]", u = g;
    }
    return a;
}, z = (e, t, o, n, r) => {
    const s = {
        display: "grid",
        gridTemplateRows: "subgrid",
        gridTemplateColumns: "subgrid",
        gridColumn: "1/-1",
        gridRow: "l" + e + "/l" + t
    };
    return null != o && (s.position = "sticky", s[n] = o + "px", s.zIndex = r), s;
}, T = e => {
    let t;
    return {
        t(o) {
            (t || (t = new (g($(o)).ResizeObserver)(e))).observe(o);
        },
        o(e) {
            t.unobserve(e);
        },
        l() {
            t && t.disconnect();
        }
    };
}, E = [ "ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " " ], M = (e, t, o, s, l, c, f) => {
    let p, $, g, m, h = 0, w = 0, v = 0, x = !1, b = !1, S = !1, y = !1, k = !1, _ = 0, I = !1, z = 0, T = 0, M = !1;
    const L = e.i, O = o.ownerDocument, R = O && O.defaultView, P = Date.now, A = s ? "scrollLeft" : "scrollTop", q = s ? "left" : "top", C = (e, t = {}) => {
        L.u && L.u(e, t);
    }, W = e => l ? -e : e, j = () => W(o[A]), D = () => n(0, s ? o.scrollWidth - o.clientWidth : o.scrollHeight - o.clientHeight), U = () => D() - j() <= L.p + 1, F = (e, t) => {
        o.scrollTo({
            [q]: W(e),
            behavior: t ? "smooth" : "instant"
        });
    }, J = t => {
        const o = j();
        _ = o, $ = r(o - t) < 1 ? void 0 : o, e.$update(14, o), e.$isShifting() && !M && G();
    }, V = () => {
        a(m), R && R.cancelAnimationFrame(z);
    }, B = () => {
        if (b || S && !(L.$ && S && P() - w > 3e3)) return b = !1, C("scroll_end_rearm", {
            touching: S
        }), void G();
        if (S && (S = !1, C("stale_touch")), L.$ && T < 2 && R && !O.hidden) return T++, 
        void (z = R.requestAnimationFrame(B));
        y = I = M = !1, g = void 0;
        const t = e.$isUserScrolling();
        e.$update(2), t && C("gesture_end"), L.m && !e.$isFollowing() && U() && e.h(!0, "end");
    }, G = (e = L.v) => {
        V(), T = 0, M = !0, m = i(B, e);
    }, X = () => {
        e.$isUserScrolling() || C("gesture_start"), e.$update(11);
    }, Y = () => {
        g = void 0, p && p(), e.$isManualScrolling() && (C("manual_cancel"), e.$update(10));
    }, H = () => {
        h = P();
        const t = j(), o = t - _;
        _ = t;
        const n = null != $ && r(t - $) < 1;
        if ($ = void 0, n) return C("echo", {
            offset: t
        }), void (e.$isUserScrolling() && G());
        y && (k = !0);
        const s = S || y || b || x || h - v < 1e3 || L.$ && d() && !e.$isManualScrolling() && D() - t > 1;
        L.$ && s && X(), L.m && !e.$isManualScrolling() && (!S && t > D() && (I = !0), U() ? e.$isFollowing() || e.h(!0, "end") : o < 0 && e.$isFollowing() && !I && e.h(!1, s ? "gesture" : "native")), 
        f && e.$update(6, f()), e.$update(1, t), null != g && e.$isManualScrolling() && t >= g - 1 || L.$ && !S && !b && e.$isUserScrolling() && (e.$isFollowing() && (I || D() - t <= 1) || t >= 0 && t < 1) ? G(0) : G();
    }, Z = t => {
        if (t.ctrlKey) return;
        if (Y(), v = P(), I = !1, b || !e.$isScrolling()) return;
        const o = P() - h;
        150 > o && 50 < o && (s ? t.deltaX : t.deltaY) && (b = !0);
    }, K = t => {
        w = v = P();
        const o = t ? t.touches : void 0;
        o && o.length || S && (S = !1, d() && (y = !0), L.$ && (e.$isUserScrolling() ? G() : (y = !1, 
        e.$update(12))));
    }, N = e => {
        S = !0, w = P(), y = k = I = !1, Y();
        const o = e.target;
        if (o && o !== t && o.addEventListener) {
            const e = t => {
                o.removeEventListener("touchend", e), o.removeEventListener("touchcancel", e), K(t);
            };
            o.addEventListener("touchend", e, {
                passive: !0
            }), o.addEventListener("touchcancel", e, {
                passive: !0
            });
        }
    }, Q = () => {
        w = P(), L.$ && X();
    }, ee = () => {
        !1 !== O.hidden && (S = b = x = !1);
    }, te = e => {
        e.target === t && "touch" !== e.pointerType && (x = !0, Y());
    }, oe = () => {
        x && (x = !1, v = P());
    }, ne = e => {
        E.includes(e.key) && (v = P());
    };
    return t.addEventListener("scroll", H), t.addEventListener("wheel", Z, {
        passive: !0
    }), t.addEventListener("touchstart", N, {
        passive: !0
    }), t.addEventListener("touchmove", Q, {
        passive: !0
    }), t.addEventListener("touchend", K, {
        passive: !0
    }), t.addEventListener("touchcancel", K, {
        passive: !0
    }), t.addEventListener("pointerdown", te, {
        passive: !0
    }), t.addEventListener("keydown", ne, {
        passive: !0
    }), R && (R.addEventListener("pagehide", ee), R.addEventListener("pointerup", oe, {
        passive: !0
    }), R.addEventListener("pointercancel", oe, {
        passive: !0
    }), O.addEventListener("visibilitychange", ee)), _ = j(), {
        S: H,
        l: () => {
            t.removeEventListener("scroll", H), t.removeEventListener("wheel", Z), t.removeEventListener("touchstart", N), 
            t.removeEventListener("touchmove", Q), t.removeEventListener("touchend", K), t.removeEventListener("touchcancel", K), 
            t.removeEventListener("pointerdown", te), t.removeEventListener("keydown", ne), 
            R && (R.removeEventListener("pagehide", ee), R.removeEventListener("pointerup", oe), 
            R.removeEventListener("pointercancel", oe), O.removeEventListener("visibilitychange", ee)), 
            V();
        },
        k: () => {
            const t = !S, [n, s, l] = e._(t);
            if (l) {
                const e = j(), t = D();
                return r(t - e) >= 1 && (F(t), C("pin", {
                    from: e,
                    to: t
                })), void J(e);
            }
            if (!n) return;
            k && c && (C("momentum_hack", {
                jump: n
            }), c()), k = !1;
            const i = e.$getScrollOffset(), a = i + n, u = e.$getStartSpacerSize() + e.$getTotalSize() - e.$getViewportSize(), f = j();
            a <= 0 || a >= u || i >= u ? F(a) : o.scrollBy({
                [q]: W(n),
                behavior: "instant"
            }), C("flush", {
                jump: n,
                from: i,
                to: a
            }), L.$ ? J(f) : _ = j(), s && (p && p(), !L.$ && e.$getViewportSize() > e.$getTotalSize() && e.$update(1, j()));
        },
        I: U,
        T: t => {
            Y(), e.h(!0, "api");
            const o = j(), n = D();
            t && r(n - o) >= 1 ? (e.$update(8, n - e.$getStartSpacerSize()), e.$update(7), g = n, 
            F(n, !0), G()) : e.$update(12);
        },
        M: (t, o) => {
            let n, r, s;
            g = void 0, p && p(), L.m && e.h(!1, "api");
            const l = p = () => {
                n = !0, a(r), s && s(), p === l && (p = void 0);
            }, c = () => {
                if (n) return;
                if (e.$getViewportSize() && (a(r), r = i(l, 150)), o) {
                    for (let [t, o] = e.$getRange(0); t <= o; t++) if (e.$isUnmeasuredItem(t)) return;
                    l();
                }
                e.$update(7);
                const s = t();
                C("manual_scroll", {
                    to: s,
                    smooth: !!o
                }), F(s, o);
            };
            o && e.$update(8, t()), (() => {
                if (n) return;
                let t;
                s = e.$subscribe(2, () => {
                    t || (t = !0, u(() => {
                        t = !1, c();
                    }));
                }), c();
            })();
        }
    };
}, L = (e, t) => {
    e.$scroll(() => t);
}, O = (e, t, r, s, c, i, a) => {
    const u = t.$getItemsLength(), f = r.$getPinnedStart(), p = r.$getTrailStart();
    c = l(c, 0, u - 1);
    const $ = x(s, f, p), g = b($, c, p), d = g < 0 ? -1 : $[g], m = () => r.$getItemOffset(f) + (d < 0 || d === c ? 0 : r.$getItemOffset(d + 1) - r.$getItemOffset(d)), h = () => r.$getItemOffset(u) - r.$getItemOffset(p);
    if ("nearest" === i) {
        if (c < f || c >= p) return;
        const e = m(), r = t.$getScrollOffset() + e, s = t.$getViewportSize() - e - h(), l = t.$getItemSize(c);
        let a = t.$getItemOffset(c);
        if (d === c) {
            const e = (g + 1 < $.length ? $[g + 1] : p) - 1;
            a = n(a, o(r, t.$getItemOffset(e) + t.$getItemSize(e) - l));
        }
        if (a < r) i = "start"; else {
            if (!(a + l > r + s)) return;
            i = "end";
        }
    }
    e.$scroll(a, () => {
        const e = m(), o = t.$getItemSize(c) - (t.$getViewportSize() - e - h());
        return t.$getItemOffset(c) - e + ("end" === i ? o : "center" === i ? o / 2 : 0);
    });
};

exports.ACTION_ITEMS_LENGTH_CHANGE = 5, exports.ACTION_RELAYOUT = 9, exports.ACTION_START_MARGIN_CHANGE = 13, 
exports.ACTION_START_OFFSET_CHANGE = 6, exports.UPDATE_SCROLL_END_EVENT = 8, exports.UPDATE_SCROLL_EVENT = 4, 
exports.UPDATE_SIZE_EVENT = 2, exports.UPDATE_VIRTUAL_STATE = 1, exports.createContainerDriver = (e, t) => {
    let o, n, r = f(), s = !0;
    const l = /* @__PURE__ */ new WeakMap, c = T(r => {
        const c = [];
        for (const {target: i, contentRect: {width: a, height: u}} of r) if (i === o) a || u ? (s || n.S(), 
        s = !0, e.$update(4, t ? a : u)) : s = !1; else if (i.offsetParent) {
            const e = l.get(i);
            null != e && c.push([ e, t ? a : u ]);
        }
        c.length && e.$update(3, c);
    });
    return {
        $observe(s, l = s.parentElement) {
            c.t(o = l), n = M(e, l, l, t, t && "rtl" === getComputedStyle(l).direction, () => {
                const e = t ? "overflowX" : "overflowY", o = l.style, n = o[e];
                o[e] = "hidden", i(() => {
                    o[e] = n;
                });
            }), r[1](!0);
        },
        $dispose() {
            c.l(), n && n.l(), r[1](!1), r = f();
        },
        $observeItem: (e, t) => (l.set(e, t), c.t(e), () => {
            l.delete(e), c.o(e);
        }),
        async $scroll(e, t) {
            await r[0] && n.M(e, t);
        },
        async $scrollToEnd(e) {
            await r[0] && n.T(e);
        },
        $effect() {
            n && n.k();
        },
        $getBaseOffset: e.$getStartSpacerSize
    };
}, exports.createContainerGridDriver = (e, t) => {
    let o, n, r, s = f(), l = !0;
    const c = /* @__PURE__ */ new WeakMap, a = /* @__PURE__ */ new WeakMap, u = T(s => {
        const i = [], u = [];
        for (const {target: f, contentRect: {width: p, height: $}} of s) if (f === o) p || $ ? (l || (n.S(), 
        r.S()), l = !0, e.$update(4, $), t.$update(4, p)) : l = !1; else if (f.offsetParent) {
            const e = c.get(f), t = a.get(f);
            null != e && i.push([ e, $ ]), null != t && u.push([ t, p ]);
        }
        i.length && e.$update(3, i), u.length && t.$update(3, u);
    });
    return {
        async $scroll(e, t) {
            await s[0] && (e ? r : n).M(t);
        },
        $observe(l, c = l.parentElement) {
            u.t(o = c);
            const a = (e, t) => M(e, c, c, t, t && "rtl" === getComputedStyle(c).direction, () => {
                const e = t ? "overflowX" : "overflowY", o = c.style, n = o[e];
                o[e] = "hidden", i(() => {
                    o[e] = n;
                });
            });
            n = a(e, !1), r = a(t, !0), s[1](!0);
        },
        $dispose() {
            u.l(), n && n.l(), r && r.l(), s[1](!1), s = f();
        },
        $observeItem: (e, t, o) => (null != t && c.set(e, t), null != o && a.set(e, o), 
        u.t(e), () => {
            c.delete(e), a.delete(e), u.o(e);
        }),
        $effect() {
            n && n.k(), r && r.k();
        }
    };
}, exports.createGridLayout = (e, t, r = 0) => {
    let i = w(e);
    const a = "number" == typeof t, u = "auto" === t;
    let f = (a ? t : 40) + r, p = -1, $ = 0, g = u, d = 0, v = 0, x = null;
    const b = [], S = [], y = [], k = e => u || !!y[e], _ = () => {
        b.length || m(b, i);
    }, I = e => {
        const t = b[e];
        return -1 === t ? f : t;
    }, z = e => {
        if (!i) return 0;
        if (!b.length) return e * f;
        if (p >= e) return S[e];
        p < 0 && (S[0] = 0, p = 0);
        let t = p, o = S[t];
        for (;t < e; ) o += I(t), S[++t] = o;
        return p = e, o;
    }, T = (e, t) => {
        b[e] = t, p = o(e, p);
    }, E = e => b.length ? h(z, i, e) : f ? l(s(e / f), 0, i - 1) : 0, M = () => o(d, i), L = () => n(i - v, M()), O = e => (b.length ? I(e) : f) - r;
    return {
        $getRange: (e, t) => {
            const o = z(M()), s = z(i) - z(L()), l = e + (o ? o - r : 0);
            return [ E(l), E(n(l, t - (s ? s - r : 0))) ];
        },
        $findIndex: E,
        $getItemOffset: z,
        $getItemSize: O,
        $resize: (e, t, o, s) => {
            let l = e.reduce((e, [o, n]) => k(o) && t(o) ? e + (n - O(o)) : e, 0);
            for (const [t, o] of e) k(t) && (_(), $ += -1 === b[t] ? o : o - O(t), T(t, o + r));
            if (g && s && $ > s) {
                let e = 0;
                const t = E(o + l), r = [];
                b.forEach((o, n) => {
                    -1 !== o && (o && r.push(o), n < t && e++);
                }), p = -1, c(r);
                const s = r.length, i = s / 2 | 0, a = s % 2 == 0 ? (r[i - 1] + r[i]) / 2 : r[i], u = f;
                l += ((f = a) - u) * n(t - e, 0), g = !1;
            }
            return l;
        },
        $isSizeEqual: (e, t = -1) => {
            const o = b.length ? b[e] : -1;
            return -1 === t ? k(e) && -1 === o : o === t + r;
        },
        $getTotalSize: () => i ? z(i) - r : 0,
        $getLength: () => i,
        $setLength: e => {
            const t = e - i;
            return p = o(e - 1, p), i = e, b.length && (t > 0 ? m(b, t) : b.splice(t)), 0;
        },
        $isEstimating: () => g,
        $isMeasurable: k,
        $setPinned: (e = 0, t = 0) => {
            d = e, v = t;
        },
        $getPinnedStart: M,
        $getTrailStart: L,
        $getSizes: (e, t) => "number" == typeof t ? a ? t : null : a || u || "auto" === t ? null : e.map(e => null != e ? e[t] : null),
        $relayout: (e, t) => {
            if (null == e) return;
            if ("number" == typeof e) {
                const o = e + r;
                if (o === f) return;
                const n = E(t) * (o - f);
                return f = o, n;
            }
            if (e === x && i === y.length) return;
            x = e, y.length = i, _();
            const o = E(t), n = z(o);
            let s;
            for (let t = 0; t < i; t++) {
                const o = e[t], n = "number" != typeof o;
                if (!n || !y[t]) {
                    y[t] = n;
                    const e = n ? -1 : o + r;
                    b[t] !== e && (T(t, e), s = !0);
                }
            }
            return s ? z(o) - n : void 0;
        }
    };
}, exports.createGridPlan = (e, r, [s, i], [a, u], f, p = t, $ = t, g) => {
    const d = e.$getLength(), m = r.$getLength(), h = e.$getPinnedStart(), w = e.$getTrailStart(), S = r.$getPinnedStart(), T = r.$getTrailStart();
    s = l(s, h, w), i = o(i, w - 1), a = l(a, S, T), u = o(u, T - 1);
    const E = x(p, h, w), M = n(S - 1, 0), L = [], O = [], R = [];
    for (const e of $) e.rowIndex < d && e.colIndex < m && (R.push(e), L.push(e.rowIndex));
    const P = R.length, A = b(E, s, w), q = A < 0 ? -1 : E[A];
    q >= 0 && L.push(q);
    const C = y(c(L), d, h, s, i, w);
    for (let e = 0; e < C.length; e++) for (const r of f.get(C[e]) || t) {
        const {rowIndex: t, colIndex: l} = r, c = k(r, d), f = _(r, m);
        if ((e < 1 || C[e - 1] < t) && l < m && (c - t > 1 || f - l > 1)) {
            let e = (t < h || n(t, s) < o(c, i + 1) || w < c || q >= t && q < c) && (l < S || n(l, a) < o(f, u + 1) || T < f);
            for (let o = 0; !e && o < P; o++) {
                const n = R[o];
                e = n.rowIndex >= t && n.rowIndex < c && n.colIndex >= l && n.colIndex < f;
            }
            e && R.push(r);
        }
    }
    for (const {rowIndex: e, colIndex: t} of R) {
        const o = b(E, e, w);
        L.push(e), o >= 0 && L.push(E[o]), O.push(t);
    }
    c(L), c(O);
    const W = y(L, d, h, s, i, w), j = y(O, m, S, a, u, T), D = W.length, U = j.length, F = /* @__PURE__ */ new Map, J = [], V = [];
    for (const e of R) {
        const t = k(e, d), o = _(e, m);
        J.push(t), V.push(o);
        const n = j.indexOf(e.colIndex);
        for (let r = W.indexOf(e.rowIndex); r < D && W[r] < t; r++) {
            const t = W[r] * m;
            for (let r = n; r < U && j[r] < o; r++) F.set(t + j[r], e);
        }
    }
    const B = [];
    for (const e of j) B.push(!r.$isMeasurable(e) && null);
    const G = [], X = e.$getItemOffset(h), Y = [];
    let H = Y;
    const Z = v.get(e), K = /* @__PURE__ */ new Map;
    for (const t of W) {
        const o = t < h, l = t >= w, c = b(E, t, w), f = o ? 0 : l ? w : c < 0 ? -1 : E[c];
        if (t === f) {
            const e = o ? h : l ? d : c + 1 < E.length ? E[c + 1] : w;
            J.push(e);
            const t = [];
            Y.push({
                $key: o ? -1 : l ? -2 : -3 - f,
                $rows: t,
                $style: z(f, e, o || l ? 0 : null, l ? "bottom" : "top", 4)
            }), H = t;
        } else f < 0 && (H = Y);
        const p = c >= 0 && t === f, $ = o || l || t === q || t >= s && t <= i, v = p ? X : null, x = t * m, y = Z && Z.get(t), I = y && y.$cells, L = [];
        let O = 0, R = !e.$isMeasurable(t) && null, P = t + 1, A = !1;
        for (let e = 0; e < U; e++) {
            const s = j[e], l = s < S, c = s >= T, i = l || c || s >= a && s <= u, f = F.get(x + s);
            if (f ? f.rowIndex === t && f.colIndex === s : $ && i) {
                const i = f ? k(f, d) : t + 1, a = f ? _(f, m) : s + 1, u = i - t, $ = a - s, h = u > 1, w = $ > 1, v = h || w;
                let x, b;
                P = n(P, i);
                const S = l ? r.$getItemOffset(s) : null, y = c ? r.$getItemOffset(m) - r.$getItemOffset(a) : null;
                !1 !== R || h || (x = t, R = !0), !1 !== B[e] || w || (b = s, B[e] = !0);
                const z = o ? "columnheader" : s === M && (l || p) ? "rowheader" : "cell", T = v ? u : void 0, E = v ? $ : void 0, q = "cell" !== z && g && g.rowIndex === t && g.colIndex === s ? g.order : void 0;
                let C;
                if (I) {
                    const e = I.length;
                    for (;O < e && I[O].$col < s; ) O++;
                    O < e && I[O].$col === s && (C = I[O]);
                }
                if (!C || C.$rowSpan !== T || C.$colSpan !== E || C.$start !== S || C.$end !== y || C.$measureRow !== x || C.$measureCol !== b || C.$role !== z || C.$sort !== q) {
                    let e = "1/l" + s;
                    v && (e += "/l" + i + "/l" + a);
                    const t = {
                        contain: "layout style",
                        display: "grid",
                        gridArea: e
                    };
                    h && (t.height = "0px", t.minHeight = "100%", t.zIndex = 1), w && (t.width = "0px", 
                    t.minWidth = "100%"), (l || c) && (t[l ? "insetInlineStart" : "insetInlineEnd"] = (l ? S : y) + "px", 
                    t.position = "sticky", t.zIndex = 2), C = {
                        $col: s,
                        $rowSpan: T,
                        $colSpan: E,
                        $measureRow: x,
                        $measureCol: b,
                        $role: z,
                        $sort: q,
                        $style: t,
                        $start: S,
                        $end: y
                    }, A = !0;
                }
                L.push(C);
            }
        }
        if (G.push(R), L.length) {
            const e = y && !A && y.$cells.length === L.length && y.$top === v ? y : {
                $row: t,
                $cells: L,
                $style: z(t, P, v, "top", 3),
                $top: v
            };
            K.set(t, e), H.push(e);
        }
    }
    return v.set(e, K), {
        $rowTemplate: I(e, W, G, c(J), "max-content", d),
        $colTemplate: I(r, j, B, c(V), "minmax(max-content,auto)", m),
        $groups: Y
    };
}, exports.createGridSpanIndex = (e = t) => {
    const o = /* @__PURE__ */ new Map;
    for (const t of e) {
        const e = t.rowIndex + (t.rowSpan || 1);
        for (let n = t.rowIndex; n < e; n++) {
            const e = o.get(n);
            e ? e.push(t) : o.set(n, [ t ]);
        }
    }
    return o;
}, exports.createListLayout = (e, t, r) => {
    let s = r && r[1] || t || 40, l = -1, i = 0, a = !t, u = 0;
    const f = r && r[0], p = f ? m(f.slice(0, o(e, f.length)), n(0, e - f.length)) : m([], e), $ = m([], e + 1), g = e => {
        const t = p[e];
        return -1 === t ? s : t;
    }, d = t => {
        if (!e) return 0;
        if (l >= t) return $[t];
        l < 0 && ($[0] = 0, l = 0);
        let o = l, n = $[o];
        for (;o < t; ) n += g(o), $[++o] = n;
        return l = t, n;
    };
    return {
        $getRange: (t, n) => {
            let r, s;
            return u = o(u, e - 1), d(u) <= t ? (s = h(d, e, n, u), r = h(d, e, t, u, s)) : (r = h(d, e, t, void 0, u), 
            s = h(d, e, n, r)), u = r, [ r, s ];
        },
        $findIndex: t => h(d, e, t),
        $getItemOffset: d,
        $getItemSize: g,
        $isSizeEqual: (e, t = -1) => p[e] === t,
        $resize: (t, r, u, f) => {
            let $ = t.reduce((e, [t, o]) => r(t) ? e + (o - g(t)) : e, 0);
            for (const [e, n] of t) i += -1 === p[e] ? n : n - g(e), p[e] = n, l = o(e, l);
            if (a && f && i > f) {
                let t = 0;
                const o = h(d, e, u + $), r = [];
                p.forEach((e, n) => {
                    -1 !== e && (e && r.push(e), n < o && t++);
                }), l = -1, c(r);
                const i = r.length, f = i / 2 | 0, g = i % 2 == 0 ? (r[f - 1] + r[f]) / 2 : r[f], m = s;
                $ += ((s = g) - m) * n(o - t, 0), a = !1;
            }
            return $;
        },
        $getTotalSize: () => d(e),
        $getLength: () => e,
        $setLength: (t, n) => {
            const r = t - e;
            return l = n ? -1 : o(t - 1, l), e = t, r > 0 ? (m($, r), m(p, r, n), s * r) : ($.splice(r), 
            (n ? p.splice(0, -r) : p.splice(r)).reduce((e, t) => e - (-1 === t ? s : t), 0));
        },
        $isEstimating: () => a,
        $snapshot: () => [ p.slice(), s ]
    };
}, exports.createMasonryLayout = (e, t, r = 0, s, l) => {
    let i = n(t, 1), a = l && l[1] || s || 40, u = -1, f = s ? void 0 : /* @__PURE__ */ new Set, p = !s;
    const $ = l && l[0], g = $ ? m($.slice(0, o(e, $.length)), n(0, e - $.length)) : m([], e), d = [], w = [], v = [], x = e => {
        const t = g[e];
        return -1 === t ? a : t;
    }, b = t => {
        if (t = o(t, e - 1), u >= t) return;
        const s = [], l = [];
        for (let e = 0; e < i; e++) s.push(0), l.push(-1);
        for (let e = u, t = i; e >= 0 && t; e--) {
            const o = w[e];
            -1 === l[o] && (l[o] = e, s[o] = d[e] + x(e), t--);
        }
        for (;u < t; ) {
            const e = ++u;
            let t = 0, o = 1 / 0, c = 1 / 0;
            for (let e = 0; e < i; e++) {
                const n = s[e] + (l[e] >= 0 ? r : 0);
                (n < o || n === o && l[e] < c) && (t = e, o = n, c = l[e]);
            }
            d[e] = o, w[e] = t, s[t] = o + x(e), l[t] = e, v[e] = n(e ? v[e - 1] : 0, s[t]);
        }
    }, S = t => t >= e ? k() : (b(t), d[t]), y = e => (b(e), v[e]), k = () => e ? y(e - 1) : 0, _ = t => {
        if (!e) return 0;
        const o = h(y, e, t);
        return y(o) <= t ? o + 1 : o;
    };
    return {
        $getRange: (t, n) => {
            const r = h(S, e, n);
            return [ o(_(t), r), r ];
        },
        $getItemOffset: S,
        $getItemSize: x,
        $isSizeEqual: (e, t = -1) => g[e] === t,
        $resize: (t, n, s, l) => {
            let $ = _(s);
            for (;$ > 0 && !n($ - 1); ) $--;
            for (;$ < e && n($); ) $++;
            const d = S($);
            for (const [e, n] of t) g[e] = n, f && f.add(e), u = o(e - 1, u);
            let m = S($) - d;
            if (f && l) {
                const e = [];
                let t = 0;
                if (f.forEach(o => {
                    const n = g[o];
                    n > 0 && (e.push(n), t += n + r);
                }), t > l * i) {
                    c(e);
                    const t = e.length, o = t / 2 | 0, n = t % 2 == 0 ? (e[o - 1] + e[o]) / 2 : e[o], r = _(s + m), l = S(r);
                    a = n, u = -1, m += S(r) - l, f = void 0, p = !1;
                }
            }
            return m;
        },
        $getTotalSize: k,
        $getLength: () => e,
        $setLength: t => {
            const n = t - e;
            return u = o(t - 1, u), e = t, n > 0 ? m(g, n) : g.splice(n), 0;
        },
        $relayout: (e, t = 0, o) => {
            if ((e = n(e, 1)) === i && t === r) return;
            const l = _(o), c = S(l);
            return i = e, r = t, u = -1, f = s ? void 0 : /* @__PURE__ */ new Set, S(l) - c;
        },
        $isEstimating: () => p,
        $snapshot: () => [ g.slice(), a ],
        $getLanes: () => i,
        $getGap: () => r,
        $getItemLane: e => (b(e), w[e])
    };
}, exports.createVirtualStore = ({$getRange: e, $getItemOffset: t, $getItemSize: s, $isSizeEqual: l, $getTotalSize: c, $getLength: i, $setLength: a, $isEstimating: u, $resize: f}, p = 0) => {
    let $ = !!p, g = 1, m = 0, h = 0, w = 0, v = 0, x = 0, b = 0, S = 0, y = 0, k = null, _ = [ 0, $ ? n(p - 1, 0) : -1 ], I = !1, z = !1, T = !1, E = !1;
    const M = {
        $: !1,
        m: !1,
        p: 0,
        v: 150,
        L: null,
        u: null
    }, L = /* @__PURE__ */ new Set, O = () => w - h, R = () => O() + x + v, P = e => t(e) - x, A = e => {
        if (2 === y) return !0;
        if (k && 1 === y) return e < k[0];
        const t = O(), o = P(e), n = s(e);
        return 1 !== S && 0 === y ? o + n <= t : o < t && o + n < t + m;
    }, q = () => d() && (M.$ ? z : 0 !== S), C = () => M.m && T, W = () => {
        C() && (E = !0);
    }, j = e => {
        e && (q() || k && 1 === y ? (x += e, M.u && M.u("defer", {
            jump: e,
            pending: x
        })) : v += e);
    };
    return {
        $dispose: () => {
            L.clear();
        },
        $getStateVersion: () => g,
        $getRange: (t = 200) => {
            if (!I || $) return _;
            let r, s;
            if (C() && !q() && 1 !== y) {
                const l = c();
                let i = o(R(), l - m);
                u() || (i -= n(0, t)), [r, s] = _ = e(n(0, i), n(0, l));
            } else if (b) [r, s] = _; else {
                let l = n(0, R()), c = l + m;
                u() || (t = n(0, t), 1 !== S && (l -= t), 2 !== S && (c += t)), [r, s] = _ = e(n(0, l), n(0, c)), 
                k && (r = o(r, k[0]), s = n(s, k[1]));
            }
            return [ n(r, 0), o(s, i() - 1) ];
        },
        $isUnmeasuredItem: l,
        $getItemOffset: P,
        $getItemSize: s,
        $getItemsLength: i,
        $getScrollOffset: () => w,
        $getVisibleOffset: R,
        $isScrolling: () => 0 !== S,
        $getViewportSize: () => m,
        $getStartSpacerSize: () => h,
        $getTotalSize: c,
        $getPendingJump: () => x,
        $isUserScrolling: () => z,
        $isManualScrolling: () => 1 === y,
        $isShifting: () => 2 === y,
        $isFollowing: C,
        h: (e, t) => {
            T !== e && (T = e, e || (E = !1), M.u && M.u("follow", {
                on: e,
                reason: t
            }), M.L && M.L(e, t));
        },
        i: M,
        _: (e = !0) => E && e && !q() && 1 !== y ? (E = !1, v = 0, b = 0, [ 0, !1, C() ]) : (b = v, 
        v = 0, [ b, 2 === y, !1 ]),
        $subscribe: (e, t) => {
            const o = [ e, t ];
            return L.add(o), () => {
                L.delete(o);
            };
        },
        $update: (t, o) => {
            let n, s, i = 0;
            switch (t) {
              case 1:
                {
                    if (o === w && 0 === y) break;
                    const e = b;
                    b = 0;
                    const t = o - w, n = r(t);
                    e && n < r(e) + 1 || 1 === y || (S = t < 0 ? 2 : 1), $ && ($ = !1), w = o, i = 4;
                    const l = O();
                    l >= -m && l <= c() && (i += 1, s = n > m);
                    break;
                }

              case 2:
                i = 8, W(), (0 !== S || z || E) && (n = !0, i += 1), S = 0, y = 0, k = null, z = !1;
                break;

              case 10:
                y = 0, k = null, i = 1;
                break;

              case 11:
                z = !0;
                break;

              case 12:
                W(), E && (i = 1);
                break;

              case 14:
                (o !== w || b) && (i = 1, o !== w && (i += 4)), b = 0, w = o;
                break;

              case 3:
                {
                    const e = o.filter(([e, t]) => !l(e, t));
                    if (!e.length) break;
                    j(f(e, A, R(), m)), W(), i = 3, s = !0;
                    break;
                }

              case 4:
                m !== o && (m || (I = s = !0), m = o, i = 3, W(), E && (s = !0));
                break;

              case 5:
                W(), o[1] ? (j(a(o[0], !0)), y = 2, i = 1) : (a(o[0]), i = 1);
                break;

              case 6:
                h = o;
                break;

              case 13:
                {
                    const e = o - h;
                    h = o, C() ? W() : w > 0 && j(e), i = 1;
                    break;
                }

              case 7:
                y = 1;
                break;

              case 9:
                null != o && (j(o), i = 1);
                break;

              case 8:
                k = e(o, o + m), i = 1;
            }
            i && (g = 1 + (2147483647 & g), n && x && (v += x, x = 0), L.forEach(([e, t]) => {
                i & e && t(s);
            }));
        }
    };
}, exports.createWindowDriver = (e, t) => {
    let o, n, r, s, l, c = f();
    const i = /* @__PURE__ */ new WeakMap, a = T(n => {
        const r = [];
        for (const {target: e, contentRect: {width: s, height: c}} of n) if (e === o) l && l(); else if (e.offsetParent) {
            const o = i.get(e);
            null != o && r.push([ o, t ? s : c ]);
        }
        r.length && e.$update(3, r);
    });
    return {
        $observe(i) {
            const u = $(i), f = g(u), p = o = u.scrollingElement, d = t && "rtl" === getComputedStyle(p).direction, m = (e, t, o, n, r = 0) => {
                const s = n ? "offsetLeft" : "offsetTop", l = r + (d ? t.clientWidth - e[s] - e.offsetWidth : e[s]), c = e.offsetParent;
                return e !== o && c ? m(c, t, o, n, l) : l;
            }, h = s = () => m(i, p, u.body, t), w = l = () => {
                e.$update(4, p[t ? "clientWidth" : "clientHeight"]);
            };
            f.addEventListener("resize", w), a.t(p), r = () => {
                f.removeEventListener("resize", w);
            }, n = M(e, f, p, t, d, null, h), c[1](!0);
        },
        $dispose() {
            r && r(), a.l(), n && n.l(), c[1](!1), c = f();
        },
        $observeItem: (e, t) => (i.set(e, t), a.t(e), () => {
            i.delete(e), a.o(e);
        }),
        async $scroll(e, t) {
            await c[0] && n.M(e, t);
        },
        async $scrollToEnd(e) {
            await c[0] && n.T(e);
        },
        $effect() {
            n && n.k();
        },
        $getBaseOffset: () => s()
    };
}, exports.getAxisItem = (e, t) => "number" == typeof e ? t : e[t], exports.getAxisLength = w, 
exports.getScrollSize = e => n(e.$getTotalSize(), e.$getViewportSize()), exports.gridScrollBy = (e, t, o, n, r) => {
    if (null != n) {
        const o = n + t.$getScrollOffset();
        e.$scroll(!1, () => o);
    }
    if (null != r) {
        const t = r + o.$getScrollOffset();
        e.$scroll(!0, () => t);
    }
}, exports.gridScrollTo = (e, t, o) => {
    null != t && e.$scroll(!1, () => t), null != o && e.$scroll(!0, () => o);
}, exports.gridScrollToIndex = (e, o, n, r, s, l = t, {rowIndex: c, colIndex: i, rowAlign: a, colAlign: u}) => {
    null != c && O(e, o, r, l, c, a, !1), null != i && O(e, n, s, t, i, u, !0);
}, exports.gridStyleToString = e => {
    let t = "";
    for (const o in e) t += o.replace(/[A-Z]/g, e => "-" + e.toLowerCase()) + ":" + e[o] + ";";
    return t;
}, exports.isBrowser = p, exports.microtask = u, exports.scrollBy = (e, t, o) => {
    L(e, o + t.$getScrollOffset());
}, exports.scrollTo = L, exports.scrollToIndex = (e, t, o, {align: n, smooth: r, offset: s = 0} = {}) => {
    if (o = l(o, 0, t.$getItemsLength() - 1), "nearest" === n) {
        const e = t.$getItemOffset(o), r = t.$getScrollOffset();
        if (e < r) n = "start"; else {
            if (!(e + t.$getItemSize(o) > r + t.$getViewportSize())) return;
            n = "end";
        }
    }
    e.$scroll(() => s + e.$getBaseOffset() + t.$getItemOffset(o) + ("end" === n ? t.$getItemSize(o) - t.$getViewportSize() : "center" === n ? (t.$getItemSize(o) - t.$getViewportSize()) / 2 : 0), r);
}, exports.sort = c;
//# sourceMappingURL=index.cjs.map