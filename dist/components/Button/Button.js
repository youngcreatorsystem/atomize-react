"use client";
import { cloneElement as e, forwardRef as t } from "react";
import { Slot as n } from "radix-ui";
import r from "clsx";
import { getSlotChild as i } from "../../utils/lazyChildren.js";
import a from "./Button.module.css.js";
import { Fragment as o, jsx as s, jsxs as c } from "react/jsx-runtime";
// src/components/Button/Button.tsx
var l = [
	"primary",
	"primary-light",
	"secondary",
	"tertiary",
	"quaternary",
	"neutral",
	"flat",
	"primary-flat"
], u = [
	"xs",
	"sm",
	"md",
	"lg",
	"xl"
], d = [
	"default",
	"success",
	"danger"
], f = [
	"primary",
	"primary-light",
	"secondary",
	"tertiary",
	"quaternary"
], p = {
	primary: a.primary,
	"primary-light": a.primaryLight,
	secondary: a.secondary,
	tertiary: a.tertiary,
	quaternary: a.quaternary,
	neutral: a.neutral,
	flat: a.flat,
	"primary-flat": a.primaryFlat
}, m = t(function({ variant: t = "primary", tone: l = "default", size: u = "md", secondaryText: d, leftIcon: m, rightIcon: h, imageSrc: g, fullWidth: _ = !1, asChild: v = !1, className: y, children: b, type: x, disabled: S, ...C }, w) {
	let T = !!g || !!m, E = l !== "default" && f.includes(t), D = r(a.root, a[u], p[t], E && [a.toned, a[l]], _ && a.fullWidth, y), O = (e) => /* @__PURE__ */ c(o, { children: [
		T ? /* @__PURE__ */ c("span", {
			className: a.left,
			children: [g ? /* @__PURE__ */ s("img", {
				className: a.image,
				src: g,
				alt: ""
			}) : null, m]
		}) : null,
		e != null && e !== !1 ? /* @__PURE__ */ c("span", {
			className: a.text,
			children: [/* @__PURE__ */ s("span", {
				className: a.primaryText,
				children: e
			}), d ? /* @__PURE__ */ c(o, { children: [" ", /* @__PURE__ */ s("span", {
				className: a.secondaryText,
				children: d
			})] }) : null]
		}) : null,
		h ? /* @__PURE__ */ s("span", {
			className: a.right,
			children: h
		}) : null
	] }), k = i(v, b);
	return k ? /* @__PURE__ */ s(n.Root, {
		ref: w,
		className: D,
		"aria-disabled": S || void 0,
		...C,
		children: e(k, void 0, O(k.props.children))
	}) : /* @__PURE__ */ s("button", {
		ref: w,
		type: x ?? "button",
		className: D,
		disabled: S,
		...C,
		children: O(b)
	});
});
export { m as Button, u as buttonSizes, f as buttonTonedVariants, d as buttonTones, l as buttonVariants };

//# sourceMappingURL=Button.js.map