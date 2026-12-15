"use client";
import { forwardRef as e, useId as t } from "react";
import n from "clsx";
import { useFieldBox as r } from "../Input/useFieldBox.js";
import { floatingInputSizes as i, floatingInputSurfaces as a } from "./FloatingInput.js";
import o from "./FloatingInput.module.css.js";
import { jsx as s, jsxs as c } from "react/jsx-runtime";
// src/components/FloatingInput/FloatingTextarea.tsx
var l = i, u = a, d = e(function({ label: e, size: i = "md", surface: a = "default", invalid: l = !1, onValueChange: u, className: d, id: f, placeholder: p, onChange: m, ...h }, g) {
	let { setControlRef: _, handleBoxMouseDown: v } = r(g), y = t(), b = f ?? y;
	return /* @__PURE__ */ s("div", {
		className: n(o.root, o.multiline, o[i], a === "dark" && o.dark, d),
		onMouseDown: v,
		children: /* @__PURE__ */ c("span", {
			className: o.text,
			children: [/* @__PURE__ */ s("label", {
				className: o.label,
				htmlFor: b,
				children: /* @__PURE__ */ s("span", {
					className: o.labelText,
					children: e
				})
			}), /* @__PURE__ */ s("span", {
				className: o.wrap,
				children: /* @__PURE__ */ s("textarea", {
					ref: _,
					id: b,
					placeholder: p || " ",
					"aria-invalid": l || void 0,
					className: o.control,
					onChange: (e) => {
						m?.(e), u?.(e.currentTarget.value);
					},
					...h
				})
			})]
		})
	});
});
export { d as FloatingTextarea, l as floatingTextareaSizes, u as floatingTextareaSurfaces };

//# sourceMappingURL=FloatingTextarea.js.map