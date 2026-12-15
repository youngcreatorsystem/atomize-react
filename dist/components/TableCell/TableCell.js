"use client";
import { forwardRef as e, useContext as t } from "react";
import n from "clsx";
import { ListItemContent as r, isFilled as i, splitListItemContent as a } from "../ListItem/content.js";
import o from "./TableCell.module.css.js";
import { TableCellContext as s } from "./context.js";
import { Fragment as c, jsx as l, jsxs as u } from "react/jsx-runtime";
// src/components/TableCell/TableCell.tsx
var d = ["default", "header"], f = ["md", "lg"], p = [
	"col",
	"row",
	"colgroup",
	"rowgroup"
], m = e(function({ type: e, size: d, leadSize: f = "md", loading: p = !1, scope: m, className: h, ...g }, _) {
	let v = t(s), y = e ?? v.type ?? "default", b = d ?? v.size ?? "md", [x, S] = a(g), C = y === "header", w = C || m ? "th" : "td", T = C ? {
		leadAction: x.leadAction,
		leftIcon: x.leftIcon,
		imageSrc: x.imageSrc,
		lead: x.lead,
		leadSize: "sm",
		children: x.children,
		secondaryText: x.secondaryText,
		rightIcon: x.rightIcon,
		right: x.right
	} : {
		...x,
		leadSize: f
	};
	return /* @__PURE__ */ l(w, {
		ref: _,
		scope: C ? m ?? "col" : m,
		"aria-busy": p || void 0,
		className: n(o.root, C ? o.header : o[b], p && o.loading, h),
		...S,
		children: /* @__PURE__ */ l("div", {
			className: o.inner,
			children: p ? /* @__PURE__ */ u(c, { children: [
				/* @__PURE__ */ u("span", {
					className: o.dots,
					"aria-hidden": "true",
					children: [/* @__PURE__ */ l("span", { className: o.dot }), /* @__PURE__ */ l("span", { className: o.dotSmall })]
				}),
				/* @__PURE__ */ l("span", {
					className: o.bar,
					"aria-hidden": "true"
				}),
				i(x.children) ? /* @__PURE__ */ l("span", {
					className: o.srOnly,
					children: x.children
				}) : null
			] }) : /* @__PURE__ */ l(r, { ...T })
		})
	});
});
export { m as TableCell, p as tableCellScopes, f as tableCellSizes, d as tableCellTypes };

//# sourceMappingURL=TableCell.js.map