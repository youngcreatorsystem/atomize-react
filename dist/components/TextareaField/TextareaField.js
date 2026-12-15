"use client";
import { forwardRef as e } from "react";
import { Textarea as t, textareaSizes as n, textareaSurfaces as r } from "../Textarea/Textarea.js";
import { FieldFrame as i, useFieldWiring as a } from "../TextField/fieldFrame.js";
import { jsx as o } from "react/jsx-runtime";
// src/components/TextareaField/TextareaField.tsx
var s = n, c = r, l = e(function({ label: e, labelSupportText: n, labelIcon: r, labelSize: s, hint: c, hintSupportText: l, hintIcon: u, hintSize: d, error: f, className: p, style: m, id: h, invalid: g = !1, disabled: _ = !1, "aria-describedby": v, "aria-errormessage": y, ...b }, x) {
	let S = a({
		id: h,
		hint: c,
		hintSupportText: l,
		error: f,
		describedBy: v,
		errorMessage: y
	});
	return /* @__PURE__ */ o(i, {
		wiring: S,
		label: e,
		labelSupportText: n,
		labelIcon: r,
		labelSize: s,
		hint: c,
		hintSupportText: l,
		hintIcon: u,
		hintSize: d,
		error: f,
		disabled: _,
		className: p,
		style: m,
		children: /* @__PURE__ */ o(t, {
			ref: x,
			id: S.controlId,
			invalid: g || S.hasError,
			disabled: _,
			"aria-describedby": S.describedBy,
			"aria-errormessage": S.errorMessage,
			...b
		})
	});
});
export { l as TextareaField, s as textareaFieldSizes, c as textareaFieldSurfaces };

//# sourceMappingURL=TextareaField.js.map