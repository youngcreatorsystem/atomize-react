"use client";
import { cloneElement as e, forwardRef as t, isValidElement as n } from "react";
import { Slot as r } from "radix-ui";
import i from "clsx";
import { ListItemContent as a, splitListItemContent as o } from "./content.js";
import s from "./ListItem.module.css.js";
import { jsx as c } from "react/jsx-runtime";
// src/components/ListItem/ListItem.tsx
var l = [
	"md",
	"lg",
	"xl"
], u = ["list", "menu"], d = t(function({ size: t = "md", variant: l = "list", leadSize: u = "md", active: d = !1, interactive: f, asChild: p = !1, className: m, ...h }, g) {
	let [{ children: _, ...v }, y] = o(h), b = i(s.root, s[t], l === "menu" && s.menu, (f ?? p) && s.interactive, d && s.active, m);
	if (p && n(_)) {
		let t = _;
		return /* @__PURE__ */ c(r.Root, {
			ref: g,
			className: b,
			...y,
			children: e(t, void 0, /* @__PURE__ */ c(a, {
				leadSize: u,
				...v,
				children: t.props.children
			}))
		});
	}
	return /* @__PURE__ */ c("div", {
		ref: g,
		className: b,
		...y,
		children: /* @__PURE__ */ c(a, {
			leadSize: u,
			...v,
			children: _
		})
	});
});
export { d as ListItem, l as listItemSizes, u as listItemVariants };

//# sourceMappingURL=ListItem.js.map