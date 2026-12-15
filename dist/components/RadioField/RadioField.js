"use client";
import { forwardRef as e, useContext as t } from "react";
import { LabelFieldFrame as n, labelFieldDirections as r, labelFieldSizes as i, useLabelField as a } from "../CheckboxField/labelField.js";
import { Radio as o } from "../Radio/Radio.js";
import { RadioGroupContext as s } from "../Radio/RadioGroupContext.js";
import { jsx as c } from "react/jsx-runtime";
// src/components/RadioField/RadioField.tsx
var l = i, u = r, d = e(function({ label: e, description: r, size: i, direction: l = "left", className: u, style: d, id: f, disabled: p = !1, "aria-describedby": m, ...h }, g) {
	let _ = t(s), v = i ?? _?.size ?? "md", { controlId: y, labelId: b, descriptionId: x, describedBy: S } = a(f, r, m);
	return /* @__PURE__ */ c(n, {
		size: v,
		direction: l,
		disabled: p || !!_?.disabled,
		controlId: y,
		labelId: b,
		descriptionId: x,
		label: e,
		description: r,
		className: u,
		style: d,
		children: /* @__PURE__ */ c(o, {
			ref: g,
			id: y,
			size: v,
			disabled: p,
			"aria-labelledby": b,
			"aria-describedby": S,
			...h
		})
	});
});
export { d as RadioField, u as radioFieldDirections, l as radioFieldSizes };

//# sourceMappingURL=RadioField.js.map