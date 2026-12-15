"use client";
import { forwardRef as e, useEffect as t, useId as n, useRef as r, useState as i } from "react";
import a from "clsx";
import { IconArrowRightUp as o, IconInfo as s } from "../../icons/generated/icons.js";
import { FeatureIcon as c } from "../FeatureIcon/FeatureIcon.js";
import l from "./Chart.module.css.js";
import { jsx as u, jsxs as d } from "react/jsx-runtime";
// src/components/Chart/Chart.tsx
var f = {
	width: 352,
	height: 160
}, p = 6, m = (e) => e != null && e !== !1 && e !== "", h = (e) => Math.round(e * 100) / 100, g = (e) => `${h(e.x)} ${h(e.y)}`;
function _(e, [t, n], r, i) {
	let a = n - t, o = [];
	return e.forEach((n, s) => {
		if (!Number.isFinite(n.value)) return;
		let c = a > 0 ? Math.min(1, Math.max(0, (n.value - t) / a)) : .5;
		o.push({
			x: e.length > 1 ? s / (e.length - 1) * r : r / 2,
			y: i - c * i
		});
	}), o;
}
function v(e, t) {
	let n = e[0];
	if (!n) return "";
	if (e.length === 1) return `M${g(n)}h0`;
	let r = `M${g(n)}`;
	for (let n = 1; n < e.length; n++) {
		let i = e[n - 1], a = e[n], o = e[n + 1];
		if (!o) {
			r += `L${g(a)}`;
			break;
		}
		let s = Math.hypot(i.x - a.x, i.y - a.y), c = Math.hypot(o.x - a.x, o.y - a.y);
		if (s === 0 || c === 0) continue;
		let l = (i.x - a.x) / s, u = (i.y - a.y) / s, d = (o.x - a.x) / c, f = (o.y - a.y) / c, p = Math.acos(Math.min(1, Math.max(-1, l * d + u * f))), m = Math.tan(p / 2), _ = Math.min(t / m, s / 2, c / 2), v = _ * m;
		if (!Number.isFinite(v) || v < .01 || Math.PI - p < .001) {
			r += `L${g(a)}`;
			continue;
		}
		let y = {
			x: a.x + l * _,
			y: a.y + u * _
		}, b = {
			x: a.x + d * _,
			y: a.y + f * _
		}, x = +(l * f - u * d < 0);
		r += `L${g(y)}A${h(v)} ${h(v)} 0 0 ${x} ${g(b)}`;
	}
	return r;
}
function y({ count: e, first: t, last: n, min: r, max: i }) {
	return !t || !n || !r || !i ? "Line chart, no data." : e === 1 ? `Line chart with 1 point: ${t.label}, ${t.formattedValue}.` : `Line chart with ${e} points, from ${t.label} (${t.formattedValue}) to ${n.label} (${n.formattedValue}). Lowest ${r.formattedValue} at ${r.label}, highest ${i.formattedValue} at ${i.label}.`;
}
var b = e(function({ data: e, label: h, labelIcon: g = /* @__PURE__ */ u(s, {}), value: b, change: x, icon: S = /* @__PURE__ */ u(o, {}), nav: C, domain: w, formatValue: T = String, summary: E, tableHeaders: D, className: O, ...k }, A) {
	let j = n(), M = r(null), [N, P] = i(f);
	t(() => {
		let e = M.current;
		if (!e || typeof ResizeObserver > "u") return;
		let t = new ResizeObserver(([e]) => {
			if (!e) return;
			let { width: t, height: n } = e.contentRect;
			t <= 0 || n <= 0 || P((e) => e.width === t && e.height === n ? e : {
				width: t,
				height: n
			});
		});
		return t.observe(e), () => t.disconnect();
	}, []);
	let F = e.map((e, t) => ({
		...e,
		formattedValue: T(e.value, e, t)
	})), I = F.filter((e) => Number.isFinite(e.value)), L = I.reduce((e, t) => e && e.value <= t.value ? e : t, void 0), R = I.reduce((e, t) => e && e.value >= t.value ? e : t, void 0), z = {
		count: I.length,
		first: I[0],
		last: I[I.length - 1],
		min: L,
		max: R
	}, B = typeof E == "string" ? E : E ? E(z) : y(z), V = v(_(e, w ?? [L?.value ?? 0, R?.value ?? 0], N.width, N.height), p);
	return /* @__PURE__ */ d("figure", {
		ref: A,
		className: a(l.root, O),
		...k,
		children: [/* @__PURE__ */ d("figcaption", {
			className: l.header,
			children: [/* @__PURE__ */ d("div", {
				className: l.text,
				children: [/* @__PURE__ */ d("div", {
					className: l.label,
					children: [m(g) ? /* @__PURE__ */ u("span", {
						className: l.labelIcon,
						children: g
					}) : null, /* @__PURE__ */ u("span", {
						id: j,
						className: l.labelText,
						children: h
					})]
				}), m(b) || m(x) ? /* @__PURE__ */ d("div", {
					className: l.primary,
					children: [
						m(b) ? /* @__PURE__ */ u("span", {
							className: l.value,
							"data-az-typeface": "2",
							children: b
						}) : null,
						m(b) && m(x) ? " " : null,
						m(x) ? /* @__PURE__ */ u("span", {
							className: l.change,
							children: x
						}) : null
					]
				}) : null]
			}), m(S) ? /* @__PURE__ */ u("span", {
				className: l.badge,
				"data-az-radius": "round",
				children: /* @__PURE__ */ u(c, {
					variant: "tertiary",
					size: "xs",
					children: S
				})
			}) : null]
		}), /* @__PURE__ */ u("div", {
			className: l.body,
			children: /* @__PURE__ */ d("div", {
				className: l.panel,
				children: [
					/* @__PURE__ */ u("div", {
						ref: M,
						className: l.plot,
						children: /* @__PURE__ */ u("svg", {
							className: l.svg,
							viewBox: `0 0 ${N.width} ${N.height}`,
							preserveAspectRatio: "none",
							role: "img",
							"aria-label": B,
							focusable: "false",
							children: V ? /* @__PURE__ */ u("path", {
								className: l.line,
								d: V
							}) : null
						})
					}),
					F.length > 0 ? /* @__PURE__ */ d("table", {
						className: l.table,
						"aria-labelledby": j,
						children: [D ? /* @__PURE__ */ u("thead", { children: /* @__PURE__ */ d("tr", { children: [/* @__PURE__ */ u("th", {
							scope: "col",
							children: D[0]
						}), /* @__PURE__ */ u("th", {
							scope: "col",
							children: D[1]
						})] }) }) : null, /* @__PURE__ */ u("tbody", { children: F.map((e, t) => /* @__PURE__ */ d("tr", { children: [/* @__PURE__ */ u("th", {
							scope: "row",
							children: e.label
						}), /* @__PURE__ */ u("td", { children: e.formattedValue })] }, t)) })]
					}) : null,
					m(C) ? /* @__PURE__ */ u("div", {
						className: l.nav,
						"data-az-radius": "round",
						children: C
					}) : null
				]
			})
		})]
	});
});
export { b as Chart };

//# sourceMappingURL=Chart.js.map