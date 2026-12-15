"use client";
import { forwardRef as e } from "react";
import t from "clsx";
import n from "./DigitInput.module.css.js";
import { jsx as r } from "react/jsx-runtime";
// src/components/DigitInput/DigitInput.tsx
var i = ["md", "lg"], a = ["default", "dark"], o = e(function({ size: e = "md", surface: i = "default", invalid: a = !1, onValueChange: o, className: s, type: c, inputMode: l = "numeric", pattern: u = "[0-9]*", maxLength: d = 1, placeholder: f = "-", onChange: p, ...m }, h) {
	return /* @__PURE__ */ r("input", {
		ref: h,
		type: c ?? "text",
		inputMode: l,
		pattern: u,
		maxLength: d,
		placeholder: f || " ",
		"aria-invalid": a || void 0,
		className: t(n.root, n[e], i === "dark" && n.dark, s),
		onChange: (e) => {
			p?.(e), o?.(e.currentTarget.value);
		},
		...m
	});
});
export { o as DigitInput, i as digitInputSizes, a as digitInputSurfaces };

//# sourceMappingURL=DigitInput.js.map