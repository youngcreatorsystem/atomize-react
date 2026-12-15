"use client";
import { forwardRef as e } from "react";
import { Checkbox as t } from "../Checkbox/Checkbox.js";
import { LabelFieldFrame as n, labelFieldDirections as r, labelFieldSizes as i, useLabelField as a } from "./labelField.js";
import { jsx as o } from "react/jsx-runtime";
// src/components/CheckboxField/CheckboxField.tsx
var s = i, c = r, l = e(function({ label: e, description: r, size: i = "md", direction: s = "left", className: c, style: l, id: u, disabled: d = !1, "aria-describedby": f, ...p }, m) {
	let { controlId: h, labelId: g, descriptionId: _, describedBy: v } = a(u, r, f);
	return /* @__PURE__ */ o(n, {
		size: i,
		direction: s,
		disabled: d,
		controlId: h,
		labelId: g,
		descriptionId: _,
		label: e,
		description: r,
		className: c,
		style: l,
		children: /* @__PURE__ */ o(t, {
			ref: m,
			id: h,
			size: i,
			disabled: d,
			"aria-labelledby": g,
			"aria-describedby": v,
			...p
		})
	});
});
export { l as CheckboxField, c as checkboxFieldDirections, s as checkboxFieldSizes };

//# sourceMappingURL=CheckboxField.js.map