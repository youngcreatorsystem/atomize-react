"use client";
import { cloneElement as e, createContext as t, forwardRef as n, isValidElement as r, useContext as i, useMemo as a } from "react";
import { Slot as o } from "radix-ui";
import s from "clsx";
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
}, v = (e) => e != null && e !== !1, y = n(function({ variant: e = "default", size: t = "lg", activeVariant: n = "default", homeIndicator: r = !0, className: i, children: o, ...l }, f) {
	let p = e === "default" ? "lg" : t, m = a(() => ({
		size: p,
		activeVariant: n
	}), [p, n]);
	return /* @__PURE__ */ d("nav", {
		ref: f,
		className: s(c.root, c[e], c[p], i),
		...l,
		children: [/* @__PURE__ */ u("ul", {
			className: c.list,
			children: /* @__PURE__ */ u(g.Provider, {
				value: m,
				children: o
			})
		}), e === "default" && r ? /* @__PURE__ */ u("span", {
			className: c.homeIndicator,
			"aria-hidden": "true"
		}) : null]
	});
}), b = n(function({ current: t = !1, icon: n, imageSrc: a, activeVariant: f, asChild: p = !1, className: m, children: h, ...y }, b) {
	let x = i(g), S = !!a || v(n), C = s(c.link, c[x.size], t ? _[f ?? x.activeVariant] : c.inactive, m), w = (e) => /* @__PURE__ */ d(l, { children: [S ? /* @__PURE__ */ d("span", {
		className: c.top,
		children: [a ? /* @__PURE__ */ u("img", {
			className: c.image,
			src: a,
			alt: ""
		}) : null, n]
	}) : null, v(e) ? /* @__PURE__ */ u("span", {
		className: c.text,
		children: e
	}) : null] });
	if (p && r(h)) {
		let n = h;
		return /* @__PURE__ */ u("li", {
			className: c.item,
			children: /* @__PURE__ */ u(o.Root, {
				ref: b,
				className: C,
				"aria-current": t ? "page" : void 0,
				...y,
				children: e(n, void 0, w(n.props.children))
			})
		});
	}
	return /* @__PURE__ */ u("li", {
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