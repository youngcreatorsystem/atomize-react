"use client";
import { forwardRef as e, useId as t, useMemo as n } from "react";
import { RadioGroupContext as r } from "./RadioGroupContext.js";
import { jsx as i } from "react/jsx-runtime";
// src/components/Radio/RadioGroup.tsx
var a = e(function({ value: e, defaultValue: a, onValueChange: o, name: s, disabled: c = !1, required: l = !1, size: u, children: d, ...f }, p) {
	let m = t(), h = s ?? m, g = n(() => ({
		name: h,
		value: e,
		defaultValue: a,
		onValueChange: o,
		disabled: c,
		required: l,
		size: u
	}), [
		h,
		e,
		a,
		o,
		c,
		l,
		u
	]);
	return /* @__PURE__ */ i("div", {
		ref: p,
		role: "radiogroup",
		"aria-required": l || void 0,
		...f,
		children: /* @__PURE__ */ i(r.Provider, {
			value: g,
			children: d
		})
	});
});
export { a as RadioGroup };

//# sourceMappingURL=RadioGroup.js.map