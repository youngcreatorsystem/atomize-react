"use client";
import { cloneElement as e, forwardRef as t } from "react";
import { Slot as n } from "radix-ui";
import r from "clsx";
import { getSlotChild as i } from "../../utils/lazyChildren.js";
import a from "./Link.module.css.js";
import { Fragment as o, jsx as s, jsxs as c } from "react/jsx-runtime";
// src/components/Link/Link.tsx
var l = ["primary", "secondary"], u = [
	"xs",
	"sm",
	"md",
	"lg",
	"xl"
], d = (e) => e != null && e !== !1 && e !== "", f = (e) => e.preventDefault(), p = t(function({ variant: t = "primary", size: l = "md", leftIcon: u, rightIcon: p, disabled: m = !1, asChild: h = !1, className: g, children: _, href: v, onClick: y, ...b }, x) {
	let S = r(a.root, a[l], a[t], g), C = (e) => /* @__PURE__ */ c(o, { children: [
		u ? /* @__PURE__ */ s("span", {
			className: a.left,
			children: u
		}) : null,
		d(e) ? /* @__PURE__ */ s("span", {
			className: a.text,
			children: e
		}) : null,
		p ? /* @__PURE__ */ s("span", {
			className: a.right,
			children: p
		}) : null
	] }), w = i(h, _);
	if (w) {
		let t = C(w.props.children);
		if (m) {
			let r = typeof w.type == "string" ? {
				href: void 0,
				role: "link"
			} : void 0;
			return /* @__PURE__ */ s(n.Root, {
				ref: x,
				className: S,
				"aria-disabled": "true",
				tabIndex: -1,
				...b,
				onClick: f,
				children: e(w, r, t)
			});
		}
		let r = {
			...v === void 0 ? null : { href: v },
			...y ? { onClick: y } : null
		};
		return /* @__PURE__ */ s(n.Root, {
			ref: x,
			className: S,
			...r,
			...b,
			children: e(w, void 0, t)
		});
	}
	return /* @__PURE__ */ s("a", {
		ref: x,
		className: S,
		href: m ? void 0 : v,
		role: m ? "link" : void 0,
		"aria-disabled": m || void 0,
		onClick: m ? void 0 : y,
		...b,
		children: C(_)
	});
});
export { p as Link, u as linkSizes, l as linkVariants };

//# sourceMappingURL=Link.js.map