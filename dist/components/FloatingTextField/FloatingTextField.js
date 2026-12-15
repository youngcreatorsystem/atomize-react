"use client";
import { forwardRef as e } from "react";
import t from "clsx";
import { FloatingInput as n, floatingInputSizes as r, floatingInputSurfaces as i } from "../FloatingInput/FloatingInput.js";
import { FieldFrame as a, useFieldWiring as o } from "../TextField/fieldFrame.js";
import s from "./FloatingTextField.module.css.js";
import { jsx as c } from "react/jsx-runtime";
// src/components/FloatingTextField/FloatingTextField.tsx
var l = r, u = i, d = e(function({ hint: e, hintSupportText: r, hintIcon: i, hintSize: l, error: u, className: d, style: f, id: p, invalid: m = !1, disabled: h = !1, "aria-describedby": g, "aria-errormessage": _, ...v }, y) {
	let b = o({
		id: p,
		hint: e,
		hintSupportText: r,
		error: u,
		describedBy: g,
		errorMessage: _
	});
	return /* @__PURE__ */ c(a, {
		wiring: b,
		hint: e,
		hintSupportText: r,
		hintIcon: i,
		hintSize: l,
		error: u,
		disabled: h,
		className: t(s.root, d),
		style: f,
		hintClassName: s.hint,
		children: /* @__PURE__ */ c(n, {
			ref: y,
			id: b.controlId,
			invalid: m || b.hasError,
			disabled: h,
			"aria-describedby": b.describedBy,
			"aria-errormessage": b.errorMessage,
			...v
		})
	});
});
export { d as FloatingTextField, l as floatingTextFieldSizes, u as floatingTextFieldSurfaces };

//# sourceMappingURL=FloatingTextField.js.map