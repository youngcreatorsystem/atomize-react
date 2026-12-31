"use client";
import { cloneElement as e, createContext as t, forwardRef as n, useContext as r, useMemo as i } from "react";
import { Slot as a } from "radix-ui";
import o from "clsx";
import { getSlotChild as s } from "../../utils/lazyChildren.js";
import c from "./MobileNav.module.css.js";
import { Fragment as l, jsx as u, jsxs as d } from "react/jsx-runtime";
// src/components/MobileNav/MobileNav.tsx
var f = ["default", "floating"], p = ["md", "lg"], m = ["lg"], h = [
	"primary",
	"primary-light",
	"primary-naked",
	"neutral",
	"default",
	"naked"
], g = t({
	size: "lg",
	activeVariant: "default"
}), _ = {
	primary: c.primary,
	"primary-light": c.primaryLight,
	"primary-naked": c.primaryNaked,
	neutral: c.neutral,
	default: c.active,
	naked: c.naked
}, v = (e) => e != null && e !== !1, y = n(function({ variant: e = "default", size: t = "lg", activeVariant: n = "default", homeIndicator: r = !0, className: a, children: s, ...l }, f) {
	let p = e === "default" ? "lg" : t, m = i(() => ({
		size: p,
		activeVariant: n
	}), [p, n]);
	return /* @__PURE__ */ d("nav", {
		ref: f,
		className: o(c.root, c[e], c[p], a),
		...l,
		children: [/* @__PURE__ */ u("ul", {
			className: c.list,
			children: /* @__PURE__ */ u(g.Provider, {
				value: m,
				children: s
			})
		}), e === "default" && r ? /* @__PURE__ */ u("span", {
			className: c.homeIndicator,
			"aria-hidden": "true"
		}) : null]
	});
}), b = n(function({ current: t = !1, icon: n, imageSrc: i, activeVariant: f, asChild: p = !1, className: m, children: h, ...y }, b) {
	let x = r(g), S = !!i || v(n), C = o(c.link, c[x.size], t ? _[f ?? x.activeVariant] : c.inactive, m), w = (e) => /* @__PURE__ */ d(l, { children: [S ? /* @__PURE__ */ d("span", {
		className: c.top,
		children: [i ? /* @__PURE__ */ u("img", {
			className: c.image,
			src: i,
			alt: ""
		}) : null, n]
	}) : null, v(e) ? /* @__PURE__ */ u("span", {
		className: c.text,
		children: e
	}) : null] }), T = s(p, h);
	return T ? /* @__PURE__ */ u("li", {
		className: c.item,
		children: /* @__PURE__ */ u(a.Root, {
			ref: b,
			className: C,
			"aria-current": t ? "page" : void 0,
			...y,
			children: e(T, void 0, w(T.props.children))
		})
	}) : /* @__PURE__ */ u("li", {
		className: c.item,
		children: /* @__PURE__ */ u("a", {
			ref: b,
			className: C,
			"aria-current": t ? "page" : void 0,
			...y,
			children: w(h)
		})
	});
}), x = Object.assign(y, { Item: b });
export { x as MobileNav, b as MobileNavItem, h as mobileNavActiveVariants, m as mobileNavDefaultSizes, p as mobileNavSizes, f as mobileNavVariants };

//# sourceMappingURL=MobileNav.js.map