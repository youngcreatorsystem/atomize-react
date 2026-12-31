"use client";
import { cloneElement as e, createContext as t, forwardRef as n, useContext as r, useMemo as i } from "react";
import { Slot as a } from "radix-ui";
import o from "clsx";
import { getSlotChild as s } from "../../utils/lazyChildren.js";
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
}, v = (e) => e != null && e !== !1, y = n(function({ size: e = "md", activeVariant: t = "primary-light", inactiveVariant: n = "default", className: r, children: a, ...s }, l) {
	let d = i(() => ({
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
		className: o(c.root, c[e], r),
		...s,
		children: /* @__PURE__ */ u("ul", {
			className: c.list,
			children: /* @__PURE__ */ u(h.Provider, {
				value: d,
				children: a
			})
		})
	});
}), b = n(function({ current: t = !1, secondaryText: n, leftIcon: i, rightIcon: f, imageSrc: p, activeVariant: m, inactiveVariant: y, asChild: b = !1, className: x, children: S, ...C }, w) {
	let T = r(h), E = !!p || v(i), D = o(c.link, c[T.size], t ? g[m ?? T.activeVariant] : _[y ?? T.inactiveVariant], x), O = (e) => /* @__PURE__ */ d(l, { children: [
		E ? /* @__PURE__ */ d("span", {
			className: c.left,
			children: [p ? /* @__PURE__ */ u("img", {
				className: c.image,
				src: p,
				alt: ""
			}) : null, i]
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
	] }), k = s(b, S);
	return k ? /* @__PURE__ */ u("li", {
		className: c.item,
		children: /* @__PURE__ */ u(a.Root, {
			ref: w,
			className: D,
			"aria-current": t ? "page" : void 0,
			...C,
			children: e(k, void 0, O(k.props.children))
		})
	}) : /* @__PURE__ */ u("li", {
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