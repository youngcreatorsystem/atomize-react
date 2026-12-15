"use client";
import { forwardRef as e } from "react";
import t from "clsx";
import { inputSizes as n, inputSurfaces as r } from "../Input/Input.js";
import i from "../Input/field.module.css.js";
import { useFieldBox as a } from "../Input/useFieldBox.js";
import o from "./Textarea.module.css.js";
import { jsx as s } from "react/jsx-runtime";
// src/components/Textarea/Textarea.tsx
var c = n, l = r, u = e(function({ size: e = "md", surface: n = "default", invalid: r = !1, onValueChange: c, className: l, placeholder: u, onChange: d, ...f }, p) {
	let { setControlRef: m, handleBoxMouseDown: h } = a(p);
	return /* @__PURE__ */ s("div", {
		className: t(i.box, i[e], n === "dark" && i.dark, o.root, o[e], l),
		onMouseDown: h,
		children: /* @__PURE__ */ s("textarea", {
			ref: m,
			placeholder: u || " ",
			"aria-invalid": r || void 0,
			className: t(i.control, o.control),
			onChange: (e) => {
				d?.(e), c?.(e.currentTarget.value);
			},
			...f
		})
	});
});
export { u as Textarea, c as textareaSizes, l as textareaSurfaces };

//# sourceMappingURL=Textarea.js.map