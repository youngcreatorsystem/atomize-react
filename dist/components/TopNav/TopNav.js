"use client";
import { cloneElement as e, createContext as t, forwardRef as n, isValidElement as r, useContext as i, useMemo as a } from "react";
import { Slot as o } from "radix-ui";
import s from "clsx";
import c from "./TopNav.module.css.js";
import { Fragment as l, jsx as u, jsxs as d } from "react/jsx-runtime";
// src/components/TopNav/TopNav.tsx
var f = [
	"xs",
	"sm",
	"md",
	"lg",
	"xl"
], p = [
	"primary",
	"primary-light",
	"secondary",
	"default",
	"naked",
	"neutral"
], m = ["default", "outlined"], h = t({
	size: "md",
	activeVariant: "primary-light",
	inactiveVariant: "default"
}), g = {
	primary: c.primary,
	"primary-light": c.primaryLight,
	secondary: c.secondary,
	default: c.active,
	naked: c.naked,
	neutral: c.neutral
}, _ = {
	default: void 0,
	outlined: c.outlined
}, v = (e) => e != null && e !== !1, y = n(function({ size: e = "md", activeVariant: t = "primary-light", inactiveVariant: n = "default", className: r, children: i, ...o }, l) {
	let d = a(() => ({
		size: e,
		activeVariant: t,
		inactiveVariant: n
	}), [
		e,
		t,
		n
	]);
	return /* @__PURE__ */ u("nav", {
		ref: l,
		className: s(c.root, c[e], r),
		...o,
		children: /* @__PURE__ */ u("ul", {
			className: c.list,
			children: /* @__PURE__ */ u(h.Provider, {
				value: d,
				children: i
			})
		})
	});
}), b = n(function({ current: t = !1, secondaryText: n, leftIcon: a, rightIcon: f, imageSrc: p, activeVariant: m, inactiveVariant: y, asChild: b = !1, className: x, children: S, ...C }, w) {
	let T = i(h), E = !!p || v(a), D = s(c.link, c[T.size], t ? g[m ?? T.activeVariant] : _[y ?? T.inactiveVariant], x), O = (e) => /* @__PURE__ */ d(l, { children: [
		E ? /* @__PURE__ */ d("span", {
			className: c.left,
			children: [p ? /* @__PURE__ */ u("img", {
				className: c.image,
				src: p,
				alt: ""
			}) : null, a]
		}) : null,
		v(e) ? /* @__PURE__ */ d("span", {
			className: c.text,
			children: [/* @__PURE__ */ u("span", {
				className: c.primaryText,
				children: e
			}), v(n) ? /* @__PURE__ */ d(l, { children: [" ", /* @__PURE__ */ u("span", {
				className: c.secondaryText,
				children: n
			})] }) : null]
		}) : null,
		v(f) ? /* @__PURE__ */ u("span", {
			className: c.right,
			children: f
		}) : null
	] });
	if (b && r(S)) {
		let n = S;
		return /* @__PURE__ */ u("li", {
			className: c.item,
			children: /* @__PURE__ */ u(o.Root, {
				ref: w,
				className: D,
				"aria-current": t ? "page" : void 0,
				...C,
				children: e(n, void 0, O(n.props.children))
			})
		});
	}
	return /* @__PURE__ */ u("li", {
		className: c.item,
		children: /* @__PURE__ */ u("a", {
			ref: w,
			className: D,
			"aria-current": t ? "page" : void 0,
			...C,
			children: O(S)
		})
	});
}), x = Object.assign(y, { Item: b });
export { x as TopNav, b as TopNavItem, p as topNavActiveVariants, m as topNavInactiveVariants, f as topNavSizes };

//# sourceMappingURL=TopNav.js.map