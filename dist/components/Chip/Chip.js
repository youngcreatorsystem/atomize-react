"use client";
import { forwardRef as e, useId as t, useState as n } from "react";
import r from "clsx";
import { IconCross as i } from "../../icons/generated/icons.js";
import a from "./Chip.module.css.js";
import { Fragment as o, jsx as s, jsxs as c } from "react/jsx-runtime";
// src/components/Chip/Chip.tsx
var l = [
	"xs",
	"sm",
	"md",
	"lg"
], u = (e) => e != null && e !== !1, d = e(function({ size: e = "md", selected: l, defaultSelected: d = !1, onSelectedChange: f, secondaryText: p, leftIcon: m, rightIcon: h, imageSrc: g, avatar: _, dragging: v = !1, onRemove: y, removeLabel: b = "Remove", className: x, style: S, children: C, id: w, type: T, disabled: E = !1, onClick: D, ...O }, k) {
	let [A, j] = n(d), M = l !== void 0, N = M ? l : A, P = t(), F = (e) => {
		D?.(e), e.defaultPrevented || (M || j(!N), f?.(!N));
	}, I = u(_), L = !I && (!!g || u(m)), R = y !== void 0, z = r(a.root, a[e], I && a.withAvatar, x), B = {
		"data-selected": N ? "" : void 0,
		"data-disabled": E ? "" : void 0,
		"data-dragging": v ? "" : void 0
	}, V = /* @__PURE__ */ c(o, { children: [
		I ? /* @__PURE__ */ s("span", {
			className: a.avatar,
			children: _
		}) : null,
		L ? /* @__PURE__ */ c("span", {
			className: a.left,
			children: [g ? /* @__PURE__ */ s("img", {
				className: a.image,
				src: g,
				alt: ""
			}) : null, m]
		}) : null,
		u(C) || u(p) ? /* @__PURE__ */ c("span", {
			className: a.text,
			children: [u(C) ? /* @__PURE__ */ s("span", {
				className: a.primaryText,
				children: C
			}) : null, u(p) ? /* @__PURE__ */ c(o, { children: [" ", /* @__PURE__ */ s("span", {
				className: a.secondaryText,
				children: p
			})] }) : null]
		}) : null
	] });
	if (!R) return /* @__PURE__ */ c("button", {
		ref: k,
		id: w,
		type: T ?? "button",
		className: z,
		style: S,
		disabled: E,
		...B,
		...O,
		"aria-pressed": N,
		onClick: F,
		children: [V, u(h) ? /* @__PURE__ */ s("span", {
			className: a.right,
			children: h
		}) : null]
	});
	let H = w ?? `${P}-toggle`, U = `${P}-remove`;
	return /* @__PURE__ */ c("span", {
		className: z,
		style: S,
		...B,
		children: [/* @__PURE__ */ s("button", {
			ref: k,
			id: H,
			type: T ?? "button",
			className: a.toggle,
			disabled: E,
			...O,
			"aria-pressed": N,
			onClick: F,
			children: V
		}), /* @__PURE__ */ c("span", {
			className: a.right,
			children: [h, /* @__PURE__ */ s("button", {
				id: U,
				type: "button",
				className: a.remove,
				disabled: E,
				"aria-label": b,
				"aria-labelledby": `${U} ${H}`,
				onClick: y,
				children: /* @__PURE__ */ s(i, {})
			})]
		})]
	});
});
export { d as Chip, l as chipSizes };

//# sourceMappingURL=Chip.js.map