"use client";
import { cloneElement as e, forwardRef as t } from "react";
import n from "clsx";
import { Button as r, buttonSizes as i, buttonVariants as a } from "../Button/Button.js";
import { getSlotChild as o } from "../../utils/lazyChildren.js";
import s from "../Button/Button.module.css.js";
import { jsx as c } from "react/jsx-runtime";
// src/components/IconButton/IconButton.tsx
var l = a, u = i, d = t(function({ variant: t = "primary", size: i = "md", asChild: a = !1, className: l, children: u, ...d }, f) {
	let p = n(s.iconOnly, l), m = o(a, u);
	return m ? /* @__PURE__ */ c(r, {
		ref: f,
		variant: t,
		size: i,
		asChild: !0,
		className: p,
		leftIcon: m.props.children,
		...d,
		children: e(m, void 0, null)
	}) : /* @__PURE__ */ c(r, {
		ref: f,
		variant: t,
		size: i,
		className: p,
		leftIcon: u,
		...d
	});
});
export { d as IconButton, u as iconButtonSizes, l as iconButtonVariants };

//# sourceMappingURL=IconButton.js.map