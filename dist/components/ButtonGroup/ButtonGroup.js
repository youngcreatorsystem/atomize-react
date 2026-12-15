"use client";
import { cloneElement as e, forwardRef as t, isValidElement as n } from "react";
import r from "clsx";
import { buttonSizes as i } from "../Button/Button.js";
import a from "./ButtonGroup.module.css.js";
import { flattenChildren as o } from "./flattenChildren.js";
import { jsx as s } from "react/jsx-runtime";
// src/components/ButtonGroup/ButtonGroup.tsx
var c = ["combined", "spaced-out"], l = i, u = {
	combined: a.combined,
	"spaced-out": a.spacedOut
}, d = t(function({ variant: t = "combined", size: i = "md", className: c, children: l, ...d }, f) {
	let p = !!(d["aria-label"] ?? d["aria-labelledby"]);
	return /* @__PURE__ */ s("div", {
		ref: f,
		role: p ? "group" : void 0,
		className: r(a.root, a[i], u[t], c),
		...d,
		children: o(l).map((t) => n(t) ? e(t, {
			size: i,
			variant: t.props.variant ?? "tertiary"
		}) : t)
	});
});
export { d as ButtonGroup, l as buttonGroupSizes, c as buttonGroupVariants };

//# sourceMappingURL=ButtonGroup.js.map