"use client";
import { useState as e } from "react";
import { Input as t } from "../Input/Input.js";
import { formatDateField as n, parseDateField as r } from "./dates.js";
import { jsx as i } from "react/jsx-runtime";
// src/components/DatePicker/DateField.tsx
function a({ value: a, order: o, label: s, placeholder: c, rightIcon: l, className: u, onCommit: d }) {
	let [f, p] = e(null), m = () => {
		if (f === null) return;
		if (p(null), f.trim() === "") {
			a && d(null);
			return;
		}
		let e = r(f, o);
		e && d(e);
	};
	return /* @__PURE__ */ i(t, {
		size: "md",
		surface: "dark",
		className: u,
		"aria-label": s,
		placeholder: c,
		autoComplete: "off",
		rightIcon: l,
		value: f ?? (a ? n(a, o) : ""),
		onValueChange: p,
		onBlur: m,
		onKeyDown: (e) => {
			e.key === "Enter" && (e.preventDefault(), m());
		}
	});
}
export { a as DateField };

//# sourceMappingURL=DateField.js.map