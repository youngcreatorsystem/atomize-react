"use client";
import { cloneElement as e, createContext as t, forwardRef as n, isValidElement as r, useContext as i, useMemo as a } from "react";
import { Slot as o } from "radix-ui";
import s from "clsx";
import { Tag as c } from "../Tag/Tag.js";
import l from "./SidebarNav.module.css.js";
import { Fragment as u, jsx as d, jsxs as f } from "react/jsx-runtime";
// src/components/SidebarNav/SidebarNav.tsx
var p = [
	"sm",
	"md",
	"lg",
	"xl"
], m = [
	"primary",
	"primary-light",
	"secondary",
	"tertiary",
	"default",
	"neutral"
], h = t({
	size: "md",
	activeVariant: "primary-light"
}), g = {
	primary: l.primary,
	"primary-light": l.primaryLight,
	secondary: l.secondary,
	tertiary: l.tertiary,
	default: l.active,
	neutral: l.neutral
}, _ = {
	sm: "xs",
	md: "sm",
	lg: "sm",
	xl: "md"
}, v = (e, t) => e && t === "primary-light" ? "primary-light" : e && t === "default" ? "secondary" : "tertiary", y = (e) => e != null && e !== !1, b = n(function({ size: e = "md", activeVariant: t = "primary-light", className: n, children: r, ...i }, o) {
	let c = a(() => ({
		size: e,
		activeVariant: t
	}), [e, t]);
	return /* @__PURE__ */ d("nav", {
		ref: o,
		className: s(l.root, l[e], n),
		...i,
		children: /* @__PURE__ */ d("ul", {
			className: l.list,
			children: /* @__PURE__ */ d(h.Provider, {
				value: c,
				children: r
			})
		})
	});
}), x = n(function({ current: t = !1, secondaryText: n, leftIcon: a, rightIcon: p, tag: m, activeVariant: b, asChild: x = !1, className: S, children: C, ...w }, T) {
	let E = i(h), D = b ?? E.activeVariant, O = s(l.link, l[E.size], t ? g[D] : void 0, S), k = (e) => /* @__PURE__ */ f(u, { children: [
		y(a) ? /* @__PURE__ */ d("span", {
			className: l.left,
			children: a
		}) : null,
		y(e) ? /* @__PURE__ */ f("span", {
			className: l.text,
			children: [/* @__PURE__ */ d("span", {
				className: l.primaryText,
				children: e
			}), y(n) ? /* @__PURE__ */ f(u, { children: [" ", /* @__PURE__ */ d("span", {
				className: l.secondaryText,
				children: n
			})] }) : null]
		}) : null,
		y(p) ? /* @__PURE__ */ d("span", {
			className: l.right,
			children: p
		}) : null,
		y(m) ? /* @__PURE__ */ f(u, { children: [" ", /* @__PURE__ */ d(c, {
			className: l.tag,
			variant: v(t, D),
			size: _[E.size],
			children: m
		})] }) : null
	] });
	if (x && r(C)) {
		let n = C;
		return /* @__PURE__ */ d("li", {
			className: l.item,
			children: /* @__PURE__ */ d(o.Root, {
				ref: T,
				className: O,
				"aria-current": t ? "page" : void 0,
				...w,
				children: e(n, void 0, k(n.props.children))
			})
		});
	}
	return /* @__PURE__ */ d("li", {
		className: l.item,
		children: /* @__PURE__ */ d("a", {
			ref: T,
			className: O,
			"aria-current": t ? "page" : void 0,
			...w,
			children: k(C)
		})
	});
}), S = Object.assign(b, { Item: x });
export { S as SidebarNav, x as SidebarNavItem, m as sidebarNavActiveVariants, p as sidebarNavSizes };

//# sourceMappingURL=SidebarNav.js.map