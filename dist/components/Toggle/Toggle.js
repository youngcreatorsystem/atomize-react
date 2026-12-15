"use client";
import { forwardRef as e } from "react";
import t from "clsx";
import n from "./Toggle.module.css.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
// src/components/Toggle/Toggle.tsx
var a = [
	"sm",
	"md",
	"lg",
	"mobile"
], o = "M8.738 1.608L3.883 6.724C3.715 6.901 3.487 7 3.25 7C3.012 7 2.785 6.901 2.618 6.724L0.261 4.238C-0.087 3.869 -0.087 3.273 0.262 2.905C0.613 2.538 1.178 2.539 1.527 2.906L3.251 4.725L7.473 0.276C7.822 -0.092 8.389 -0.092 8.738 0.276C9.087 0.644 9.087 1.24 8.738 1.608Z", s = e(function({ size: e = "md", onChange: a, onCheckedChange: s, className: c, style: l, ...u }, d) {
	return /* @__PURE__ */ i("span", {
		className: t(n.root, n[e], c),
		style: l,
		children: [/* @__PURE__ */ r("input", {
			ref: d,
			type: "checkbox",
			role: "switch",
			className: n.input,
			onChange: (e) => {
				a?.(e), s?.(e.currentTarget.checked);
			},
			...u
		}), /* @__PURE__ */ r("span", {
			className: n.base,
			"aria-hidden": "true",
			children: /* @__PURE__ */ r("span", {
				className: n.track,
				children: /* @__PURE__ */ i("span", {
					className: n.thumb,
					children: [/* @__PURE__ */ r("svg", {
						className: n.check,
						viewBox: "0 0 9 7",
						preserveAspectRatio: "none",
						focusable: "false",
						children: /* @__PURE__ */ r("path", { d: o })
					}), /* @__PURE__ */ r("span", { className: n.dash })]
				})
			})
		})]
	});
});
export { s as Toggle, a as toggleSizes };

//# sourceMappingURL=Toggle.js.map