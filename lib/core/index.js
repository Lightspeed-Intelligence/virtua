var e, t = [], {min: n, max: o, abs: r, floor: s} = Math, l = (e, t, r) => n(r, o(t, e)), c = e => e.sort((e, t) => e - t), i = setTimeout, a = clearTimeout, u = "function" == typeof queueMicrotask ? queueMicrotask : e => {
    Promise.resolve().then(e);
}, f = () => {
    let e;
    return [ new Promise(t => {
        e = t;
    }), e ];
}, $ = "undefined" != typeof window, g = e => e.ownerDocument, d = e => e.defaultView, p = () => (null == e && (e = /iP(hone|od|ad)/.test(navigator.userAgent) || "MacIntel" === navigator.platform && navigator.maxTouchPoints > 0), 
e), m = 5, h = 6, w = 9, v = 13, b = 1, S = 2, y = 4, k = 8, _ = e => o(e.$getTotalSize(), e.$getViewportSize()), I = ({$getRange: e, $getItemOffset: t, $getItemSize: s, $isSizeEqual: l, $getTotalSize: c, $getLength: i, $setLength: a, $isEstimating: u, $resize: f}, $ = 0) => {
    let g = !!$, d = 1, m = 0, h = 0, w = 0, v = 0, b = 0, S = 0, y = 0, k = 0, _ = null, I = [ 0, g ? o($ - 1, 0) : -1 ], x = !1, z = !1, T = !1, E = !1;
    const M = {
        t: !1,
        o: !1,
        l: 0,
        i: 150,
        u: null,
        $: null
    }, L = /* @__PURE__ */ new Set, R = () => w - h, O = () => R() + b + v, P = e => t(e) - b, A = e => {
        if (2 === k) return !0;
        if (_ && 1 === k) return e < _[0];
        const t = R(), n = P(e), o = s(e);
        return 1 !== y && 0 === k ? n + o <= t : n < t && n + o < t + m;
    }, q = () => p() && (M.t ? z : 0 !== y), C = () => M.o && T, W = () => {
        C() && (E = !0);
    }, D = e => {
        e && (q() || _ && 1 === k ? (b += e, M.$ && M.$("defer", {
            jump: e,
            pending: b
        })) : v += e);
    };
    return {
        $dispose: () => {
            L.clear();
        },
        $getStateVersion: () => d,
        $getRange: (t = 200) => {
            if (!x || g) return I;
            let r, s;
            if (C() && !q() && 1 !== k) {
                const l = c();
                let i = n(O(), l - m);
                u() || (i -= o(0, t)), [r, s] = I = e(o(0, i), o(0, l));
            } else if (S) [r, s] = I; else {
                let l = o(0, O()), c = l + m;
                u() || (t = o(0, t), 1 !== y && (l -= t), 2 !== y && (c += t)), [r, s] = I = e(o(0, l), o(0, c)), 
                _ && (r = n(r, _[0]), s = o(s, _[1]));
            }
            return [ o(r, 0), n(s, i() - 1) ];
        },
        $isUnmeasuredItem: l,
        $getItemOffset: P,
        $getItemSize: s,
        $getItemsLength: i,
        $getScrollOffset: () => w,
        $getVisibleOffset: O,
        $isScrolling: () => 0 !== y,
        $getViewportSize: () => m,
        $getStartSpacerSize: () => h,
        $getTotalSize: c,
        $getPendingJump: () => b,
        $isUserScrolling: () => z,
        $isManualScrolling: () => 1 === k,
        $isShifting: () => 2 === k,
        $isFollowing: C,
        p: (e, t) => {
            T !== e && (T = e, e || (E = !1), M.$ && M.$("follow", {
                on: e,
                reason: t
            }), M.u && M.u(e, t));
        },
        m: M,
        h: (e = !0) => E && e && !q() && 1 !== k ? (E = !1, v = 0, S = 0, [ 0, !1, C() ]) : (S = v, 
        v = 0, [ S, 2 === k, !1 ]),
        $subscribe: (e, t) => {
            const n = [ e, t ];
            return L.add(n), () => {
                L.delete(n);
            };
        },
        $update: (t, n) => {
            let o, s, i = 0;
            switch (t) {
              case 1:
                {
                    if (n === w && 0 === k) break;
                    const e = S;
                    S = 0;
                    const t = n - w, o = r(t);
                    e && o < r(e) + 1 || 1 === k || (y = t < 0 ? 2 : 1), g && (g = !1), w = n, i = 4;
                    const l = R();
                    l >= -m && l <= c() && (i += 1, s = o > m);
                    break;
                }

              case 2:
                i = 8, W(), (0 !== y || z || E) && (o = !0, i += 1), y = 0, k = 0, _ = null, z = !1;
                break;

              case 10:
                k = 0, _ = null, i = 1;
                break;

              case 11:
                z = !0;
                break;

              case 12:
                W(), E && (i = 1);
                break;

              case 14:
                (n !== w || S) && (i = 1, n !== w && (i += 4)), S = 0, w = n;
                break;

              case 3:
                {
                    const e = n.filter(([e, t]) => !l(e, t));
                    if (!e.length) break;
                    D(f(e, A, O(), m)), W(), i = 3, s = !0;
                    break;
                }

              case 4:
                m !== n && (m || (x = s = !0), m = n, i = 3, W(), E && (s = !0));
                break;

              case 5:
                W(), n[1] ? (D(a(n[0], !0)), k = 2, i = 1) : (a(n[0]), i = 1);
                break;

              case 6:
                h = n;
                break;

              case 13:
                {
                    const e = n - h;
                    h = n, C() ? W() : w > 0 && D(e), i = 1;
                    break;
                }

              case 7:
                k = 1;
                break;

              case 9:
                null != n && (D(n), i = 1);
                break;

              case 8:
                _ = e(n, n + m), i = 1;
            }
            i && (d = 1 + (2147483647 & d), o && b && (v += b, b = 0), L.forEach(([e, t]) => {
                i & e && t(s);
            }));
        }
    };
}, x = (e, t, n) => {
    const o = n ? "unshift" : "push";
    for (let n = 0; n < t; n++) e[o](-1);
    return e;
}, z = (e, t, n, o = 0, r = t - 1) => {
    let c = o;
    for (;o <= r; ) {
        const t = s((o + r) / 2);
        e(t) <= n ? (c = t, o = t + 1) : r = t - 1;
    }
    return l(c, 0, t - 1);
}, T = (e, t, r) => {
    let s = r && r[1] || t || 40, l = -1, i = 0, a = !t, u = 0;
    const f = r && r[0], $ = f ? x(f.slice(0, n(e, f.length)), o(0, e - f.length)) : x([], e), g = x([], e + 1), d = e => {
        const t = $[e];
        return -1 === t ? s : t;
    }, p = t => {
        if (!e) return 0;
        if (l >= t) return g[t];
        l < 0 && (g[0] = 0, l = 0);
        let n = l, o = g[n];
        for (;n < t; ) o += d(n), g[++n] = o;
        return l = t, o;
    };
    return {
        $getRange: (t, o) => {
            let r, s;
            return u = n(u, e - 1), p(u) <= t ? (s = z(p, e, o, u), r = z(p, e, t, u, s)) : (r = z(p, e, t, void 0, u), 
            s = z(p, e, o, r)), u = r, [ r, s ];
        },
        $findIndex: t => z(p, e, t),
        $getItemOffset: p,
        $getItemSize: d,
        $isSizeEqual: (e, t = -1) => $[e] === t,
        $resize: (t, r, u, f) => {
            let g = t.reduce((e, [t, n]) => r(t) ? e + (n - d(t)) : e, 0);
            for (const [e, o] of t) i += -1 === $[e] ? o : o - d(e), $[e] = o, l = n(e, l);
            if (a && f && i > f) {
                let t = 0;
                const n = z(p, e, u + g), r = [];
                $.forEach((e, o) => {
                    -1 !== e && (e && r.push(e), o < n && t++);
                }), l = -1, c(r);
                const i = r.length, f = i / 2 | 0, d = i % 2 == 0 ? (r[f - 1] + r[f]) / 2 : r[f], m = s;
                g += ((s = d) - m) * o(n - t, 0), a = !1;
            }
            return g;
        },
        $getTotalSize: () => p(e),
        $getLength: () => e,
        $setLength: (t, o) => {
            const r = t - e;
            return l = o ? -1 : n(t - 1, l), e = t, r > 0 ? (x(g, r), x($, r, o), s * r) : (g.splice(r), 
            (o ? $.splice(0, -r) : $.splice(r)).reduce((e, t) => e - (-1 === t ? s : t), 0));
        },
        $isEstimating: () => a,
        $snapshot: () => [ $.slice(), s ]
    };
}, E = e => "number" == typeof e ? e : e.length, M = (e, t) => "number" == typeof e ? t : e[t], L = (e, t, r = 0) => {
    let i = E(e);
    const a = "number" == typeof t, u = "auto" === t;
    let f = (a ? t : 40) + r, $ = -1, g = 0, d = u, p = 0, m = 0, h = null;
    const w = [], v = [], b = [], S = e => u || !!b[e], y = () => {
        w.length || x(w, i);
    }, k = e => {
        const t = w[e];
        return -1 === t ? f : t;
    }, _ = e => {
        if (!i) return 0;
        if (!w.length) return e * f;
        if ($ >= e) return v[e];
        $ < 0 && (v[0] = 0, $ = 0);
        let t = $, n = v[t];
        for (;t < e; ) n += k(t), v[++t] = n;
        return $ = e, n;
    }, I = (e, t) => {
        w[e] = t, $ = n(e, $);
    }, T = e => w.length ? z(_, i, e) : f ? l(s(e / f), 0, i - 1) : 0, M = () => n(p, i), L = () => o(i - m, M()), R = e => (w.length ? k(e) : f) - r;
    return {
        $getRange: (e, t) => {
            const n = _(M()), s = _(i) - _(L()), l = e + (n ? n - r : 0);
            return [ T(l), T(o(l, t - (s ? s - r : 0))) ];
        },
        $findIndex: T,
        $getItemOffset: _,
        $getItemSize: R,
        $resize: (e, t, n, s) => {
            let l = e.reduce((e, [n, o]) => S(n) && t(n) ? e + (o - R(n)) : e, 0);
            for (const [t, n] of e) S(t) && (y(), g += -1 === w[t] ? n : n - R(t), I(t, n + r));
            if (d && s && g > s) {
                let e = 0;
                const t = T(n + l), r = [];
                w.forEach((n, o) => {
                    -1 !== n && (n && r.push(n), o < t && e++);
                }), $ = -1, c(r);
                const s = r.length, i = s / 2 | 0, a = s % 2 == 0 ? (r[i - 1] + r[i]) / 2 : r[i], u = f;
                l += ((f = a) - u) * o(t - e, 0), d = !1;
            }
            return l;
        },
        $isSizeEqual: (e, t = -1) => {
            const n = w.length ? w[e] : -1;
            return -1 === t ? S(e) && -1 === n : n === t + r;
        },
        $getTotalSize: () => i ? _(i) - r : 0,
        $getLength: () => i,
        $setLength: e => {
            const t = e - i;
            return $ = n(e - 1, $), i = e, w.length && (t > 0 ? x(w, t) : w.splice(t)), 0;
        },
        $isEstimating: () => d,
        $isMeasurable: S,
        $setPinned: (e = 0, t = 0) => {
            p = e, m = t;
        },
        $getPinnedStart: M,
        $getTrailStart: L,
        $getSizes: (e, t) => "number" == typeof t ? a ? t : null : a || u || "auto" === t ? null : e.map(e => null != e ? e[t] : null),
        $relayout: (e, t) => {
            if (null == e) return;
            if ("number" == typeof e) {
                const n = e + r;
                if (n === f) return;
                const o = T(t) * (n - f);
                return f = n, o;
            }
            if (e === h && i === b.length) return;
            h = e, b.length = i, y();
            const n = T(t), o = _(n);
            let s;
            for (let t = 0; t < i; t++) {
                const n = e[t], o = "number" != typeof n;
                if (!o || !b[t]) {
                    b[t] = o;
                    const e = o ? -1 : n + r;
                    w[t] !== e && (I(t, e), s = !0);
                }
            }
            return s ? _(n) - o : void 0;
        }
    };
}, R = /*#__PURE__*/ new WeakMap, O = (e = t) => {
    const n = /* @__PURE__ */ new Map;
    for (const t of e) {
        const e = t.rowIndex + (t.rowSpan || 1);
        for (let o = t.rowIndex; o < e; o++) {
            const e = n.get(o);
            e ? e.push(t) : n.set(o, [ t ]);
        }
    }
    return n;
}, P = (e, t, n) => {
    const o = [];
    for (const r of e) r >= t && r < n && o.push(r);
    return c(o);
}, A = (e, t, n) => {
    if (t >= n) return -1;
    let o = 0, r = e.length;
    for (;o < r; ) {
        const n = o + r >> 1;
        e[n] <= t ? o = n + 1 : r = n;
    }
    return o - 1;
}, q = (e, t, n, o, r) => {
    const s = t.length;
    for (;n < s && t[n] < o; n++) {
        const o = t[n];
        o > r && (e.push(o), r = o);
    }
    return n;
}, C = (e, t, n, o, r, s) => {
    const l = [];
    for (let e = 0; e < n; e++) l.push(e);
    const c = q(l, e, 0, o, n - 1);
    for (let e = o; e <= r; e++) l.push(e);
    q(l, e, c, s, r);
    for (let e = s; e < t; e++) l.push(e);
    return l;
}, W = (e, t) => n(e.rowIndex + (e.rowSpan || 1), t), D = (e, t) => n(e.colIndex + (e.colSpan || 1), t), U = (e, t, o, r, s, l) => {
    const c = t.length, i = r.length;
    let a = "[l0]", u = 0, f = 0, $ = 0;
    for (;u < l; ) {
        for (;$ < i && r[$] <= u; ) $++;
        const g = f < c ? t[f] : l;
        let d, p;
        if (g === u) {
            d = u + 1;
            const t = o[f];
            p = null == t ? e.$getItemSize(u) + "px" : t ? s : "minmax(" + e.$getItemSize(u) + "px,auto)", 
            f++;
        } else d = n(g, $ < i ? r[$] : l), p = "minmax(" + (e.$getItemOffset(d - 1) + e.$getItemSize(d - 1) - e.$getItemOffset(u)) + "px,auto)";
        a += " " + p + " [l" + d + "]", u = d;
    }
    return a;
}, j = e => {
    let t = "";
    for (const n in e) t += n.replace(/[A-Z]/g, e => "-" + e.toLowerCase()) + ":" + e[n] + ";";
    return t;
}, F = (e, r, [s, i], [a, u], f, $ = t, g = t, d) => {
    const p = e.$getLength(), m = r.$getLength(), h = e.$getPinnedStart(), w = e.$getTrailStart(), v = r.$getPinnedStart(), b = r.$getTrailStart();
    s = l(s, h, w), i = n(i, w - 1), a = l(a, v, b), u = n(u, b - 1);
    const S = P($, h, w), y = o(v - 1, 0), k = [], _ = [], I = [];
    for (const e of g) e.rowIndex < p && e.colIndex < m && (I.push(e), k.push(e.rowIndex));
    const x = I.length, z = A(S, s, w), T = z < 0 ? -1 : S[z];
    T >= 0 && k.push(T);
    const E = C(c(k), p, h, s, i, w);
    for (let e = 0; e < E.length; e++) for (const r of f.get(E[e]) || t) {
        const {rowIndex: t, colIndex: l} = r, c = W(r, p), f = D(r, m);
        if ((e < 1 || E[e - 1] < t) && l < m && (c - t > 1 || f - l > 1)) {
            let e = (t < h || o(t, s) < n(c, i + 1) || w < c || T >= t && T < c) && (l < v || o(l, a) < n(f, u + 1) || b < f);
            for (let n = 0; !e && n < x; n++) {
                const o = I[n];
                e = o.rowIndex >= t && o.rowIndex < c && o.colIndex >= l && o.colIndex < f;
            }
            e && I.push(r);
        }
    }
    for (const {rowIndex: e, colIndex: t} of I) {
        const n = A(S, e, w);
        k.push(e), n >= 0 && k.push(S[n]), _.push(t);
    }
    c(k), c(_);
    const M = C(k, p, h, s, i, w), L = C(_, m, v, a, u, b), O = M.length, q = L.length, j = /* @__PURE__ */ new Map, F = [], V = [];
    for (const e of I) {
        const t = W(e, p), n = D(e, m);
        F.push(t), V.push(n);
        const o = L.indexOf(e.colIndex);
        for (let r = M.indexOf(e.rowIndex); r < O && M[r] < t; r++) {
            const t = M[r] * m;
            for (let r = o; r < q && L[r] < n; r++) j.set(t + L[r], e);
        }
    }
    const B = [];
    for (const e of L) B.push(!r.$isMeasurable(e) && null);
    const G = [], X = e.$getItemOffset(h), Y = [];
    let H = Y;
    const Z = R.get(e), K = /* @__PURE__ */ new Map;
    for (const t of M) {
        const n = t < h, l = t >= w, c = A(S, t, w), f = n ? 0 : l ? w : c < 0 ? -1 : S[c];
        if (t === f) {
            const e = n ? h : l ? p : c + 1 < S.length ? S[c + 1] : w;
            F.push(e);
            const t = [];
            Y.push({
                $key: n ? -1 : l ? -2 : -3 - f,
                $rows: t,
                $style: J(f, e, n || l ? 0 : null, l ? "bottom" : "top", 4)
            }), H = t;
        } else f < 0 && (H = Y);
        const $ = c >= 0 && t === f, g = n || l || t === T || t >= s && t <= i, k = $ ? X : null, _ = t * m, I = Z && Z.get(t), x = I && I.$cells, z = [];
        let E = 0, M = !e.$isMeasurable(t) && null, R = t + 1, O = !1;
        for (let e = 0; e < q; e++) {
            const s = L[e], l = s < v, c = s >= b, i = l || c || s >= a && s <= u, f = j.get(_ + s);
            if (f ? f.rowIndex === t && f.colIndex === s : g && i) {
                const i = f ? W(f, p) : t + 1, a = f ? D(f, m) : s + 1, u = i - t, g = a - s, h = u > 1, w = g > 1, v = h || w;
                let b, S;
                R = o(R, i);
                const k = l ? r.$getItemOffset(s) : null, _ = c ? r.$getItemOffset(m) - r.$getItemOffset(a) : null;
                !1 !== M || h || (b = t, M = !0), !1 !== B[e] || w || (S = s, B[e] = !0);
                const I = n ? "columnheader" : s === y && (l || $) ? "rowheader" : "cell", T = v ? u : void 0, L = v ? g : void 0, P = "cell" !== I && d && d.rowIndex === t && d.colIndex === s ? d.order : void 0;
                let A;
                if (x) {
                    const e = x.length;
                    for (;E < e && x[E].$col < s; ) E++;
                    E < e && x[E].$col === s && (A = x[E]);
                }
                if (!A || A.$rowSpan !== T || A.$colSpan !== L || A.$start !== k || A.$end !== _ || A.$measureRow !== b || A.$measureCol !== S || A.$role !== I || A.$sort !== P) {
                    let e = "1/l" + s;
                    v && (e += "/l" + i + "/l" + a);
                    const t = {
                        contain: "layout style",
                        display: "grid",
                        gridArea: e
                    };
                    h && (t.height = "0px", t.minHeight = "100%", t.zIndex = 1), w && (t.width = "0px", 
                    t.minWidth = "100%"), (l || c) && (t[l ? "insetInlineStart" : "insetInlineEnd"] = (l ? k : _) + "px", 
                    t.position = "sticky", t.zIndex = 2), A = {
                        $col: s,
                        $rowSpan: T,
                        $colSpan: L,
                        $measureRow: b,
                        $measureCol: S,
                        $role: I,
                        $sort: P,
                        $style: t,
                        $start: k,
                        $end: _
                    }, O = !0;
                }
                z.push(A);
            }
        }
        if (G.push(M), z.length) {
            const e = I && !O && I.$cells.length === z.length && I.$top === k ? I : {
                $row: t,
                $cells: z,
                $style: J(t, R, k, "top", 3),
                $top: k
            };
            K.set(t, e), H.push(e);
        }
    }
    return R.set(e, K), {
        $rowTemplate: U(e, M, G, c(F), "max-content", p),
        $colTemplate: U(r, L, B, c(V), "minmax(max-content,auto)", m),
        $groups: Y
    };
}, J = (e, t, n, o, r) => {
    const s = {
        display: "grid",
        gridTemplateRows: "subgrid",
        gridTemplateColumns: "subgrid",
        gridColumn: "1/-1",
        gridRow: "l" + e + "/l" + t
    };
    return null != n && (s.position = "sticky", s[o] = n + "px", s.zIndex = r), s;
}, V = (e, t, r = 0, s, l) => {
    let i = o(t, 1), a = l && l[1] || s || 40, u = -1, f = s ? void 0 : /* @__PURE__ */ new Set, $ = !s;
    const g = l && l[0], d = g ? x(g.slice(0, n(e, g.length)), o(0, e - g.length)) : x([], e), p = [], m = [], h = [], w = e => {
        const t = d[e];
        return -1 === t ? a : t;
    }, v = t => {
        if (t = n(t, e - 1), u >= t) return;
        const s = [], l = [];
        for (let e = 0; e < i; e++) s.push(0), l.push(-1);
        for (let e = u, t = i; e >= 0 && t; e--) {
            const n = m[e];
            -1 === l[n] && (l[n] = e, s[n] = p[e] + w(e), t--);
        }
        for (;u < t; ) {
            const e = ++u;
            let t = 0, n = 1 / 0, c = 1 / 0;
            for (let e = 0; e < i; e++) {
                const o = s[e] + (l[e] >= 0 ? r : 0);
                (o < n || o === n && l[e] < c) && (t = e, n = o, c = l[e]);
            }
            p[e] = n, m[e] = t, s[t] = n + w(e), l[t] = e, h[e] = o(e ? h[e - 1] : 0, s[t]);
        }
    }, b = t => t >= e ? y() : (v(t), p[t]), S = e => (v(e), h[e]), y = () => e ? S(e - 1) : 0, k = t => {
        if (!e) return 0;
        const n = z(S, e, t);
        return S(n) <= t ? n + 1 : n;
    };
    return {
        $getRange: (t, o) => {
            const r = z(b, e, o);
            return [ n(k(t), r), r ];
        },
        $getItemOffset: b,
        $getItemSize: w,
        $isSizeEqual: (e, t = -1) => d[e] === t,
        $resize: (t, o, s, l) => {
            let g = k(s);
            for (;g > 0 && !o(g - 1); ) g--;
            for (;g < e && o(g); ) g++;
            const p = b(g);
            for (const [e, o] of t) d[e] = o, f && f.add(e), u = n(e - 1, u);
            let m = b(g) - p;
            if (f && l) {
                const e = [];
                let t = 0;
                if (f.forEach(n => {
                    const o = d[n];
                    o > 0 && (e.push(o), t += o + r);
                }), t > l * i) {
                    c(e);
                    const t = e.length, n = t / 2 | 0, o = t % 2 == 0 ? (e[n - 1] + e[n]) / 2 : e[n], r = k(s + m), l = b(r);
                    a = o, u = -1, m += b(r) - l, f = void 0, $ = !1;
                }
            }
            return m;
        },
        $getTotalSize: y,
        $getLength: () => e,
        $setLength: t => {
            const o = t - e;
            return u = n(t - 1, u), e = t, o > 0 ? x(d, o) : d.splice(o), 0;
        },
        $relayout: (e, t = 0, n) => {
            if ((e = o(e, 1)) === i && t === r) return;
            const l = k(n), c = b(l);
            return i = e, r = t, u = -1, f = s ? void 0 : /* @__PURE__ */ new Set, b(l) - c;
        },
        $isEstimating: () => $,
        $snapshot: () => [ d.slice(), a ],
        $getLanes: () => i,
        $getGap: () => r,
        $getItemLane: e => (v(e), m[e])
    };
}, B = e => {
    let t;
    return {
        v(n) {
            (t || (t = new (d(g(n)).ResizeObserver)(e))).observe(n);
        },
        S(e) {
            t.unobserve(e);
        },
        k() {
            t && t.disconnect();
        }
    };
}, G = [ "ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " " ], X = (e, t, n, s, l, c, f) => {
    let $, g, d, m, h = 0, w = 0, v = 0, b = !1, S = !1, y = !1, k = !1, _ = !1, I = 0, x = !1, z = 0, T = 0, E = !1;
    const M = e.m, L = n.ownerDocument, R = L && L.defaultView, O = Date.now, P = s ? "scrollLeft" : "scrollTop", A = s ? "left" : "top", q = (e, t = {}) => {
        M.$ && M.$(e, t);
    }, C = e => l ? -e : e, W = () => C(n[P]), D = () => o(0, s ? n.scrollWidth - n.clientWidth : n.scrollHeight - n.clientHeight), U = () => D() - W() <= M.l + 1, j = (e, t) => {
        n.scrollTo({
            [A]: C(e),
            behavior: t ? "smooth" : "instant"
        });
    }, F = t => {
        const n = W();
        I = n, g = r(n - t) < 1 ? void 0 : n, e.$update(14, n), e.$isShifting() && !E && B();
    }, J = () => {
        a(m), R && R.cancelAnimationFrame(z);
    }, V = () => {
        if (S || y && !(M.t && y && O() - w > 3e3)) return S = !1, q("scroll_end_rearm", {
            touching: y
        }), void B();
        if (y && (y = !1, q("stale_touch")), M.t && T < 2 && R && !L.hidden) return T++, 
        void (z = R.requestAnimationFrame(V));
        k = x = E = !1, d = void 0;
        const t = e.$isUserScrolling();
        e.$update(2), t && q("gesture_end"), M.o && !e.$isFollowing() && U() && e.p(!0, "end");
    }, B = (e = M.i) => {
        J(), T = 0, E = !0, m = i(V, e);
    }, X = () => {
        e.$isUserScrolling() || q("gesture_start"), e.$update(11);
    }, Y = () => {
        d = void 0, $ && $(), e.$isManualScrolling() && (q("manual_cancel"), e.$update(10));
    }, H = () => {
        h = O();
        const t = W(), n = t - I;
        I = t;
        const o = null != g && r(t - g) < 1;
        if (g = void 0, o) return q("echo", {
            offset: t
        }), void (e.$isUserScrolling() && B());
        k && (_ = !0);
        const s = y || k || S || b || h - v < 1e3 || M.t && p() && !e.$isManualScrolling() && D() - t > 1;
        M.t && s && X(), M.o && !e.$isManualScrolling() && (!y && t > D() && (x = !0), U() ? e.$isFollowing() || e.p(!0, "end") : n < 0 && e.$isFollowing() && !x && e.p(!1, s ? "gesture" : "native")), 
        f && e.$update(6, f()), e.$update(1, t), null != d && e.$isManualScrolling() && t >= d - 1 || M.t && !y && !S && e.$isUserScrolling() && (e.$isFollowing() && (x || D() - t <= 1) || t >= 0 && t < 1) ? B(0) : B();
    }, Z = t => {
        if (t.ctrlKey) return;
        if (Y(), v = O(), x = !1, S || !e.$isScrolling()) return;
        const n = O() - h;
        150 > n && 50 < n && (s ? t.deltaX : t.deltaY) && (S = !0);
    }, K = t => {
        w = v = O();
        const n = t ? t.touches : void 0;
        n && n.length || y && (y = !1, p() && (k = !0), M.t && (e.$isUserScrolling() ? B() : (k = !1, 
        e.$update(12))));
    }, N = e => {
        y = !0, w = O(), k = _ = x = !1, Y();
        const n = e.target;
        if (n && n !== t && n.addEventListener) {
            const e = t => {
                n.removeEventListener("touchend", e), n.removeEventListener("touchcancel", e), K(t);
            };
            n.addEventListener("touchend", e, {
                passive: !0
            }), n.addEventListener("touchcancel", e, {
                passive: !0
            });
        }
    }, Q = () => {
        w = O(), M.t && X();
    }, ee = () => {
        !1 !== L.hidden && (y = S = b = !1);
    }, te = e => {
        e.target === t && "touch" !== e.pointerType && (b = !0, Y());
    }, ne = () => {
        b && (b = !1, v = O());
    }, oe = e => {
        G.includes(e.key) && (v = O());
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
    }), t.addEventListener("keydown", oe, {
        passive: !0
    }), R && (R.addEventListener("pagehide", ee), R.addEventListener("pointerup", ne, {
        passive: !0
    }), R.addEventListener("pointercancel", ne, {
        passive: !0
    }), L.addEventListener("visibilitychange", ee)), I = W(), {
        _: H,
        k: () => {
            t.removeEventListener("scroll", H), t.removeEventListener("wheel", Z), t.removeEventListener("touchstart", N), 
            t.removeEventListener("touchmove", Q), t.removeEventListener("touchend", K), t.removeEventListener("touchcancel", K), 
            t.removeEventListener("pointerdown", te), t.removeEventListener("keydown", oe), 
            R && (R.removeEventListener("pagehide", ee), R.removeEventListener("pointerup", ne), 
            R.removeEventListener("pointercancel", ne), L.removeEventListener("visibilitychange", ee)), 
            J();
        },
        I: () => {
            const t = !y, [o, s, l] = e.h(t);
            if (l) {
                const e = W(), t = D();
                return r(t - e) >= 1 && (j(t), q("pin", {
                    from: e,
                    to: t
                })), void F(e);
            }
            if (!o) return;
            _ && c && (q("momentum_hack", {
                jump: o
            }), c()), _ = !1;
            const i = e.$getScrollOffset(), a = i + o, u = e.$getStartSpacerSize() + e.$getTotalSize() - e.$getViewportSize(), f = W();
            a <= 0 || a >= u || i >= u ? j(a) : n.scrollBy({
                [A]: C(o),
                behavior: "instant"
            }), q("flush", {
                jump: o,
                from: i,
                to: a
            }), M.t ? F(f) : I = W(), s && ($ && $(), !M.t && e.$getViewportSize() > e.$getTotalSize() && e.$update(1, W()));
        },
        T: U,
        M: t => {
            Y(), e.p(!0, "api");
            const n = W(), o = D();
            t && r(o - n) >= 1 ? (e.$update(8, o - e.$getStartSpacerSize()), e.$update(7), d = o, 
            j(o, !0), B()) : e.$update(12);
        },
        L: (t, n) => {
            let o, r, s;
            d = void 0, $ && $(), M.o && e.p(!1, "api");
            const l = $ = () => {
                o = !0, a(r), s && s(), $ === l && ($ = void 0);
            }, c = () => {
                if (o) return;
                if (e.$getViewportSize() && (a(r), r = i(l, 150)), n) {
                    for (let [t, n] = e.$getRange(0); t <= n; t++) if (e.$isUnmeasuredItem(t)) return;
                    l();
                }
                e.$update(7);
                const s = t();
                q("manual_scroll", {
                    to: s,
                    smooth: !!n
                }), j(s, n);
            };
            n && e.$update(8, t()), (() => {
                if (o) return;
                let t;
                s = e.$subscribe(2, () => {
                    t || (t = !0, u(() => {
                        t = !1, c();
                    }));
                }), c();
            })();
        }
    };
}, Y = (e, t) => {
    let n, o, r = f(), s = !0;
    const l = /* @__PURE__ */ new WeakMap, c = B(r => {
        const c = [];
        for (const {target: i, contentRect: {width: a, height: u}} of r) if (i === n) a || u ? (s || o._(), 
        s = !0, e.$update(4, t ? a : u)) : s = !1; else if (i.offsetParent) {
            const e = l.get(i);
            null != e && c.push([ e, t ? a : u ]);
        }
        c.length && e.$update(3, c);
    });
    return {
        $observe(s, l = s.parentElement) {
            c.v(n = l), o = X(e, l, l, t, t && "rtl" === getComputedStyle(l).direction, () => {
                const e = t ? "overflowX" : "overflowY", n = l.style, o = n[e];
                n[e] = "hidden", i(() => {
                    n[e] = o;
                });
            }), r[1](!0);
        },
        $dispose() {
            c.k(), o && o.k(), r[1](!1), r = f();
        },
        $observeItem: (e, t) => (l.set(e, t), c.v(e), () => {
            l.delete(e), c.S(e);
        }),
        async $scroll(e, t) {
            await r[0] && o.L(e, t);
        },
        async $scrollToEnd(e) {
            await r[0] && o.M(e);
        },
        $effect() {
            o && o.I();
        },
        $getBaseOffset: e.$getStartSpacerSize
    };
}, H = (e, t) => {
    let n, o, r, s, l, c = f();
    const i = /* @__PURE__ */ new WeakMap, a = B(o => {
        const r = [];
        for (const {target: e, contentRect: {width: s, height: c}} of o) if (e === n) l && l(); else if (e.offsetParent) {
            const n = i.get(e);
            null != n && r.push([ n, t ? s : c ]);
        }
        r.length && e.$update(3, r);
    });
    return {
        $observe(i) {
            const u = g(i), f = d(u), $ = n = u.scrollingElement, p = t && "rtl" === getComputedStyle($).direction, m = (e, t, n, o, r = 0) => {
                const s = o ? "offsetLeft" : "offsetTop", l = r + (p ? t.clientWidth - e[s] - e.offsetWidth : e[s]), c = e.offsetParent;
                return e !== n && c ? m(c, t, n, o, l) : l;
            }, h = s = () => m(i, $, u.body, t), w = l = () => {
                e.$update(4, $[t ? "clientWidth" : "clientHeight"]);
            };
            f.addEventListener("resize", w), a.v($), r = () => {
                f.removeEventListener("resize", w);
            }, o = X(e, f, $, t, p, null, h), c[1](!0);
        },
        $dispose() {
            r && r(), a.k(), o && o.k(), c[1](!1), c = f();
        },
        $observeItem: (e, t) => (i.set(e, t), a.v(e), () => {
            i.delete(e), a.S(e);
        }),
        async $scroll(e, t) {
            await c[0] && o.L(e, t);
        },
        async $scrollToEnd(e) {
            await c[0] && o.M(e);
        },
        $effect() {
            o && o.I();
        },
        $getBaseOffset: () => s()
    };
}, Z = (e, t) => {
    let n, o, r, s = f(), l = !0;
    const c = /* @__PURE__ */ new WeakMap, a = /* @__PURE__ */ new WeakMap, u = B(s => {
        const i = [], u = [];
        for (const {target: f, contentRect: {width: $, height: g}} of s) if (f === n) $ || g ? (l || (o._(), 
        r._()), l = !0, e.$update(4, g), t.$update(4, $)) : l = !1; else if (f.offsetParent) {
            const e = c.get(f), t = a.get(f);
            null != e && i.push([ e, g ]), null != t && u.push([ t, $ ]);
        }
        i.length && e.$update(3, i), u.length && t.$update(3, u);
    });
    return {
        async $scroll(e, t) {
            await s[0] && (e ? r : o).L(t);
        },
        $observe(l, c = l.parentElement) {
            u.v(n = c);
            const a = (e, t) => X(e, c, c, t, t && "rtl" === getComputedStyle(c).direction, () => {
                const e = t ? "overflowX" : "overflowY", n = c.style, o = n[e];
                n[e] = "hidden", i(() => {
                    n[e] = o;
                });
            });
            o = a(e, !1), r = a(t, !0), s[1](!0);
        },
        $dispose() {
            u.k(), o && o.k(), r && r.k(), s[1](!1), s = f();
        },
        $observeItem: (e, t, n) => (null != t && c.set(e, t), null != n && a.set(e, n), 
        u.v(e), () => {
            c.delete(e), a.delete(e), u.S(e);
        }),
        $effect() {
            o && o.I(), r && r.I();
        }
    };
}, K = (e, t) => {
    e.$scroll(() => t);
}, N = (e, t, n) => {
    K(e, n + t.$getScrollOffset());
}, Q = (e, t, n, {align: o, smooth: r, offset: s = 0} = {}) => {
    if (n = l(n, 0, t.$getItemsLength() - 1), "nearest" === o) {
        const e = t.$getItemOffset(n), r = t.$getScrollOffset();
        if (e < r) o = "start"; else {
            if (!(e + t.$getItemSize(n) > r + t.$getViewportSize())) return;
            o = "end";
        }
    }
    e.$scroll(() => s + e.$getBaseOffset() + t.$getItemOffset(n) + ("end" === o ? t.$getItemSize(n) - t.$getViewportSize() : "center" === o ? (t.$getItemSize(n) - t.$getViewportSize()) / 2 : 0), r);
}, ee = (e, t, n) => {
    null != t && e.$scroll(!1, () => t), null != n && e.$scroll(!0, () => n);
}, te = (e, t, n, o, r) => {
    if (null != o) {
        const n = o + t.$getScrollOffset();
        e.$scroll(!1, () => n);
    }
    if (null != r) {
        const t = r + n.$getScrollOffset();
        e.$scroll(!0, () => t);
    }
}, ne = (e, t, r, s, c, i, a) => {
    const u = t.$getItemsLength(), f = r.$getPinnedStart(), $ = r.$getTrailStart();
    c = l(c, 0, u - 1);
    const g = P(s, f, $), d = A(g, c, $), p = d < 0 ? -1 : g[d], m = () => r.$getItemOffset(f) + (p < 0 || p === c ? 0 : r.$getItemOffset(p + 1) - r.$getItemOffset(p)), h = () => r.$getItemOffset(u) - r.$getItemOffset($);
    if ("nearest" === i) {
        if (c < f || c >= $) return;
        const e = m(), r = t.$getScrollOffset() + e, s = t.$getViewportSize() - e - h(), l = t.$getItemSize(c);
        let a = t.$getItemOffset(c);
        if (p === c) {
            const e = (d + 1 < g.length ? g[d + 1] : $) - 1;
            a = o(a, n(r, t.$getItemOffset(e) + t.$getItemSize(e) - l));
        }
        if (a < r) i = "start"; else {
            if (!(a + l > r + s)) return;
            i = "end";
        }
    }
    e.$scroll(a, () => {
        const e = m(), n = t.$getItemSize(c) - (t.$getViewportSize() - e - h());
        return t.$getItemOffset(c) - e + ("end" === i ? n : "center" === i ? n / 2 : 0);
    });
}, oe = (e, n, o, r, s, l = t, {rowIndex: c, colIndex: i, rowAlign: a, colAlign: u}) => {
    null != c && ne(e, n, r, l, c, a, !1), null != i && ne(e, o, s, t, i, u, !0);
};

export { m as ACTION_ITEMS_LENGTH_CHANGE, w as ACTION_RELAYOUT, v as ACTION_START_MARGIN_CHANGE, h as ACTION_START_OFFSET_CHANGE, k as UPDATE_SCROLL_END_EVENT, y as UPDATE_SCROLL_EVENT, S as UPDATE_SIZE_EVENT, b as UPDATE_VIRTUAL_STATE, Y as createContainerDriver, Z as createContainerGridDriver, L as createGridLayout, F as createGridPlan, O as createGridSpanIndex, T as createListLayout, V as createMasonryLayout, I as createVirtualStore, H as createWindowDriver, M as getAxisItem, E as getAxisLength, _ as getScrollSize, te as gridScrollBy, ee as gridScrollTo, oe as gridScrollToIndex, j as gridStyleToString, $ as isBrowser, u as microtask, N as scrollBy, K as scrollTo, Q as scrollToIndex, c as sort };
//# sourceMappingURL=index.js.map