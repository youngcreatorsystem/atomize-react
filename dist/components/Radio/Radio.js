"use client";
import { forwardRef as e, useContext as t } from "react";
import n from "clsx";
import { RadioGroupContext as r } from "./RadioGroupContext.js";
import i from "./Radio.module.css.js";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
// src/components/Radio/Radio.tsx
var s = ["sm", "md"], c = e(function({ size: e, value: s, checked: c, defaultChecked: l, disabled: u, name: d, required: f, onChange: p, className: m, style: h, ...g }, _) {
	let v = t(r), y = (e) => {
		p?.(e), e.currentTarget.checked && v?.onValueChange?.(e.currentTarget.value);
	}, b = v ? v.value === void 0 ? { defaultChecked: s !== void 0 && v.defaultValue === s } : { checked: s !== void 0 && v.value === s } : {
		checked: c,
		defaultChecked: l
	};
	return /* @__PURE__ */ o("span", {
		className: n(i.root, i[e ?? v?.size ?? "md"], m),
		style: h,
		children: [/* @__PURE__ */ a("input", {
			ref: _,
			type: "radio",
			className: i.input,
			name: v ? v.name : d,
			value: s,
			required: v ? v.required : f,
			disabled: v?.disabled || u,
			onChange: y,
			...b,
			...g
		}), /* @__PURE__ */ a("span", {
			className: i.box,
			"aria-hidden": "true",
			children: /* @__PURE__ */ a("span", { className: i.dot })
		})]
	});
});
export { c as Radio, s as radioSizes };

//# sourceMappingURL=Radio.js.map