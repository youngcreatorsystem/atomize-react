"use client";
import { cloneElement as e, forwardRef as t, isValidElement as n } from "react";
import r from "clsx";
import { Button as i, buttonSizes as a, buttonVariants as o } from "../Button/Button.js";
import s from "../Button/Button.module.css.js";
import { jsx as c } from "react/jsx-runtime";
// src/components/IconButton/IconButton.tsx
var l = o, u = a, d = t(function({ variant: t = "primary", size: a = "md", asChild: o = !1, className: l, children: u, ...d }, f) {
	let p = r(s.iconOnly, l);
	if (o && n(u)) {
		let n = u;
		return /* @__PURE__ */ c(i, {
			ref: f,
			variant: t,
			size: a,
			asChild: !0,
			className: p,
			leftIcon: n.props.children,
			...d,
			children: e(n, void 0, null)
		});
	}
	return /* @__PURE__ */ c(i, {
		ref: f,
		variant: t,
		size: a,
		className: p,
		leftIcon: u,
		...d
	});
});
export { d as IconButton, u as iconButtonSizes, l as iconButtonVariants };

//# sourceMappingURL=IconButton.js.map