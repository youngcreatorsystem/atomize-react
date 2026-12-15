"use client";
import { useId as e } from "react";
import t from "clsx";
import n from "./labelField.module.css.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
// src/components/CheckboxField/labelField.tsx
var a = ["sm", "md"], o = ["left", "right"], s = (e) => e != null && e !== !1 && e !== "", c = (...e) => e.filter(Boolean).join(" ") || void 0;
function l(t, n, r) {
	let i = e(), a = s(n) ? `${i}-description` : void 0;
	return {
		controlId: t ?? `${i}-control`,
		labelId: `${i}-label`,
		descriptionId: a,
		describedBy: c(r, a)
	};
}
function u({ size: e, direction: a, disabled: o, controlId: s, labelId: c, descriptionId: l, label: u, description: d, className: f, style: p, children: m }) {
	return /* @__PURE__ */ i("label", {
		htmlFor: s,
		className: t(n.root, n[e], a === "right" && n.right, f),
		style: p,
		"data-disabled": o ? "" : void 0,
		children: [m, /* @__PURE__ */ i("span", {
			className: n.text,
			children: [/* @__PURE__ */ r("span", {
				id: c,
				className: n.label,
				children: u
			}), l ? /* @__PURE__ */ r("span", {
				id: l,
				className: n.description,
				children: d
			}) : null]
		})]
	});
}
export { u as LabelFieldFrame, o as labelFieldDirections, a as labelFieldSizes, l as useLabelField };

//# sourceMappingURL=labelField.js.map