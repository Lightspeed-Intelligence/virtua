var e, t = [], {min: n, max: o, abs: s, floor: r} = Math, l = (e, t, s) => n(s, o(t, e)), i = e => e.sort((e, t) => e - t), c = setTimeout, a = clearTimeout, u = "function" == typeof queueMicrotask ? queueMicrotask : e => {
    Promise.resolve().then(e);
}, f = () => {
    let e;
    return [ new Promise(t => {
        e = t;
    }), e ];
}, $ = "undefined" != typeof window, g = e => e.ownerDocument, d = e => e.defaultView, p = () => (null == e && (e = /iP(hone|od|ad)/.test(navigator.userAgent) || "MacIntel" === navigator.platform && navigator.maxTouchPoints > 0), 
e), m = 5, h = 6, w = 9, v = 13, b = 1, S = 2, y = 4, k = 8, z = e => o(e.$getTotalSize(), e.$getViewportSize()), _ = ({$getRange: e, $getItemOffset: t, $getItemSize: r, $isSizeEqual: l, $getTotalSize: i, $getLength: c, $setLength: a, $isEstimating: u, $resize: f}, $ = 0) => {
    let g = !!$, d = 1, m = 0, h = 0, w = 0, v = 0, b = 0, S = 0, y = 0, k = 0, z = null, _ = [ 0, g ? o($ - 1, 0) : -1 ], I = !1, x = !1, T = !1, E = !1;
    const M = {
        t: !1,
        o: !1,
        l: 0,
        i: 150,
        u: null,
        $: null
    }, L = /* @__PURE__ */ new Set, R = () => w - h, O = () => R() + b + v, P = e => t(e) - b, A = e => {
        if (2 === k) return !0;
        if (z && 1 === k) return e < z[0];
        const t = R(), n = P(e), o = r(e);
        return 1 !== y && 0 === k ? n + o <= t : n < t && n + o < t + m;
    }, q = () => p() && (M.t ? x : 0 !== y), C = () => M.o && T, W = () => E && C() && !M.p?.() && !q() && 1 !== k, D = () => {
        C() && (E = !0);
    }, U = e => {
        e && (q() || 1 === k && (z || C()) ? (b += e, M.$ && M.$("defer", {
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
            if (!I || g) return _;
            let s, r;
            if (W()) {
                const n = i(), l = u() ? 0 : o(0, t);
                [s, r] = _ = e(o(0, n - m - l), o(0, n));
            } else if (S) [s, r] = _; else {
                let l = o(0, O()), i = l + m;
                u() || (t = o(0, t), (C() || 1 !== y) && (l -= t), (C() || 2 !== y) && (i += t)), 
                [s, r] = _ = e(o(0, l), o(0, i)), z && (s = n(s, z[0]), r = o(r, z[1]));
            }
            return [ o(s, 0), n(r, c() - 1) ];
        },
        $isUnmeasuredItem: l,
        $getItemOffset: P,
        $getItemSize: r,
        $getItemsLength: c,
        $getScrollOffset: () => w,
        $getVisibleOffset: O,
        $isScrolling: () => 0 !== y,
        $getViewportSize: () => m,
        $getStartSpacerSize: () => h,
        $getTotalSize: i,
        $getPendingJump: () => b,
        $isUserScrolling: () => x,
        $isManualScrolling: () => 1 === k,
        $isShifting: () => 2 === k,
        $isFollowing: C,
        m: (e, t) => {
            T !== e && (T = e, e || (E = !1), M.$ && M.$("follow", {
                on: e,
                reason: t
            }), M.u && M.u(e, t));
        },
        h: M,
        v: (e = !0) => e && W() ? (E = !1, v = 0, S = 0, [ 0, !1, C() ]) : (S = v, v = 0, 
        [ S, 2 === k, !1 ]),
        $subscribe: (e, t) => {
            const n = [ e, t ];
            return L.add(n), () => {
                L.delete(n);
            };
        },
        $update: (t, n) => {
            let o, r, c = 0;
            switch (t) {
              case 1:
                {
                    if (n === w && 0 === k) break;
                    const e = S;
                    S = 0;
                    const t = n - w, o = s(t);
                    e && o < s(e) + 1 || 1 === k || (y = t < 0 ? 2 : 1), g && (g = !1), w = n, c = 4;
                    const l = R();
                    l >= -m && l <= i() && (c += 1, r = o > m);
                    break;
                }

              case 2:
                c = 8, D(), (0 !== y || x || E) && (o = !0, c += 1), y = 0, k = 0, z = null, x = !1;
                break;

              case 10:
                k = 0, z = null, c = 1;
                break;

              case 11:
                x = !0;
                break;

              case 12:
                D(), E && (c = 1);
                break;

              case 14:
                (n !== w || S) && (c = 1, n !== w && (c += 4)), S = 0, w = n;
                break;

              case 3:
                {
                    const e = n.filter(([e, t]) => !l(e, t));
                    if (!e.length) break;
                    U(f(e, A, O(), m)), D(), c = 3, r = !0;
                    break;
                }

              case 4:
                m !== n && (m || (I = r = !0), m = n, c = 3, D(), E && (r = !0));
                break;

              case 5:
                D(), n[1] ? (U(a(n[0], !0)), k = 2, c = 1) : (a(n[0]), c = 1);
                break;

              case 6:
                h = n;
                break;

              case 13:
                {
                    const e = n - h;
                    h = n, C() ? D() : w > 0 && U(e), c = 1;
                    break;
                }

              case 7:
                k = 1;
                break;

              case 9:
                null != n && (U(n), c = 1);
                break;

              case 8:
                z = e(n, n + m), c = 1;
            }
            c && (d = 1 + (2147483647 & d), o && b && (v += b, b = 0), L.forEach(([e, t]) => {
                c & e && t(r);
            }));
        }
    };
}, I = (e, t, n) => {
    const o = n ? "unshift" : "push";
    for (let n = 0; n < t; n++) e[o](-1);
    return e;
}, x = (e, t, n, o = 0, s = t - 1) => {
    let i = o;
    for (;o <= s; ) {
        const t = r((o + s) / 2);
        e(t) <= n ? (i = t, o = t + 1) : s = t - 1;
    }
    return l(i, 0, t - 1);
}, T = (e, t, s) => {
    let r = s && s[1] || t || 40, l = -1, c = 0, a = !t, u = 0;
    const f = s && s[0], $ = f ? I(f.slice(0, n(e, f.length)), o(0, e - f.length)) : I([], e), g = I([], e + 1), d = e => {
        const t = $[e];
        return -1 === t ? r : t;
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
            let s, r;
            return u = n(u, e - 1), p(u) <= t ? (r = x(p, e, o, u), s = x(p, e, t, u, r)) : (s = x(p, e, t, void 0, u), 
            r = x(p, e, o, s)), u = s, [ s, r ];
        },
        $findIndex: t => x(p, e, t),
        $getItemOffset: p,
        $getItemSize: d,
        $isSizeEqual: (e, t = -1) => $[e] === t,
        $resize: (t, s, u, f) => {
            let g = t.reduce((e, [t, n]) => s(t) ? e + (n - d(t)) : e, 0);
            for (const [e, o] of t) c += -1 === $[e] ? o : o - d(e), $[e] = o, l = n(e, l);
            if (a && f && c > f) {
                let t = 0;
                const n = x(p, e, u + g), s = [];
                $.forEach((e, o) => {
                    -1 !== e && (e && s.push(e), o < n && t++);
                }), l = -1, i(s);
                const c = s.length, f = c / 2 | 0, d = c % 2 == 0 ? (s[f - 1] + s[f]) / 2 : s[f], m = r;
                g += ((r = d) - m) * o(n - t, 0), a = !1;
            }
            return g;
        },
        $getTotalSize: () => p(e),
        $getLength: () => e,
        $setLength: (t, o) => {
            const s = t - e;
            return l = o ? -1 : n(t - 1, l), e = t, s > 0 ? (I(g, s), I($, s, o), r * s) : (g.splice(s), 
            (o ? $.splice(0, -s) : $.splice(s)).reduce((e, t) => e - (-1 === t ? r : t), 0));
        },
        $isEstimating: () => a,
        $snapshot: () => [ $.slice(), r ]
    };
}, E = e => "number" == typeof e ? e : e.length, M = (e, t) => "number" == typeof e ? t : e[t], L = (e, t, s = 0) => {
    let c = E(e);
    const a = "number" == typeof t, u = "auto" === t;
    let f = (a ? t : 40) + s, $ = -1, g = 0, d = u, p = 0, m = 0, h = null;
    const w = [], v = [], b = [], S = e => u || !!b[e], y = () => {
        w.length || I(w, c);
    }, k = e => {
        const t = w[e];
        return -1 === t ? f : t;
    }, z = e => {
        if (!c) return 0;
        if (!w.length) return e * f;
        if ($ >= e) return v[e];
        $ < 0 && (v[0] = 0, $ = 0);
        let t = $, n = v[t];
        for (;t < e; ) n += k(t), v[++t] = n;
        return $ = e, n;
    }, _ = (e, t) => {
        w[e] = t, $ = n(e, $);
    }, T = e => w.length ? x(z, c, e) : f ? l(r(e / f), 0, c - 1) : 0, M = () => n(p, c), L = () => o(c - m, M()), R = e => (w.length ? k(e) : f) - s;
    return {
        $getRange: (e, t) => {
            const n = z(M()), r = z(c) - z(L()), l = e + (n ? n - s : 0);
            return [ T(l), T(o(l, t - (r ? r - s : 0))) ];
        },
        $findIndex: T,
        $getItemOffset: z,
        $getItemSize: R,
        $resize: (e, t, n, r) => {
            let l = e.reduce((e, [n, o]) => S(n) && t(n) ? e + (o - R(n)) : e, 0);
            for (const [t, n] of e) S(t) && (y(), g += -1 === w[t] ? n : n - R(t), _(t, n + s));
            if (d && r && g > r) {
                let e = 0;
                const t = T(n + l), s = [];
                w.forEach((n, o) => {
                    -1 !== n && (n && s.push(n), o < t && e++);
                }), $ = -1, i(s);
                const r = s.length, c = r / 2 | 0, a = r % 2 == 0 ? (s[c - 1] + s[c]) / 2 : s[c], u = f;
                l += ((f = a) - u) * o(t - e, 0), d = !1;
            }
            return l;
        },
        $isSizeEqual: (e, t = -1) => {
            const n = w.length ? w[e] : -1;
            return -1 === t ? S(e) && -1 === n : n === t + s;
        },
        $getTotalSize: () => c ? z(c) - s : 0,
        $getLength: () => c,
        $setLength: e => {
            const t = e - c;
            return $ = n(e - 1, $), c = e, w.length && (t > 0 ? I(w, t) : w.splice(t)), 0;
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
                const n = e + s;
                if (n === f) return;
                const o = T(t) * (n - f);
                return f = n, o;
            }
            if (e === h && c === b.length) return;
            h = e, b.length = c, y();
            const n = T(t), o = z(n);
            let r;
            for (let t = 0; t < c; t++) {
                const n = e[t], o = "number" != typeof n;
                if (!o || !b[t]) {
                    b[t] = o;
                    const e = o ? -1 : n + s;
                    w[t] !== e && (_(t, e), r = !0);
                }
            }
            return r ? z(n) - o : void 0;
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
    for (const s of e) s >= t && s < n && o.push(s);
    return i(o);
}, A = (e, t, n) => {
    if (t >= n) return -1;
    let o = 0, s = e.length;
    for (;o < s; ) {
        const n = o + s >> 1;
        e[n] <= t ? o = n + 1 : s = n;
    }
    return o - 1;
}, q = (e, t, n, o, s) => {
    const r = t.length;
    for (;n < r && t[n] < o; n++) {
        const o = t[n];
        o > s && (e.push(o), s = o);
    }
    return n;
}, C = (e, t, n, o, s, r) => {
    const l = [];
    for (let e = 0; e < n; e++) l.push(e);
    const i = q(l, e, 0, o, n - 1);
    for (let e = o; e <= s; e++) l.push(e);
    q(l, e, i, r, s);
    for (let e = r; e < t; e++) l.push(e);
    return l;
}, W = (e, t) => n(e.rowIndex + (e.rowSpan || 1), t), D = (e, t) => n(e.colIndex + (e.colSpan || 1), t), U = (e, t, o, s, r, l) => {
    const i = t.length, c = s.length;
    let a = "[l0]", u = 0, f = 0, $ = 0;
    for (;u < l; ) {
        for (;$ < c && s[$] <= u; ) $++;
        const g = f < i ? t[f] : l;
        let d, p;
        if (g === u) {
            d = u + 1;
            const t = o[f];
            p = null == t ? e.$getItemSize(u) + "px" : t ? r : "minmax(" + e.$getItemSize(u) + "px,auto)", 
            f++;
        } else d = n(g, $ < c ? s[$] : l), p = "minmax(" + (e.$getItemOffset(d - 1) + e.$getItemSize(d - 1) - e.$getItemOffset(u)) + "px,auto)";
        a += " " + p + " [l" + d + "]", u = d;
    }
    return a;
}, j = e => {
    let t = "";
    for (const n in e) t += n.replace(/[A-Z]/g, e => "-" + e.toLowerCase()) + ":" + e[n] + ";";
    return t;
}, F = (e, s, [r, c], [a, u], f, $ = t, g = t, d) => {
    const p = e.$getLength(), m = s.$getLength(), h = e.$getPinnedStart(), w = e.$getTrailStart(), v = s.$getPinnedStart(), b = s.$getTrailStart();
    r = l(r, h, w), c = n(c, w - 1), a = l(a, v, b), u = n(u, b - 1);
    const S = P($, h, w), y = o(v - 1, 0), k = [], z = [], _ = [];
    for (const e of g) e.rowIndex < p && e.colIndex < m && (_.push(e), k.push(e.rowIndex));
    const I = _.length, x = A(S, r, w), T = x < 0 ? -1 : S[x];
    T >= 0 && k.push(T);
    const E = C(i(k), p, h, r, c, w);
    for (let e = 0; e < E.length; e++) for (const s of f.get(E[e]) || t) {
        const {rowIndex: t, colIndex: l} = s, i = W(s, p), f = D(s, m);
        if ((e < 1 || E[e - 1] < t) && l < m && (i - t > 1 || f - l > 1)) {
            let e = (t < h || o(t, r) < n(i, c + 1) || w < i || T >= t && T < i) && (l < v || o(l, a) < n(f, u + 1) || b < f);
            for (let n = 0; !e && n < I; n++) {
                const o = _[n];
                e = o.rowIndex >= t && o.rowIndex < i && o.colIndex >= l && o.colIndex < f;
            }
            e && _.push(s);
        }
    }
    for (const {rowIndex: e, colIndex: t} of _) {
        const n = A(S, e, w);
        k.push(e), n >= 0 && k.push(S[n]), z.push(t);
    }
    i(k), i(z);
    const M = C(k, p, h, r, c, w), L = C(z, m, v, a, u, b), O = M.length, q = L.length, j = /* @__PURE__ */ new Map, F = [], V = [];
    for (const e of _) {
        const t = W(e, p), n = D(e, m);
        F.push(t), V.push(n);
        const o = L.indexOf(e.colIndex);
        for (let s = M.indexOf(e.rowIndex); s < O && M[s] < t; s++) {
            const t = M[s] * m;
            for (let s = o; s < q && L[s] < n; s++) j.set(t + L[s], e);
        }
    }
    const B = [];
    for (const e of L) B.push(!s.$isMeasurable(e) && null);
    const G = [], X = e.$getItemOffset(h), Y = [];
    let H = Y;
    const Z = R.get(e), K = /* @__PURE__ */ new Map;
    for (const t of M) {
        const n = t < h, l = t >= w, i = A(S, t, w), f = n ? 0 : l ? w : i < 0 ? -1 : S[i];
        if (t === f) {
            const e = n ? h : l ? p : i + 1 < S.length ? S[i + 1] : w;
            F.push(e);
            const t = [];
            Y.push({
                $key: n ? -1 : l ? -2 : -3 - f,
                $rows: t,
                $style: J(f, e, n || l ? 0 : null, l ? "bottom" : "top", 4)
            }), H = t;
        } else f < 0 && (H = Y);
        const $ = i >= 0 && t === f, g = n || l || t === T || t >= r && t <= c, k = $ ? X : null, z = t * m, _ = Z && Z.get(t), I = _ && _.$cells, x = [];
        let E = 0, M = !e.$isMeasurable(t) && null, R = t + 1, O = !1;
        for (let e = 0; e < q; e++) {
            const r = L[e], l = r < v, i = r >= b, c = l || i || r >= a && r <= u, f = j.get(z + r);
            if (f ? f.rowIndex === t && f.colIndex === r : g && c) {
                const c = f ? W(f, p) : t + 1, a = f ? D(f, m) : r + 1, u = c - t, g = a - r, h = u > 1, w = g > 1, v = h || w;
                let b, S;
                R = o(R, c);
                const k = l ? s.$getItemOffset(r) : null, z = i ? s.$getItemOffset(m) - s.$getItemOffset(a) : null;
                !1 !== M || h || (b = t, M = !0), !1 !== B[e] || w || (S = r, B[e] = !0);
                const _ = n ? "columnheader" : r === y && (l || $) ? "rowheader" : "cell", T = v ? u : void 0, L = v ? g : void 0, P = "cell" !== _ && d && d.rowIndex === t && d.colIndex === r ? d.order : void 0;
                let A;
                if (I) {
                    const e = I.length;
                    for (;E < e && I[E].$col < r; ) E++;
                    E < e && I[E].$col === r && (A = I[E]);
                }
                if (!A || A.$rowSpan !== T || A.$colSpan !== L || A.$start !== k || A.$end !== z || A.$measureRow !== b || A.$measureCol !== S || A.$role !== _ || A.$sort !== P) {
                    let e = "1/l" + r;
                    v && (e += "/l" + c + "/l" + a);
                    const t = {
                        contain: "layout style",
                        display: "grid",
                        gridArea: e
                    };
                    h && (t.height = "0px", t.minHeight = "100%", t.zIndex = 1), w && (t.width = "0px", 
                    t.minWidth = "100%"), (l || i) && (t[l ? "insetInlineStart" : "insetInlineEnd"] = (l ? k : z) + "px", 
                    t.position = "sticky", t.zIndex = 2), A = {
                        $col: r,
                        $rowSpan: T,
                        $colSpan: L,
                        $measureRow: b,
                        $measureCol: S,
                        $role: _,
                        $sort: P,
                        $style: t,
                        $start: k,
                        $end: z
                    }, O = !0;
                }
                x.push(A);
            }
        }
        if (G.push(M), x.length) {
            const e = _ && !O && _.$cells.length === x.length && _.$top === k ? _ : {
                $row: t,
                $cells: x,
                $style: J(t, R, k, "top", 3),
                $top: k
            };
            K.set(t, e), H.push(e);
        }
    }
    return R.set(e, K), {
        $rowTemplate: U(e, M, G, i(F), "max-content", p),
        $colTemplate: U(s, L, B, i(V), "minmax(max-content,auto)", m),
        $groups: Y
    };
}, J = (e, t, n, o, s) => {
    const r = {
        display: "grid",
        gridTemplateRows: "subgrid",
        gridTemplateColumns: "subgrid",
        gridColumn: "1/-1",
        gridRow: "l" + e + "/l" + t
    };
    return null != n && (r.position = "sticky", r[o] = n + "px", r.zIndex = s), r;
}, V = (e, t, s = 0, r, l) => {
    let c = o(t, 1), a = l && l[1] || r || 40, u = -1, f = r ? void 0 : /* @__PURE__ */ new Set, $ = !r;
    const g = l && l[0], d = g ? I(g.slice(0, n(e, g.length)), o(0, e - g.length)) : I([], e), p = [], m = [], h = [], w = e => {
        const t = d[e];
        return -1 === t ? a : t;
    }, v = t => {
        if (t = n(t, e - 1), u >= t) return;
        const r = [], l = [];
        for (let e = 0; e < c; e++) r.push(0), l.push(-1);
        for (let e = u, t = c; e >= 0 && t; e--) {
            const n = m[e];
            -1 === l[n] && (l[n] = e, r[n] = p[e] + w(e), t--);
        }
        for (;u < t; ) {
            const e = ++u;
            let t = 0, n = 1 / 0, i = 1 / 0;
            for (let e = 0; e < c; e++) {
                const o = r[e] + (l[e] >= 0 ? s : 0);
                (o < n || o === n && l[e] < i) && (t = e, n = o, i = l[e]);
            }
            p[e] = n, m[e] = t, r[t] = n + w(e), l[t] = e, h[e] = o(e ? h[e - 1] : 0, r[t]);
        }
    }, b = t => t >= e ? y() : (v(t), p[t]), S = e => (v(e), h[e]), y = () => e ? S(e - 1) : 0, k = t => {
        if (!e) return 0;
        const n = x(S, e, t);
        return S(n) <= t ? n + 1 : n;
    };
    return {
        $getRange: (t, o) => {
            const s = x(b, e, o);
            return [ n(k(t), s), s ];
        },
        $getItemOffset: b,
        $getItemSize: w,
        $isSizeEqual: (e, t = -1) => d[e] === t,
        $resize: (t, o, r, l) => {
            let g = k(r);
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
                    o > 0 && (e.push(o), t += o + s);
                }), t > l * c) {
                    i(e);
                    const t = e.length, n = t / 2 | 0, o = t % 2 == 0 ? (e[n - 1] + e[n]) / 2 : e[n], s = k(r + m), l = b(s);
                    a = o, u = -1, m += b(s) - l, f = void 0, $ = !1;
                }
            }
            return m;
        },
        $getTotalSize: y,
        $getLength: () => e,
        $setLength: t => {
            const o = t - e;
            return u = n(t - 1, u), e = t, o > 0 ? I(d, o) : d.splice(o), 0;
        },
        $relayout: (e, t = 0, n) => {
            if ((e = o(e, 1)) === c && t === s) return;
            const l = k(n), i = b(l);
            return c = e, s = t, u = -1, f = r ? void 0 : /* @__PURE__ */ new Set, b(l) - i;
        },
        $isEstimating: () => $,
        $snapshot: () => [ d.slice(), a ],
        $getLanes: () => c,
        $getGap: () => s,
        $getItemLane: e => (v(e), m[e])
    };
}, B = e => {
    let t;
    return {
        S(n) {
            (t || (t = new (d(g(n)).ResizeObserver)(e))).observe(n);
        },
        k(e) {
            t.unobserve(e);
        },
        _() {
            t && t.disconnect();
        }
    };
}, G = [ "ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " " ], X = (e, t, n, r, l, i, f) => {
    let $, g, d, m, h = 0, w = 0, v = 0, b = -1e3, S = !1, y = !1, k = !1, z = !1, _ = !1, I = 0, x = !1, T = 0, E = 0, M = !1;
    const L = e.h;
    L.p = () => k;
    const R = n.ownerDocument, O = R && R.defaultView, P = Date.now, A = r ? "scrollLeft" : "scrollTop", q = r ? "left" : "top", C = (e, t = {}) => {
        L.$ && L.$(e, t);
    }, W = e => l ? -e : e, D = () => W(n[A]), U = () => o(0, r ? n.scrollWidth - n.clientWidth : n.scrollHeight - n.clientHeight), j = () => U() - D() <= L.l + 1, F = (e, t) => {
        n.scrollTo({
            [q]: W(e),
            behavior: t ? "smooth" : "instant"
        });
    }, J = t => {
        const n = D();
        I = n, g = s(n - t) < 1 ? void 0 : n, e.$update(14, n), e.$isShifting() && !M && X();
    }, V = () => {
        a(m), O && O.cancelAnimationFrame(T);
    }, B = () => {
        if (y || k && !(L.t && k && P() - w > 3e3)) return y = !1, C("scroll_end_rearm", {
            touching: k
        }), void X();
        if (k && (k = !1, C("stale_touch")), L.t && E < 2 && O && !R.hidden) return E++, 
        void (T = O.requestAnimationFrame(B));
        z = x = M = !1, d = void 0;
        const t = e.$isUserScrolling();
        e.$update(2), t && C("gesture_end"), L.o && !e.$isFollowing() && j() && e.m(!0, "end");
    }, X = (e = L.i) => {
        V(), E = 0, M = !0, m = c(B, e);
    }, Y = () => {
        e.$isUserScrolling() || C("gesture_start"), e.$update(11);
    }, H = () => {
        d = void 0, $ && $(), e.$isManualScrolling() && (C("manual_cancel"), e.$update(10));
    }, Z = () => {
        h = P();
        const t = D(), n = t - I;
        I = t;
        const o = null != g && s(t - g) < 1;
        if (g = void 0, o) return C("echo", {
            offset: t
        }), void (e.$isUserScrolling() && X());
        z && (_ = !0);
        const r = k || z || y || S || h - v < 1e3, l = !r && h - b < 1e3, i = r || L.t && p() && !l && !e.$isManualScrolling() && U() - t > 1;
        L.t && i && Y();
        let c = !1;
        L.o && !e.$isManualScrolling() && (!k && t > U() && (x = !0), j() ? e.$isFollowing() || e.m(!0, "end") : n < 0 && e.$isFollowing() && !x && (l ? c = !0 : e.m(!1, i ? "gesture" : "native"))), 
        f && e.$update(6, f()), e.$update(1, t), c && e.$update(12), null != d && e.$isManualScrolling() && t >= d - 1 || L.t && !k && !y && e.$isUserScrolling() && (e.$isFollowing() && (x || U() - t <= 1) || t >= 0 && t < 1) ? X(0) : X();
    }, K = t => {
        if (t.ctrlKey) return;
        if (H(), v = P(), x = !1, y || !e.$isScrolling()) return;
        const n = P() - h;
        150 > n && 50 < n && (r ? t.deltaX : t.deltaY) && (y = !0);
    }, N = t => {
        w = v = P();
        const n = t ? t.touches : void 0;
        n && n.length || k && (k = !1, p() && (z = !0), L.t && (e.$isUserScrolling() ? X() : (z = !1, 
        e.$update(12))));
    }, Q = e => {
        k = !0, w = P(), z = _ = x = !1, H();
        const n = e.target;
        if (n && n !== t && n.addEventListener) {
            const e = t => {
                n.removeEventListener("touchend", e), n.removeEventListener("touchcancel", e), N(t);
            };
            n.addEventListener("touchend", e, {
                passive: !0
            }), n.addEventListener("touchcancel", e, {
                passive: !0
            });
        }
    }, ee = () => {
        w = P(), L.t && Y();
    }, te = () => {
        !1 !== R.hidden && (k = y = S = !1);
    }, ne = e => {
        e.target === t && "touch" !== e.pointerType && (S = !0, H());
    }, oe = () => {
        S && (S = !1, v = P());
    }, se = e => {
        G.includes(e.key) && (v = P());
    }, re = () => {
        b = P();
    }, le = O && O.visualViewport;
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
    }), t.addEventListener("pointerdown", ne, {
        passive: !0
    }), t.addEventListener("keydown", se, {
        passive: !0
    }), O && (O.addEventListener("pagehide", te), O.addEventListener("pointerup", oe, {
        passive: !0
    }), O.addEventListener("pointercancel", oe, {
        passive: !0
    }), O.addEventListener("resize", re, {
        passive: !0
    }), R.addEventListener("visibilitychange", te)), le && le.addEventListener("resize", re, {
        passive: !0
    }), I = D(), {
        I: Z,
        _: () => {
            L.p = void 0, t.removeEventListener("scroll", Z), t.removeEventListener("wheel", K), 
            t.removeEventListener("touchstart", Q), t.removeEventListener("touchmove", ee), 
            t.removeEventListener("touchend", N), t.removeEventListener("touchcancel", N), t.removeEventListener("pointerdown", ne), 
            t.removeEventListener("keydown", se), O && (O.removeEventListener("pagehide", te), 
            O.removeEventListener("pointerup", oe), O.removeEventListener("pointercancel", oe), 
            O.removeEventListener("resize", re), R.removeEventListener("visibilitychange", te)), 
            le && le.removeEventListener("resize", re), V();
        },
        T: () => {
            const [t, o, r] = e.v();
            if (r) {
                const e = D(), t = U();
                return s(t - e) >= 1 && (F(t), C("pin", {
                    from: e,
                    to: t
                })), void J(e);
            }
            if (!t) return;
            _ && i && (C("momentum_hack", {
                jump: t
            }), i()), _ = !1;
            const l = e.$getScrollOffset(), c = l + t, a = e.$getStartSpacerSize() + e.$getTotalSize() - e.$getViewportSize(), u = D();
            c <= 0 || c >= a || l >= a ? F(c) : n.scrollBy({
                [q]: W(t),
                behavior: "instant"
            }), C("flush", {
                jump: t,
                from: l,
                to: c
            }), L.t ? J(u) : I = D(), o && ($ && $(), !L.t && e.$getViewportSize() > e.$getTotalSize() && e.$update(1, D()));
        },
        M: j,
        L: t => {
            H(), e.m(!0, "api");
            const n = D(), o = U();
            t && s(o - n) >= 1 ? (e.$update(7), d = o, F(o, !0), X()) : e.$update(12);
        },
        R: (t, n) => {
            let o, s, r;
            d = void 0, $ && $(), L.o && e.m(!1, "api");
            const l = $ = () => {
                o = !0, a(s), r && r(), $ === l && ($ = void 0);
            }, i = () => {
                if (o) return;
                if (e.$getViewportSize() && (a(s), s = c(l, 150)), n) {
                    for (let [t, n] = e.$getRange(0); t <= n; t++) if (e.$isUnmeasuredItem(t)) return;
                    l();
                }
                e.$update(7);
                const r = t();
                C("manual_scroll", {
                    to: r,
                    smooth: !!n
                }), F(r, n);
            };
            n && e.$update(8, t()), (() => {
                if (o) return;
                let t;
                r = e.$subscribe(2, () => {
                    t || (t = !0, u(() => {
                        t = !1, i();
                    }));
                }), i();
            })();
        }
    };
}, Y = (e, t) => {
    let n, o, s = f(), r = !0;
    const l = /* @__PURE__ */ new WeakMap, i = B(s => {
        const i = [];
        for (const {target: c, contentRect: {width: a, height: u}} of s) if (c === n) a || u ? (r || o.I(), 
        r = !0, e.$update(4, t ? a : u)) : r = !1; else if (c.offsetParent) {
            const e = l.get(c);
            null != e && i.push([ e, t ? a : u ]);
        }
        i.length && e.$update(3, i);
    });
    return {
        $observe(r, l = r.parentElement) {
            i.S(n = l), o = X(e, l, l, t, t && "rtl" === getComputedStyle(l).direction, () => {
                const e = t ? "overflowX" : "overflowY", n = l.style, o = n[e];
                n[e] = "hidden", c(() => {
                    n[e] = o;
                });
            }), s[1](!0);
        },
        $dispose() {
            i._(), o && o._(), s[1](!1), s = f();
        },
        $observeItem: (e, t) => (l.set(e, t), i.S(e), () => {
            l.delete(e), i.k(e);
        }),
        async $scroll(e, t) {
            await s[0] && o.R(e, t);
        },
        async $scrollToEnd(e) {
            await s[0] && o.L(e);
        },
        $effect() {
            o && o.T();
        },
        $getBaseOffset: e.$getStartSpacerSize
    };
}, H = (e, t) => {
    let n, o, s, r, l, i = f();
    const c = /* @__PURE__ */ new WeakMap, a = B(o => {
        const s = [];
        for (const {target: e, contentRect: {width: r, height: i}} of o) if (e === n) l && l(); else if (e.offsetParent) {
            const n = c.get(e);
            null != n && s.push([ n, t ? r : i ]);
        }
        s.length && e.$update(3, s);
    });
    return {
        $observe(c) {
            const u = g(c), f = d(u), $ = n = u.scrollingElement, p = t && "rtl" === getComputedStyle($).direction, m = (e, t, n, o, s = 0) => {
                const r = o ? "offsetLeft" : "offsetTop", l = s + (p ? t.clientWidth - e[r] - e.offsetWidth : e[r]), i = e.offsetParent;
                return e !== n && i ? m(i, t, n, o, l) : l;
            }, h = r = () => m(c, $, u.body, t), w = l = () => {
                e.$update(4, $[t ? "clientWidth" : "clientHeight"]);
            };
            f.addEventListener("resize", w), a.S($), s = () => {
                f.removeEventListener("resize", w);
            }, o = X(e, f, $, t, p, null, h), i[1](!0);
        },
        $dispose() {
            s && s(), a._(), o && o._(), i[1](!1), i = f();
        },
        $observeItem: (e, t) => (c.set(e, t), a.S(e), () => {
            c.delete(e), a.k(e);
        }),
        async $scroll(e, t) {
            await i[0] && o.R(e, t);
        },
        async $scrollToEnd(e) {
            await i[0] && o.L(e);
        },
        $effect() {
            o && o.T();
        },
        $getBaseOffset: () => r()
    };
}, Z = (e, t) => {
    let n, o, s, r = f(), l = !0;
    const i = /* @__PURE__ */ new WeakMap, a = /* @__PURE__ */ new WeakMap, u = B(r => {
        const c = [], u = [];
        for (const {target: f, contentRect: {width: $, height: g}} of r) if (f === n) $ || g ? (l || (o.I(), 
        s.I()), l = !0, e.$update(4, g), t.$update(4, $)) : l = !1; else if (f.offsetParent) {
            const e = i.get(f), t = a.get(f);
            null != e && c.push([ e, g ]), null != t && u.push([ t, $ ]);
        }
        c.length && e.$update(3, c), u.length && t.$update(3, u);
    });
    return {
        async $scroll(e, t) {
            await r[0] && (e ? s : o).R(t);
        },
        $observe(l, i = l.parentElement) {
            u.S(n = i);
            const a = (e, t) => X(e, i, i, t, t && "rtl" === getComputedStyle(i).direction, () => {
                const e = t ? "overflowX" : "overflowY", n = i.style, o = n[e];
                n[e] = "hidden", c(() => {
                    n[e] = o;
                });
            });
            o = a(e, !1), s = a(t, !0), r[1](!0);
        },
        $dispose() {
            u._(), o && o._(), s && s._(), r[1](!1), r = f();
        },
        $observeItem: (e, t, n) => (null != t && i.set(e, t), null != n && a.set(e, n), 
        u.S(e), () => {
            i.delete(e), a.delete(e), u.k(e);
        }),
        $effect() {
            o && o.T(), s && s.T();
        }
    };
}, K = (e, t) => {
    e.$scroll(() => t);
}, N = (e, t, n) => {
    K(e, n + t.$getScrollOffset());
}, Q = (e, t, n, {align: o, smooth: s, offset: r = 0} = {}) => {
    if (n = l(n, 0, t.$getItemsLength() - 1), "nearest" === o) {
        const e = t.$getItemOffset(n), s = t.$getScrollOffset();
        if (e < s) o = "start"; else {
            if (!(e + t.$getItemSize(n) > s + t.$getViewportSize())) return;
            o = "end";
        }
    }
    e.$scroll(() => r + e.$getBaseOffset() + t.$getItemOffset(n) + ("end" === o ? t.$getItemSize(n) - t.$getViewportSize() : "center" === o ? (t.$getItemSize(n) - t.$getViewportSize()) / 2 : 0), s);
}, ee = (e, t, n) => {
    null != t && e.$scroll(!1, () => t), null != n && e.$scroll(!0, () => n);
}, te = (e, t, n, o, s) => {
    if (null != o) {
        const n = o + t.$getScrollOffset();
        e.$scroll(!1, () => n);
    }
    if (null != s) {
        const t = s + n.$getScrollOffset();
        e.$scroll(!0, () => t);
    }
}, ne = (e, t, s, r, i, c, a) => {
    const u = t.$getItemsLength(), f = s.$getPinnedStart(), $ = s.$getTrailStart();
    i = l(i, 0, u - 1);
    const g = P(r, f, $), d = A(g, i, $), p = d < 0 ? -1 : g[d], m = () => s.$getItemOffset(f) + (p < 0 || p === i ? 0 : s.$getItemOffset(p + 1) - s.$getItemOffset(p)), h = () => s.$getItemOffset(u) - s.$getItemOffset($);
    if ("nearest" === c) {
        if (i < f || i >= $) return;
        const e = m(), s = t.$getScrollOffset() + e, r = t.$getViewportSize() - e - h(), l = t.$getItemSize(i);
        let a = t.$getItemOffset(i);
        if (p === i) {
            const e = (d + 1 < g.length ? g[d + 1] : $) - 1;
            a = o(a, n(s, t.$getItemOffset(e) + t.$getItemSize(e) - l));
        }
        if (a < s) c = "start"; else {
            if (!(a + l > s + r)) return;
            c = "end";
        }
    }
    e.$scroll(a, () => {
        const e = m(), n = t.$getItemSize(i) - (t.$getViewportSize() - e - h());
        return t.$getItemOffset(i) - e + ("end" === c ? n : "center" === c ? n / 2 : 0);
    });
}, oe = (e, n, o, s, r, l = t, {rowIndex: i, colIndex: c, rowAlign: a, colAlign: u}) => {
    null != i && ne(e, n, s, l, i, a, !1), null != c && ne(e, o, r, t, c, u, !0);
};

export { m as ACTION_ITEMS_LENGTH_CHANGE, w as ACTION_RELAYOUT, v as ACTION_START_MARGIN_CHANGE, h as ACTION_START_OFFSET_CHANGE, k as UPDATE_SCROLL_END_EVENT, y as UPDATE_SCROLL_EVENT, S as UPDATE_SIZE_EVENT, b as UPDATE_VIRTUAL_STATE, Y as createContainerDriver, Z as createContainerGridDriver, L as createGridLayout, F as createGridPlan, O as createGridSpanIndex, T as createListLayout, V as createMasonryLayout, _ as createVirtualStore, H as createWindowDriver, M as getAxisItem, E as getAxisLength, z as getScrollSize, te as gridScrollBy, ee as gridScrollTo, oe as gridScrollToIndex, j as gridStyleToString, $ as isBrowser, u as microtask, N as scrollBy, K as scrollTo, Q as scrollToIndex, i as sort };
//# sourceMappingURL=index.js.map