"use client";
import { forwardRef as e } from "react";
import { RadioGroup as t } from "radix-ui";
import n from "clsx";
import r from "./Switcher.module.css.js";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
// src/components/Switcher/Switcher.tsx
var o = ["default", "secondary"], s = [
	"xs",
	"sm",
	"md",
	"lg",
	"xl"
], c = [
	"active-primary",
	"active-primary-light",
	"active-secondary",
	"active",
	"active-neutral"
], l = {
	"active-primary": r.activePrimary,
	"active-primary-light": r.activePrimaryLight,
	"active-secondary": r.activeSecondary,
	active: r.active,
	"active-neutral": r.activeNeutral
}, u = {
	default: "active",
	secondary: "active-primary-light"
}, d = (e) => e != null && e !== !1, f = e(function({ variant: e = "default", size: a = "md", activeVariant: o, className: s, children: c, ...d }, f) {
	return /* @__PURE__ */ i(t.Root, {
		ref: f,
		className: n(r.root, r[e], r[a], l[o ?? u[e]], s),
		...d,
		children: c
	});
}), p = e(function({ value: e, secondaryText: o, leftIcon: s, rightIcon: c, imageSrc: l, className: u, children: f, ...p }, m) {
	let h = !!l || d(s), g = d(f), _ = d(o);
	return /* @__PURE__ */ a(t.Item, {
		ref: m,
		value: e,
		className: n(r.item, u),
		...p,
		children: [
			h ? /* @__PURE__ */ a("span", {
				className: r.left,
				children: [l ? /* @__PURE__ */ i("img", {
					className: r.image,
					src: l,
					alt: ""
				}) : null, s]
			}) : null,
			g || _ ? /* @__PURE__ */ a("span", {
				className: r.text,
				children: [
					g ? /* @__PURE__ */ i("span", {
						className: r.primaryText,
						children: f
					}) : null,
					g && _ ? " " : null,
					_ ? /* @__PURE__ */ i("span", {
						className: r.secondaryText,
						children: o
					}) : null
				]
			}) : null,
			d(c) ? /* @__PURE__ */ i("span", {
				className: r.right,
				children: c
			}) : null
		]
	});
}), m = Object.assign(f, { Item: p });
export { m as Switcher, p as SwitcherItem, c as switcherActiveVariants, s as switcherSizes, o as switcherVariants };

//# sourceMappingURL=Switcher.js.map