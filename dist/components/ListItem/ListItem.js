"use client";
import { cloneElement as e, forwardRef as t } from "react";
import { Slot as n } from "radix-ui";
import r from "clsx";
import { ListItemContent as i, splitListItemContent as a } from "./content.js";
import { getSlotChild as o } from "../../utils/lazyChildren.js";
import s from "./ListItem.module.css.js";
import { jsx as c } from "react/jsx-runtime";
// src/components/ListItem/ListItem.tsx
var l = [
	"md",
	"lg",
	"xl"
], u = ["list", "menu"], d = t(function({ size: t = "md", variant: l = "list", leadSize: u = "md", active: d = !1, interactive: f, asChild: p = !1, className: m, ...h }, g) {
	let [{ children: _, ...v }, y] = a(h), b = r(s.root, s[t], l === "menu" && s.menu, (f ?? p) && s.interactive, d && s.active, m), x = o(p, _);
	return x ? /* @__PURE__ */ c(n.Root, {
		ref: g,
		className: b,
		...y,
		children: e(x, void 0, /* @__PURE__ */ c(i, {
			leadSize: u,
			...v,
			children: x.props.children
		}))
	}) : /* @__PURE__ */ c("div", {
		ref: g,
		className: b,
		...y,
		children: /* @__PURE__ */ c(i, {
			leadSize: u,
			...v,
			children: _
		})
	});
});
export { d as ListItem, l as listItemSizes, u as listItemVariants };

//# sourceMappingURL=ListItem.js.map