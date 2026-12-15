"use client";
import { forwardRef as e } from "react";
import t from "clsx";
import n from "./Tag.module.css.js";
import { Fragment as r, jsx as i, jsxs as a } from "react/jsx-runtime";
// src/components/Tag/Tag.tsx
var o = [
	"primary",
	"primary-light",
	"secondary",
	"tertiary",
	"neutral",
	"info",
	"success",
	"warning",
	"danger"
], s = [
	"xs",
	"sm",
	"md"
], c = ["sm", "md"], l = {
	primary: n.primary,
	"primary-light": n.primaryLight,
	secondary: n.secondary,
	tertiary: n.tertiary,
	neutral: n.neutral,
	info: n.info,
	success: n.success,
	warning: n.warning,
	danger: n.danger
}, u = (e) => e != null && e !== !1, d = e(function({ variant: e = "primary", size: o = "md", secondaryText: s, leftIcon: c, rightIcon: d, imageSrc: f, avatar: p, disabled: m = !1, className: h, children: g, ..._ }, v) {
	let y = u(p), b = y && o === "xs" ? "sm" : o, x = !y && (!!f || u(c));
	return /* @__PURE__ */ a("span", {
		ref: v,
		className: t(n.root, n[b], l[e], y && n.withAvatar, h),
		"data-disabled": m ? "" : void 0,
		..._,
		children: [
			y ? /* @__PURE__ */ i("span", {
				className: n.avatar,
				children: p
			}) : null,
			x ? /* @__PURE__ */ a("span", {
				className: n.left,
				children: [f ? /* @__PURE__ */ i("img", {
					className: n.image,
					src: f,
					alt: ""
				}) : null, c]
			}) : null,
			u(g) || u(s) ? /* @__PURE__ */ a("span", {
				className: n.text,
				children: [u(g) ? /* @__PURE__ */ i("span", {
					className: n.primaryText,
					children: g
				}) : null, u(s) ? /* @__PURE__ */ a(r, { children: [" ", /* @__PURE__ */ i("span", {
					className: n.secondaryText,
					children: s
				})] }) : null]
			}) : null,
			u(d) ? /* @__PURE__ */ i("span", {
				className: n.right,
				children: d
			}) : null
		]
	});
});
export { d as Tag, c as tagAvatarSizes, s as tagSizes, o as tagVariants };

//# sourceMappingURL=Tag.js.map