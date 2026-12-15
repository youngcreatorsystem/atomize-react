"use client";
import { forwardRef as e } from "react";
import { LabelFieldFrame as t, labelFieldDirections as n, labelFieldSizes as r, useLabelField as i } from "../CheckboxField/labelField.js";
import { Toggle as a } from "../Toggle/Toggle.js";
import { jsx as o } from "react/jsx-runtime";
// src/components/ToggleField/ToggleField.tsx
var s = r, c = n, l = e(function({ label: e, description: n, size: r = "md", direction: s = "left", className: c, style: l, id: u, disabled: d = !1, "aria-describedby": f, ...p }, m) {
	let { controlId: h, labelId: g, descriptionId: _, describedBy: v } = i(u, n, f);
	return /* @__PURE__ */ o(t, {
		size: r,
		direction: s,
		disabled: d,
		controlId: h,
		labelId: g,
		descriptionId: _,
		label: e,
		description: n,
		className: c,
		style: l,
		children: /* @__PURE__ */ o(a, {
			ref: m,
			id: h,
			size: r,
			disabled: d,
			"aria-labelledby": g,
			"aria-describedby": v,
			...p
		})
	});
});
export { l as ToggleField, c as toggleFieldDirections, s as toggleFieldSizes };

//# sourceMappingURL=ToggleField.js.map