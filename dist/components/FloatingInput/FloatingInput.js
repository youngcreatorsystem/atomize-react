"use client";
import { cloneElement as e, forwardRef as t, useId as n } from "react";
import r from "clsx";
import { Button as i } from "../Button/Button.js";
import { useFieldBox as a } from "../Input/useFieldBox.js";
import { getElementOfType as o } from "../../utils/lazyChildren.js";
import s from "./FloatingInput.module.css.js";
import { Fragment as c, jsx as l, jsxs as u } from "react/jsx-runtime";
// src/components/FloatingInput/FloatingInput.tsx
var d = ["md", "lg"], f = ["default", "dark"], p = (e) => e != null && e !== !1 && e !== "";
function m(t, n) {
	let r = o(t, i);
	return r ? e(r, {
		variant: r.props.variant ?? "tertiary",
		size: r.props.size ?? n
	}) : t;
}
var h = t(function({ label: e, labelSupportText: t, size: i = "md", surface: o = "default", invalid: d = !1, leftIcon: f, rightIcon: h, imageSrc: g, secondaryText: _, button: v, onValueChange: y, htmlSize: b, className: x, id: S, type: C, placeholder: w, onChange: T, ...E }, D) {
	let { setControlRef: O, handleBoxMouseDown: k } = a(D), A = n(), j = S ?? A, M = !!g || p(f), N = p(_), P = p(v);
	return /* @__PURE__ */ u("div", {
		className: r(s.root, s[i], o === "dark" && s.dark, P && s.withButton, x),
		onMouseDown: k,
		children: [
			M ? /* @__PURE__ */ u("span", {
				className: s.left,
				children: [g ? /* @__PURE__ */ l("img", {
					className: s.image,
					src: g,
					alt: ""
				}) : null, f]
			}) : null,
			/* @__PURE__ */ u("span", {
				className: s.text,
				children: [/* @__PURE__ */ u("label", {
					className: s.label,
					htmlFor: j,
					children: [/* @__PURE__ */ l("span", {
						className: s.labelText,
						children: e
					}), p(t) ? /* @__PURE__ */ u(c, { children: [" ", /* @__PURE__ */ l("span", {
						className: s.labelSupport,
						children: t
					})] }) : null]
				}), /* @__PURE__ */ u("span", {
					className: r(s.wrap, N && s.withSecondary),
					children: [/* @__PURE__ */ l("input", {
						ref: O,
						id: j,
						type: C ?? "text",
						size: b,
						placeholder: w || " ",
						"aria-invalid": d || void 0,
						className: s.control,
						onChange: (e) => {
							T?.(e), y?.(e.currentTarget.value);
						},
						...E
					}), N ? /* @__PURE__ */ l("span", {
						className: s.secondaryText,
						children: _
					}) : null]
				})]
			}),
			p(h) ? /* @__PURE__ */ l("span", {
				className: s.right,
				children: h
			}) : null,
			P ? /* @__PURE__ */ l("span", {
				className: s.button,
				children: m(v, i)
			}) : null
		]
	});
});
export { h as FloatingInput, d as floatingInputSizes, f as floatingInputSurfaces };

//# sourceMappingURL=FloatingInput.js.map