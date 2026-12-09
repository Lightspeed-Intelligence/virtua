Object.defineProperty(exports, Symbol.toStringTag, {
    value: "Module"
});

var e, t = [], {min: o, max: n, abs: s, floor: r} = Math, l = (e, t, s) => o(s, n(t, e)), i = e => e.sort((e, t) => e - t), c = setTimeout, a = clearTimeout, u = "function" == typeof queueMicrotask ? queueMicrotask : e => {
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
}, h = (e, t, o, n = 0, s = t - 1) => {
    let i = n;
    for (;n <= s; ) {
        const t = r((n + s) / 2);
        e(t) <= o ? (i = t, n = t + 1) : s = t - 1;
    }
    return l(i, 0, t - 1);
}, v = e => "number" == typeof e ? e : e.length, w = /*#__PURE__*/ new WeakMap, x = (e, t, o) => {
    const n = [];
    for (const s of e) s >= t && s < o && n.push(s);
    return i(n);
}, b = (e, t, o) => {
    if (t >= o) return -1;
    let n = 0, s = e.length;
    for (;n < s; ) {
        const o = n + s >> 1;
        e[o] <= t ? n = o + 1 : s = o;
    }
    return n - 1;
}, S = (e, t, o, n, s) => {
    const r = t.length;
    for (;o < r && t[o] < n; o++) {
        const n = t[o];
        n > s && (e.push(n), s = n);
    }
    return o;
}, y = (e, t, o, n, s, r) => {
    const l = [];
    for (let e = 0; e < o; e++) l.push(e);
    const i = S(l, e, 0, n, o - 1);
    for (let e = n; e <= s; e++) l.push(e);
    S(l, e, i, r, s);
    for (let e = r; e < t; e++) l.push(e);
    return l;
}, k = (e, t) => o(e.rowIndex + (e.rowSpan || 1), t), z = (e, t) => o(e.colIndex + (e.colSpan || 1), t), _ = (e, t, n, s, r, l) => {
    const i = t.length, c = s.length;
    let a = "[l0]", u = 0, f = 0, p = 0;
    for (;u < l; ) {
        for (;p < c && s[p] <= u; ) p++;
        const $ = f < i ? t[f] : l;
        let g, d;
        if ($ === u) {
            g = u + 1;
            const t = n[f];
            d = null == t ? e.$getItemSize(u) + "px" : t ? r : "minmax(" + e.$getItemSize(u) + "px,auto)", 
            f++;
        } else g = o($, p < c ? s[p] : l), d = "minmax(" + (e.$getItemOffset(g - 1) + e.$getItemSize(g - 1) - e.$getItemOffset(u)) + "px,auto)";
        a += " " + d + " [l" + g + "]", u = g;
    }
    return a;
}, I = (e, t, o, n, s) => {
    const r = {
        display: "grid",
        gridTemplateRows: "subgrid",
        gridTemplateColumns: "subgrid",
        gridColumn: "1/-1",
        gridRow: "l" + e + "/l" + t
    };
    return null != o && (r.position = "sticky", r[n] = o + "px", r.zIndex = s), r;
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
}, E = [ "ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " " ], M = (e, t, o, r, l, i, f) => {
    let p, $, g, m, h = 0, v = 0, w = 0, x = -1e3, b = !1, S = !1, y = !1, k = !1, z = !1, _ = 0, I = !1, T = 0, M = 0, L = !1;
    const O = e.i;
    O.u = () => y;
    const R = o.ownerDocument, P = R && R.defaultView, A = Date.now, q = r ? "scrollLeft" : "scrollTop", C = r ? "left" : "top", W = (e, t = {}) => {
        O.p && O.p(e, t);
    }, j = e => l ? -e : e, D = () => j(o[q]), U = () => n(0, r ? o.scrollWidth - o.clientWidth : o.scrollHeight - o.clientHeight), F = () => U() - D() <= O.$ + 1, J = (e, t) => {
        o.scrollTo({
            [C]: j(e),
            behavior: t ? "smooth" : "instant"
        });
    }, V = t => {
        const o = D();
        _ = o, $ = s(o - t) < 1 ? void 0 : o, e.$update(14, o), e.$isShifting() && !L && X();
    }, B = () => {
        a(m), P && P.cancelAnimationFrame(T);
    }, G = () => {
        if (S || y && !(O.m && y && A() - v > 3e3)) return S = !1, W("scroll_end_rearm", {
            touching: y
        }), void X();
        if (y && (y = !1, W("stale_touch")), O.m && M < 2 && P && !R.hidden) return M++, 
        void (T = P.requestAnimationFrame(G));
        k = I = L = !1, g = void 0;
        const t = e.$isUserScrolling();
        e.$update(2), t && W("gesture_end"), O.h && !e.$isFollowing() && F() && e.v(!0, "end");
    }, X = (e = O.S) => {
        B(), M = 0, L = !0, m = c(G, e);
    }, Y = () => {
        e.$isUserScrolling() || W("gesture_start"), e.$update(11);
    }, H = () => {
        g = void 0, p && p(), e.$isManualScrolling() && (W("manual_cancel"), e.$update(10));
    }, Z = () => {
        h = A();
        const t = D(), o = t - _;
        _ = t;
        const n = null != $ && s(t - $) < 1;
        if ($ = void 0, n) return W("echo", {
            offset: t
        }), void (e.$isUserScrolling() && X());
        k && (z = !0);
        const r = y || k || S || b || h - w < 1e3, l = !r && h - x < 1e3, i = r || O.m && d() && !l && !e.$isManualScrolling() && U() - t > 1;
        O.m && i && Y();
        let c = !1;
        O.h && !e.$isManualScrolling() && (!y && t > U() && (I = !0), F() ? e.$isFollowing() || e.v(!0, "end") : o < 0 && e.$isFollowing() && !I && (l ? c = !0 : e.v(!1, i ? "gesture" : "native"))), 
        f && e.$update(6, f()), e.$update(1, t), c && e.$update(12), null != g && e.$isManualScrolling() && t >= g - 1 || O.m && !y && !S && e.$isUserScrolling() && (e.$isFollowing() && (I || U() - t <= 1) || t >= 0 && t < 1) ? X(0) : X();
    }, K = t => {
        if (t.ctrlKey) return;
        if (H(), w = A(), I = !1, S || !e.$isScrolling()) return;
        const o = A() - h;
        150 > o && 50 < o && (r ? t.deltaX : t.deltaY) && (S = !0);
    }, N = t => {
        v = w = A();
        const o = t ? t.touches : void 0;
        o && o.length || y && (y = !1, d() && (k = !0), O.m && (e.$isUserScrolling() ? X() : (k = !1, 
        e.$update(12))));
    }, Q = e => {
        y = !0, v = A(), k = z = I = !1, H();
        const o = e.target;
        if (o && o !== t && o.addEventListener) {
            const e = t => {
                o.removeEventListener("touchend", e), o.removeEventListener("touchcancel", e), N(t);
            };
            o.addEventListener("touchend", e, {
                passive: !0
            }), o.addEventListener("touchcancel", e, {
                passive: !0
            });
        }
    }, ee = () => {
        v = A(), O.m && Y();
    }, te = () => {
        !1 !== R.hidden && (y = S = b = !1);
    }, oe = e => {
        e.target === t && "touch" !== e.pointerType && (b = !0, H());
    }, ne = () => {
        b && (b = !1, w = A());
    }, se = e => {
        E.includes(e.key) && (w = A());
    }, re = () => {
        x = A();
    }, le = P && P.visualViewport;
    return t.addEventListener("scroll", Z), t.addEventListener("wheel", K, {
        passive: !0
    }), t.addEventListener("touchstart", Q, {
        passive: !0
    }), t.addEventListener("touchmove", ee, {
        passive: !0
    }), t.addEventListener("touchend", N, {
        passive: !0
    }), t.addEventListener("touchcancel", N, {
        passive: !0
    }), t.addEventListener("pointerdown", oe, {
        passive: !0
    }), t.addEventListener("keydown", se, {
        passive: !0
    }), P && (P.addEventListener("pagehide", te), P.addEventListener("pointerup", ne, {
        passive: !0
    }), P.addEventListener("pointercancel", ne, {
        passive: !0
    }), P.addEventListener("resize", re, {
        passive: !0
    }), R.addEventListener("visibilitychange", te)), le && le.addEventListener("resize", re, {
        passive: !0
    }), _ = D(), {
        k: Z,
        l: () => {
            O.u = void 0, t.removeEventListener("scroll", Z), t.removeEventListener("wheel", K), 
            t.removeEventListener("touchstart", Q), t.removeEventListener("touchmove", ee), 
            t.removeEventListener("touchend", N), t.removeEventListener("touchcancel", N), t.removeEventListener("pointerdown", oe), 
            t.removeEventListener("keydown", se), P && (P.removeEventListener("pagehide", te), 
            P.removeEventListener("pointerup", ne), P.removeEventListener("pointercancel", ne), 
            P.removeEventListener("resize", re), R.removeEventListener("visibilitychange", te)), 
            le && le.removeEventListener("resize", re), B();
        },
        _: () => {
            const [t, n, r] = e.I();
            if (r) {
                const e = D(), t = U();
                return s(t - e) >= 1 && (J(t), W("pin", {
                    from: e,
                    to: t
                })), void V(e);
            }
            if (!t) return;
            z && i && (W("momentum_hack", {
                jump: t
            }), i()), z = !1;
            const l = e.$getScrollOffset(), c = l + t, a = e.$getStartSpacerSize() + e.$getTotalSize() - e.$getViewportSize(), u = D();
            c <= 0 || c >= a || l >= a ? J(c) : o.scrollBy({
                [C]: j(t),
                behavior: "instant"
            }), W("flush", {
                jump: t,
                from: l,
                to: c
            }), O.m ? V(u) : _ = D(), n && (p && p(), !O.m && e.$getViewportSize() > e.$getTotalSize() && e.$update(1, D()));
        },
        T: F,
        M: t => {
            H(), e.v(!0, "api");
            const o = D(), n = U();
            t && s(n - o) >= 1 ? (e.$update(7), g = n, J(n, !0), X()) : e.$update(12);
        },
        L: (t, o) => {
            let n, s, r;
            g = void 0, p && p(), O.h && e.v(!1, "api");
            const l = p = () => {
                n = !0, a(s), r && r(), p === l && (p = void 0);
            }, i = () => {
                if (n) return;
                if (e.$getViewportSize() && (a(s), s = c(l, 150)), o) {
                    for (let [t, o] = e.$getRange(0); t <= o; t++) if (e.$isUnmeasuredItem(t)) return;
                    l();
                }
                e.$update(7);
                const r = t();
                W("manual_scroll", {
                    to: r,
                    smooth: !!o
                }), J(r, o);
            };
            o && e.$update(8, t()), (() => {
                if (n) return;
                let t;
                r = e.$subscribe(2, () => {
                    t || (t = !0, u(() => {
                        t = !1, i();
                    }));
                }), i();
            })();
        }
    };
}, L = (e, t) => {
    e.$scroll(() => t);
}, O = (e, t, s, r, i, c, a) => {
    const u = t.$getItemsLength(), f = s.$getPinnedStart(), p = s.$getTrailStart();
    i = l(i, 0, u - 1);
    const $ = x(r, f, p), g = b($, i, p), d = g < 0 ? -1 : $[g], m = () => s.$getItemOffset(f) + (d < 0 || d === i ? 0 : s.$getItemOffset(d + 1) - s.$getItemOffset(d)), h = () => s.$getItemOffset(u) - s.$getItemOffset(p);
    if ("nearest" === c) {
        if (i < f || i >= p) return;
        const e = m(), s = t.$getScrollOffset() + e, r = t.$getViewportSize() - e - h(), l = t.$getItemSize(i);
        let a = t.$getItemOffset(i);
        if (d === i) {
            const e = (g + 1 < $.length ? $[g + 1] : p) - 1;
            a = n(a, o(s, t.$getItemOffset(e) + t.$getItemSize(e) - l));
        }
        if (a < s) c = "start"; else {
            if (!(a + l > s + r)) return;
            c = "end";
        }
    }
    e.$scroll(a, () => {
        const e = m(), o = t.$getItemSize(i) - (t.$getViewportSize() - e - h());
        return t.$getItemOffset(i) - e + ("end" === c ? o : "center" === c ? o / 2 : 0);
    });
};

exports.ACTION_ITEMS_LENGTH_CHANGE = 5, exports.ACTION_RELAYOUT = 9, exports.ACTION_START_MARGIN_CHANGE = 13, 
exports.ACTION_START_OFFSET_CHANGE = 6, exports.UPDATE_SCROLL_END_EVENT = 8, exports.UPDATE_SCROLL_EVENT = 4, 
exports.UPDATE_SIZE_EVENT = 2, exports.UPDATE_VIRTUAL_STATE = 1, exports.createContainerDriver = (e, t) => {
    let o, n, s = f(), r = !0;
    const l = /* @__PURE__ */ new WeakMap, i = T(s => {
        const i = [];
        for (const {target: c, contentRect: {width: a, height: u}} of s) if (c === o) a || u ? (r || n.k(), 
        r = !0, e.$update(4, t ? a : u)) : r = !1; else if (c.offsetParent) {
            const e = l.get(c);
            null != e && i.push([ e, t ? a : u ]);
        }
        i.length && e.$update(3, i);
    });
    return {
        $observe(r, l = r.parentElement) {
            i.t(o = l), n = M(e, l, l, t, t && "rtl" === getComputedStyle(l).direction, () => {
                const e = t ? "overflowX" : "overflowY", o = l.style, n = o[e];
                o[e] = "hidden", c(() => {
                    o[e] = n;
                });
            }), s[1](!0);
        },
        $dispose() {
            i.l(), n && n.l(), s[1](!1), s = f();
        },
        $observeItem: (e, t) => (l.set(e, t), i.t(e), () => {
            l.delete(e), i.o(e);
        }),
        async $scroll(e, t) {
            await s[0] && n.L(e, t);
        },
        async $scrollToEnd(e) {
            await s[0] && n.M(e);
        },
        $effect() {
            n && n._();
        },
        $getBaseOffset: e.$getStartSpacerSize
    };
}, exports.createContainerGridDriver = (e, t) => {
    let o, n, s, r = f(), l = !0;
    const i = /* @__PURE__ */ new WeakMap, a = /* @__PURE__ */ new WeakMap, u = T(r => {
        const c = [], u = [];
        for (const {target: f, contentRect: {width: p, height: $}} of r) if (f === o) p || $ ? (l || (n.k(), 
        s.k()), l = !0, e.$update(4, $), t.$update(4, p)) : l = !1; else if (f.offsetParent) {
            const e = i.get(f), t = a.get(f);
            null != e && c.push([ e, $ ]), null != t && u.push([ t, p ]);
        }
        c.length && e.$update(3, c), u.length && t.$update(3, u);
    });
    return {
        async $scroll(e, t) {
            await r[0] && (e ? s : n).L(t);
        },
        $observe(l, i = l.parentElement) {
            u.t(o = i);
            const a = (e, t) => M(e, i, i, t, t && "rtl" === getComputedStyle(i).direction, () => {
                const e = t ? "overflowX" : "overflowY", o = i.style, n = o[e];
                o[e] = "hidden", c(() => {
                    o[e] = n;
                });
            });
            n = a(e, !1), s = a(t, !0), r[1](!0);
        },
        $dispose() {
            u.l(), n && n.l(), s && s.l(), r[1](!1), r = f();
        },
        $observeItem: (e, t, o) => (null != t && i.set(e, t), null != o && a.set(e, o), 
        u.t(e), () => {
            i.delete(e), a.delete(e), u.o(e);
        }),
        $effect() {
            n && n._(), s && s._();
        }
    };
}, exports.createGridLayout = (e, t, s = 0) => {
    let c = v(e);
    const a = "number" == typeof t, u = "auto" === t;
    let f = (a ? t : 40) + s, p = -1, $ = 0, g = u, d = 0, w = 0, x = null;
    const b = [], S = [], y = [], k = e => u || !!y[e], z = () => {
        b.length || m(b, c);
    }, _ = e => {
        const t = b[e];
        return -1 === t ? f : t;
    }, I = e => {
        if (!c) return 0;
        if (!b.length) return e * f;
        if (p >= e) return S[e];
        p < 0 && (S[0] = 0, p = 0);
        let t = p, o = S[t];
        for (;t < e; ) o += _(t), S[++t] = o;
        return p = e, o;
    }, T = (e, t) => {
        b[e] = t, p = o(e, p);
    }, E = e => b.length ? h(I, c, e) : f ? l(r(e / f), 0, c - 1) : 0, M = () => o(d, c), L = () => n(c - w, M()), O = e => (b.length ? _(e) : f) - s;
    return {
        $getRange: (e, t) => {
            const o = I(M()), r = I(c) - I(L()), l = e + (o ? o - s : 0);
            return [ E(l), E(n(l, t - (r ? r - s : 0))) ];
        },
        $findIndex: E,
        $getItemOffset: I,
        $getItemSize: O,
        $resize: (e, t, o, r) => {
            let l = e.reduce((e, [o, n]) => k(o) && t(o) ? e + (n - O(o)) : e, 0);
            for (const [t, o] of e) k(t) && (z(), $ += -1 === b[t] ? o : o - O(t), T(t, o + s));
            if (g && r && $ > r) {
                let e = 0;
                const t = E(o + l), s = [];
                b.forEach((o, n) => {
                    -1 !== o && (o && s.push(o), n < t && e++);
                }), p = -1, i(s);
                const r = s.length, c = r / 2 | 0, a = r % 2 == 0 ? (s[c - 1] + s[c]) / 2 : s[c], u = f;
                l += ((f = a) - u) * n(t - e, 0), g = !1;
            }
            return l;
        },
        $isSizeEqual: (e, t = -1) => {
            const o = b.length ? b[e] : -1;
            return -1 === t ? k(e) && -1 === o : o === t + s;
        },
        $getTotalSize: () => c ? I(c) - s : 0,
        $getLength: () => c,
        $setLength: e => {
            const t = e - c;
            return p = o(e - 1, p), c = e, b.length && (t > 0 ? m(b, t) : b.splice(t)), 0;
        },
        $isEstimating: () => g,
        $isMeasurable: k,
        $setPinned: (e = 0, t = 0) => {
            d = e, w = t;
        },
        $getPinnedStart: M,
        $getTrailStart: L,
        $getSizes: (e, t) => "number" == typeof t ? a ? t : null : a || u || "auto" === t ? null : e.map(e => null != e ? e[t] : null),
        $relayout: (e, t) => {
            if (null == e) return;
            if ("number" == typeof e) {
                const o = e + s;
                if (o === f) return;
                const n = E(t) * (o - f);
                return f = o, n;
            }
            if (e === x && c === y.length) return;
            x = e, y.length = c, z();
            const o = E(t), n = I(o);
            let r;
            for (let t = 0; t < c; t++) {
                const o = e[t], n = "number" != typeof o;
                if (!n || !y[t]) {
                    y[t] = n;
                    const e = n ? -1 : o + s;
                    b[t] !== e && (T(t, e), r = !0);
                }
            }
            return r ? I(o) - n : void 0;
        }
    };
}, exports.createGridPlan = (e, s, [r, c], [a, u], f, p = t, $ = t, g) => {
    const d = e.$getLength(), m = s.$getLength(), h = e.$getPinnedStart(), v = e.$getTrailStart(), S = s.$getPinnedStart(), T = s.$getTrailStart();
    r = l(r, h, v), c = o(c, v - 1), a = l(a, S, T), u = o(u, T - 1);
    const E = x(p, h, v), M = n(S - 1, 0), L = [], O = [], R = [];
    for (const e of $) e.rowIndex < d && e.colIndex < m && (R.push(e), L.push(e.rowIndex));
    const P = R.length, A = b(E, r, v), q = A < 0 ? -1 : E[A];
    q >= 0 && L.push(q);
    const C = y(i(L), d, h, r, c, v);
    for (let e = 0; e < C.length; e++) for (const s of f.get(C[e]) || t) {
        const {rowIndex: t, colIndex: l} = s, i = k(s, d), f = z(s, m);
        if ((e < 1 || C[e - 1] < t) && l < m && (i - t > 1 || f - l > 1)) {
            let e = (t < h || n(t, r) < o(i, c + 1) || v < i || q >= t && q < i) && (l < S || n(l, a) < o(f, u + 1) || T < f);
            for (let o = 0; !e && o < P; o++) {
                const n = R[o];
                e = n.rowIndex >= t && n.rowIndex < i && n.colIndex >= l && n.colIndex < f;
            }
            e && R.push(s);
        }
    }
    for (const {rowIndex: e, colIndex: t} of R) {
        const o = b(E, e, v);
        L.push(e), o >= 0 && L.push(E[o]), O.push(t);
    }
    i(L), i(O);
    const W = y(L, d, h, r, c, v), j = y(O, m, S, a, u, T), D = W.length, U = j.length, F = /* @__PURE__ */ new Map, J = [], V = [];
    for (const e of R) {
        const t = k(e, d), o = z(e, m);
        J.push(t), V.push(o);
        const n = j.indexOf(e.colIndex);
        for (let s = W.indexOf(e.rowIndex); s < D && W[s] < t; s++) {
            const t = W[s] * m;
            for (let s = n; s < U && j[s] < o; s++) F.set(t + j[s], e);
        }
    }
    const B = [];
    for (const e of j) B.push(!s.$isMeasurable(e) && null);
    const G = [], X = e.$getItemOffset(h), Y = [];
    let H = Y;
    const Z = w.get(e), K = /* @__PURE__ */ new Map;
    for (const t of W) {
        const o = t < h, l = t >= v, i = b(E, t, v), f = o ? 0 : l ? v : i < 0 ? -1 : E[i];
        if (t === f) {
            const e = o ? h : l ? d : i + 1 < E.length ? E[i + 1] : v;
            J.push(e);
            const t = [];
            Y.push({
                $key: o ? -1 : l ? -2 : -3 - f,
                $rows: t,
                $style: I(f, e, o || l ? 0 : null, l ? "bottom" : "top", 4)
            }), H = t;
        } else f < 0 && (H = Y);
        const p = i >= 0 && t === f, $ = o || l || t === q || t >= r && t <= c, w = p ? X : null, x = t * m, y = Z && Z.get(t), _ = y && y.$cells, L = [];
        let O = 0, R = !e.$isMeasurable(t) && null, P = t + 1, A = !1;
        for (let e = 0; e < U; e++) {
            const r = j[e], l = r < S, i = r >= T, c = l || i || r >= a && r <= u, f = F.get(x + r);
            if (f ? f.rowIndex === t && f.colIndex === r : $ && c) {
                const c = f ? k(f, d) : t + 1, a = f ? z(f, m) : r + 1, u = c - t, $ = a - r, h = u > 1, v = $ > 1, w = h || v;
                let x, b;
                P = n(P, c);
                const S = l ? s.$getItemOffset(r) : null, y = i ? s.$getItemOffset(m) - s.$getItemOffset(a) : null;
                !1 !== R || h || (x = t, R = !0), !1 !== B[e] || v || (b = r, B[e] = !0);
                const I = o ? "columnheader" : r === M && (l || p) ? "rowheader" : "cell", T = w ? u : void 0, E = w ? $ : void 0, q = "cell" !== I && g && g.rowIndex === t && g.colIndex === r ? g.order : void 0;
                let C;
                if (_) {
                    const e = _.length;
                    for (;O < e && _[O].$col < r; ) O++;
                    O < e && _[O].$col === r && (C = _[O]);
                }
                if (!C || C.$rowSpan !== T || C.$colSpan !== E || C.$start !== S || C.$end !== y || C.$measureRow !== x || C.$measureCol !== b || C.$role !== I || C.$sort !== q) {
                    let e = "1/l" + r;
                    w && (e += "/l" + c + "/l" + a);
                    const t = {
                        contain: "layout style",
                        display: "grid",
                        gridArea: e
                    };
                    h && (t.height = "0px", t.minHeight = "100%", t.zIndex = 1), v && (t.width = "0px", 
                    t.minWidth = "100%"), (l || i) && (t[l ? "insetInlineStart" : "insetInlineEnd"] = (l ? S : y) + "px", 
                    t.position = "sticky", t.zIndex = 2), C = {
                        $col: r,
                        $rowSpan: T,
                        $colSpan: E,
                        $measureRow: x,
                        $measureCol: b,
                        $role: I,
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
            const e = y && !A && y.$cells.length === L.length && y.$top === w ? y : {
                $row: t,
                $cells: L,
                $style: I(t, P, w, "top", 3),
                $top: w
            };
            K.set(t, e), H.push(e);
        }
    }
    return w.set(e, K), {
        $rowTemplate: _(e, W, G, i(J), "max-content", d),
        $colTemplate: _(s, j, B, i(V), "minmax(max-content,auto)", m),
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
}, exports.createListLayout = (e, t, s) => {
    let r = s && s[1] || t || 40, l = -1, c = 0, a = !t, u = 0;
    const f = s && s[0], p = f ? m(f.slice(0, o(e, f.length)), n(0, e - f.length)) : m([], e), $ = m([], e + 1), g = e => {
        const t = p[e];
        return -1 === t ? r : t;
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
            let s, r;
            return u = o(u, e - 1), d(u) <= t ? (r = h(d, e, n, u), s = h(d, e, t, u, r)) : (s = h(d, e, t, void 0, u), 
            r = h(d, e, n, s)), u = s, [ s, r ];
        },
        $findIndex: t => h(d, e, t),
        $getItemOffset: d,
        $getItemSize: g,
        $isSizeEqual: (e, t = -1) => p[e] === t,
        $resize: (t, s, u, f) => {
            let $ = t.reduce((e, [t, o]) => s(t) ? e + (o - g(t)) : e, 0);
            for (const [e, n] of t) c += -1 === p[e] ? n : n - g(e), p[e] = n, l = o(e, l);
            if (a && f && c > f) {
                let t = 0;
                const o = h(d, e, u + $), s = [];
                p.forEach((e, n) => {
                    -1 !== e && (e && s.push(e), n < o && t++);
                }), l = -1, i(s);
                const c = s.length, f = c / 2 | 0, g = c % 2 == 0 ? (s[f - 1] + s[f]) / 2 : s[f], m = r;
                $ += ((r = g) - m) * n(o - t, 0), a = !1;
            }
            return $;
        },
        $getTotalSize: () => d(e),
        $getLength: () => e,
        $setLength: (t, n) => {
            const s = t - e;
            return l = n ? -1 : o(t - 1, l), e = t, s > 0 ? (m($, s), m(p, s, n), r * s) : ($.splice(s), 
            (n ? p.splice(0, -s) : p.splice(s)).reduce((e, t) => e - (-1 === t ? r : t), 0));
        },
        $isEstimating: () => a,
        $snapshot: () => [ p.slice(), r ]
    };
}, exports.createMasonryLayout = (e, t, s = 0, r, l) => {
    let c = n(t, 1), a = l && l[1] || r || 40, u = -1, f = r ? void 0 : /* @__PURE__ */ new Set, p = !r;
    const $ = l && l[0], g = $ ? m($.slice(0, o(e, $.length)), n(0, e - $.length)) : m([], e), d = [], v = [], w = [], x = e => {
        const t = g[e];
        return -1 === t ? a : t;
    }, b = t => {
        if (t = o(t, e - 1), u >= t) return;
        const r = [], l = [];
        for (let e = 0; e < c; e++) r.push(0), l.push(-1);
        for (let e = u, t = c; e >= 0 && t; e--) {
            const o = v[e];
            -1 === l[o] && (l[o] = e, r[o] = d[e] + x(e), t--);
        }
        for (;u < t; ) {
            const e = ++u;
            let t = 0, o = 1 / 0, i = 1 / 0;
            for (let e = 0; e < c; e++) {
                const n = r[e] + (l[e] >= 0 ? s : 0);
                (n < o || n === o && l[e] < i) && (t = e, o = n, i = l[e]);
            }
            d[e] = o, v[e] = t, r[t] = o + x(e), l[t] = e, w[e] = n(e ? w[e - 1] : 0, r[t]);
        }
    }, S = t => t >= e ? k() : (b(t), d[t]), y = e => (b(e), w[e]), k = () => e ? y(e - 1) : 0, z = t => {
        if (!e) return 0;
        const o = h(y, e, t);
        return y(o) <= t ? o + 1 : o;
    };
    return {
        $getRange: (t, n) => {
            const s = h(S, e, n);
            return [ o(z(t), s), s ];
        },
        $getItemOffset: S,
        $getItemSize: x,
        $isSizeEqual: (e, t = -1) => g[e] === t,
        $resize: (t, n, r, l) => {
            let $ = z(r);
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
                    n > 0 && (e.push(n), t += n + s);
                }), t > l * c) {
                    i(e);
                    const t = e.length, o = t / 2 | 0, n = t % 2 == 0 ? (e[o - 1] + e[o]) / 2 : e[o], s = z(r + m), l = S(s);
                    a = n, u = -1, m += S(s) - l, f = void 0, p = !1;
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
            if ((e = n(e, 1)) === c && t === s) return;
            const l = z(o), i = S(l);
            return c = e, s = t, u = -1, f = r ? void 0 : /* @__PURE__ */ new Set, S(l) - i;
        },
        $isEstimating: () => p,
        $snapshot: () => [ g.slice(), a ],
        $getLanes: () => c,
        $getGap: () => s,
        $getItemLane: e => (b(e), v[e])
    };
}, exports.createVirtualStore = ({$getRange: e, $getItemOffset: t, $getItemSize: r, $isSizeEqual: l, $getTotalSize: i, $getLength: c, $setLength: a, $isEstimating: u, $resize: f}, p = 0) => {
    let $ = !!p, g = 1, m = 0, h = 0, v = 0, w = 0, x = 0, b = 0, S = 0, y = 0, k = null, z = [ 0, $ ? n(p - 1, 0) : -1 ], _ = !1, I = !1, T = !1, E = !1;
    const M = {
        m: !1,
        h: !1,
        $: 0,
        S: 150,
        O: null,
        p: null
    }, L = /* @__PURE__ */ new Set, O = () => v - h, R = () => O() + x + w, P = e => t(e) - x, A = e => {
        if (2 === y) return !0;
        if (k && 1 === y) return e < k[0];
        const t = O(), o = P(e), n = r(e);
        return 1 !== S && 0 === y ? o + n <= t : o < t && o + n < t + m;
    }, q = () => d() && (M.m ? I : 0 !== S), C = () => M.h && T, W = () => E && C() && !M.u?.() && !q() && 1 !== y, j = () => {
        C() && (E = !0);
    }, D = e => {
        e && (q() || 1 === y && (k || C()) ? (x += e, M.p && M.p("defer", {
            jump: e,
            pending: x
        })) : w += e);
    };
    return {
        $dispose: () => {
            L.clear();
        },
        $getStateVersion: () => g,
        $getRange: (t = 200) => {
            if (!_ || $) return z;
            let s, r;
            if (W()) {
                const o = i(), l = u() ? 0 : n(0, t);
                [s, r] = z = e(n(0, o - m - l), n(0, o));
            } else if (b) [s, r] = z; else {
                let l = n(0, R()), i = l + m;
                u() || (t = n(0, t), (C() || 1 !== S) && (l -= t), (C() || 2 !== S) && (i += t)), 
                [s, r] = z = e(n(0, l), n(0, i)), k && (s = o(s, k[0]), r = n(r, k[1]));
            }
            return [ n(s, 0), o(r, c() - 1) ];
        },
        $isUnmeasuredItem: l,
        $getItemOffset: P,
        $getItemSize: r,
        $getItemsLength: c,
        $getScrollOffset: () => v,
        $getVisibleOffset: R,
        $isScrolling: () => 0 !== S,
        $getViewportSize: () => m,
        $getStartSpacerSize: () => h,
        $getTotalSize: i,
        $getPendingJump: () => x,
        $isUserScrolling: () => I,
        $isManualScrolling: () => 1 === y,
        $isShifting: () => 2 === y,
        $isFollowing: C,
        v: (e, t) => {
            T !== e && (T = e, e || (E = !1), M.p && M.p("follow", {
                on: e,
                reason: t
            }), M.O && M.O(e, t));
        },
        i: M,
        I: (e = !0) => e && W() ? (E = !1, w = 0, b = 0, [ 0, !1, C() ]) : (b = w, w = 0, 
        [ b, 2 === y, !1 ]),
        $subscribe: (e, t) => {
            const o = [ e, t ];
            return L.add(o), () => {
                L.delete(o);
            };
        },
        $update: (t, o) => {
            let n, r, c = 0;
            switch (t) {
              case 1:
                {
                    if (o === v && 0 === y) break;
                    const e = b;
                    b = 0;
                    const t = o - v, n = s(t);
                    e && n < s(e) + 1 || 1 === y || (S = t < 0 ? 2 : 1), $ && ($ = !1), v = o, c = 4;
                    const l = O();
                    l >= -m && l <= i() && (c += 1, r = n > m);
                    break;
                }

              case 2:
                c = 8, j(), (0 !== S || I || E) && (n = !0, c += 1), S = 0, y = 0, k = null, I = !1;
                break;

              case 10:
                y = 0, k = null, c = 1;
                break;

              case 11:
                I = !0;
                break;

              case 12:
                j(), E && (c = 1);
                break;

              case 14:
                (o !== v || b) && (c = 1, o !== v && (c += 4)), b = 0, v = o;
                break;

              case 3:
                {
                    const e = o.filter(([e, t]) => !l(e, t));
                    if (!e.length) break;
                    D(f(e, A, R(), m)), j(), c = 3, r = !0;
                    break;
                }

              case 4:
                m !== o && (m || (_ = r = !0), m = o, c = 3, j(), E && (r = !0));
                break;

              case 5:
                j(), o[1] ? (D(a(o[0], !0)), y = 2, c = 1) : (a(o[0]), c = 1);
                break;

              case 6:
                h = o;
                break;

              case 13:
                {
                    const e = o - h;
                    h = o, C() ? j() : v > 0 && D(e), c = 1;
                    break;
                }

              case 7:
                y = 1;
                break;

              case 9:
                null != o && (D(o), c = 1);
                break;

              case 8:
                k = e(o, o + m), c = 1;
            }
            c && (g = 1 + (2147483647 & g), n && x && (w += x, x = 0), L.forEach(([e, t]) => {
                c & e && t(r);
            }));
        }
    };
}, exports.createWindowDriver = (e, t) => {
    let o, n, s, r, l, i = f();
    const c = /* @__PURE__ */ new WeakMap, a = T(n => {
        const s = [];
        for (const {target: e, contentRect: {width: r, height: i}} of n) if (e === o) l && l(); else if (e.offsetParent) {
            const o = c.get(e);
            null != o && s.push([ o, t ? r : i ]);
        }
        s.length && e.$update(3, s);
    });
    return {
        $observe(c) {
            const u = $(c), f = g(u), p = o = u.scrollingElement, d = t && "rtl" === getComputedStyle(p).direction, m = (e, t, o, n, s = 0) => {
                const r = n ? "offsetLeft" : "offsetTop", l = s + (d ? t.clientWidth - e[r] - e.offsetWidth : e[r]), i = e.offsetParent;
                return e !== o && i ? m(i, t, o, n, l) : l;
            }, h = r = () => m(c, p, u.body, t), v = l = () => {
                e.$update(4, p[t ? "clientWidth" : "clientHeight"]);
            };
            f.addEventListener("resize", v), a.t(p), s = () => {
                f.removeEventListener("resize", v);
            }, n = M(e, f, p, t, d, null, h), i[1](!0);
        },
        $dispose() {
            s && s(), a.l(), n && n.l(), i[1](!1), i = f();
        },
        $observeItem: (e, t) => (c.set(e, t), a.t(e), () => {
            c.delete(e), a.o(e);
        }),
        async $scroll(e, t) {
            await i[0] && n.L(e, t);
        },
        async $scrollToEnd(e) {
            await i[0] && n.M(e);
        },
        $effect() {
            n && n._();
        },
        $getBaseOffset: () => r()
    };
}, exports.getAxisItem = (e, t) => "number" == typeof e ? t : e[t], exports.getAxisLength = v, 
exports.getScrollSize = e => n(e.$getTotalSize(), e.$getViewportSize()), exports.gridScrollBy = (e, t, o, n, s) => {
    if (null != n) {
        const o = n + t.$getScrollOffset();
        e.$scroll(!1, () => o);
    }
    if (null != s) {
        const t = s + o.$getScrollOffset();
        e.$scroll(!0, () => t);
    }
}, exports.gridScrollTo = (e, t, o) => {
    null != t && e.$scroll(!1, () => t), null != o && e.$scroll(!0, () => o);
}, exports.gridScrollToIndex = (e, o, n, s, r, l = t, {rowIndex: i, colIndex: c, rowAlign: a, colAlign: u}) => {
    null != i && O(e, o, s, l, i, a, !1), null != c && O(e, n, r, t, c, u, !0);
}, exports.gridStyleToString = e => {
    let t = "";
    for (const o in e) t += o.replace(/[A-Z]/g, e => "-" + e.toLowerCase()) + ":" + e[o] + ";";
    return t;
}, exports.isBrowser = p, exports.microtask = u, exports.scrollBy = (e, t, o) => {
    L(e, o + t.$getScrollOffset());
}, exports.scrollTo = L, exports.scrollToIndex = (e, t, o, {align: n, smooth: s, offset: r = 0} = {}) => {
    if (o = l(o, 0, t.$getItemsLength() - 1), "nearest" === n) {
        const e = t.$getItemOffset(o), s = t.$getScrollOffset();
        if (e < s) n = "start"; else {
            if (!(e + t.$getItemSize(o) > s + t.$getViewportSize())) return;
            n = "end";
        }
    }
    e.$scroll(() => r + e.$getBaseOffset() + t.$getItemOffset(o) + ("end" === n ? t.$getItemSize(o) - t.$getViewportSize() : "center" === n ? (t.$getItemSize(o) - t.$getViewportSize()) / 2 : 0), s);
}, exports.sort = i;
//# sourceMappingURL=index.cjs.map