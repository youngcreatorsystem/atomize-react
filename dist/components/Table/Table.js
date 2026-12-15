"use client";
import { forwardRef as e, useContext as t, useEffect as n, useId as r, useMemo as i, useState as a } from "react";
import o from "clsx";
import { Scroller as s } from "../Scroller/Scroller.js";
import { tableCellSizes as c } from "../TableCell/TableCell.js";
import { TableCellContext as l } from "../TableCell/context.js";
import u from "./Table.module.css.js";
import { jsx as d, jsxs as f } from "react/jsx-runtime";
// src/components/Table/Table.tsx
var p = c, m = (e) => e != null && e !== !1 && e !== "";
function h(e, t) {
	let [r, i] = a(!1), [o, s] = a(0);
	return n(() => {
		if (!e || typeof ResizeObserver > "u") return;
		let n = new ResizeObserver(() => {
			i(e.scrollWidth > e.clientWidth || e.scrollHeight > e.clientHeight), s(t?.tHead?.offsetHeight ?? 0);
		});
		return n.observe(e), t && n.observe(t), () => n.disconnect();
	}, [e, t]), {
		overflowing: r,
		headHeight: o
	};
}
var g = e(function({ size: e = "lg", caption: t, pagination: n, "aria-label": c, "aria-labelledby": p, className: g, children: _, ...v }, y) {
	let b = r(), [x, S] = a(null), [C, w] = a(null), { overflowing: T, headHeight: E } = h(x, C), D = m(t), O = D ? b : p, k = O ? void 0 : c, A = i(() => ({ size: e }), [e]);
	return /* @__PURE__ */ f("div", {
		ref: y,
		className: o(u.root, u[e], g),
		...v,
		children: [/* @__PURE__ */ d(s, {
			className: u.scroller,
			style: { "--az-scroller-inset-start": `${E}px` },
			orientation: "both",
			viewportRef: S,
			focusable: T,
			"aria-label": T ? k : void 0,
			"aria-labelledby": T ? O : void 0,
			children: /* @__PURE__ */ f("table", {
				ref: w,
				className: u.table,
				"aria-label": c,
				"aria-labelledby": p,
				children: [D ? /* @__PURE__ */ d("caption", {
					id: b,
					className: u.caption,
					children: t
				}) : null, /* @__PURE__ */ d(l.Provider, {
					value: A,
					children: _
				})]
			})
		}), m(n) ? /* @__PURE__ */ d("div", {
			className: u.footer,
			children: n
		}) : null]
	});
}), _ = e(function({ className: e, children: n, ...r }, a) {
	let s = t(l), c = i(() => ({
		...s,
		type: "header"
	}), [s]);
	return /* @__PURE__ */ d("thead", {
		ref: a,
		className: o(u.head, e),
		...r,
		children: /* @__PURE__ */ d(l.Provider, {
			value: c,
			children: n
		})
	});
}), v = e(function({ className: e, children: n, ...r }, a) {
	let s = t(l), c = i(() => ({
		...s,
		type: "default"
	}), [s]);
	return /* @__PURE__ */ d("tbody", {
		ref: a,
		className: o(u.body, e),
		...r,
		children: /* @__PURE__ */ d(l.Provider, {
			value: c,
			children: n
		})
	});
}), y = e(function({ className: e, ...t }, n) {
	return /* @__PURE__ */ d("tr", {
		ref: n,
		className: o(u.row, e),
		...t
	});
}), b = Object.assign(g, {
	Head: _,
	Body: v,
	Row: y
});
export { b as Table, v as TableBody, _ as TableHead, y as TableRow, p as tableSizes };

//# sourceMappingURL=Table.js.map