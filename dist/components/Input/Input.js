"use client";
import { cloneElement as e, forwardRef as t } from "react";
import n from "clsx";
import { Button as r } from "../Button/Button.js";
import i from "./field.module.css.js";
import { getElementOfType as a } from "../../utils/lazyChildren.js";
import o from "./Input.module.css.js";
import { useFieldBox as s } from "./useFieldBox.js";
import { jsx as c, jsxs as l } from "react/jsx-runtime";
// src/components/Input/Input.tsx
var u = [
	"xs",
	"sm",
	"md",
	"lg",
	"xl"
], d = ["default", "dark"], f = {
	xs: "xs",
	sm: "xs",
	md: "sm",
	lg: "md",
	xl: "lg"
}, p = (e) => e != null && e !== !1 && e !== "";
function m(t, n) {
	let i = a(t, r);
	return i ? e(i, {
		variant: i.props.variant ?? "tertiary",
		size: i.props.size ?? f[n]
	}) : t;
}
var h = t(function({ size: e = "md", surface: t = "default", invalid: r = !1, leftIcon: a, rightIcon: u, imageSrc: d, secondaryText: f, button: h, onValueChange: g, htmlSize: _, className: v, type: y, placeholder: b, onChange: x, ...S }, C) {
	let { setControlRef: w, handleBoxMouseDown: T } = s(C), E = !!d || p(a), D = p(f), O = p(h);
	return /* @__PURE__ */ l("div", {
		className: n(i.box, i[e], t === "dark" && i.dark, o.root, o[e], O && o.withButton, v),
		onMouseDown: T,
		children: [
			E ? /* @__PURE__ */ l("span", {
				className: o.left,
				children: [d ? /* @__PURE__ */ c("img", {
					className: o.image,
					src: d,
					alt: ""
				}) : null, a]
			}) : null,
			/* @__PURE__ */ l("span", {
				className: n(o.text, D && o.withSecondary),
				children: [/* @__PURE__ */ c("input", {
					ref: w,
					type: y ?? "text",
					size: _,
					placeholder: b || " ",
					"aria-invalid": r || void 0,
					className: n(i.control, o.control),
					onChange: (e) => {
						x?.(e), g?.(e.currentTarget.value);
					},
					...S
				}), D ? /* @__PURE__ */ c("span", {
					className: o.secondaryText,
					children: f
				}) : null]
			}),
			p(u) ? /* @__PURE__ */ c("span", {
				className: o.right,
				children: u
			}) : null,
			O ? /* @__PURE__ */ c("span", {
				className: o.button,
				children: m(h, e)
			}) : null
		]
	});
});
export { h as Input, f as inputButtonSizes, u as inputSizes, d as inputSurfaces };

//# sourceMappingURL=Input.js.map