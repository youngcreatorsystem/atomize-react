"use client";
import { cloneElement as e, forwardRef as t, isValidElement as n } from "react";
import r from "clsx";
import { Button as i } from "../Button/Button.js";
import { flattenChildren as a } from "../ButtonGroup/flattenChildren.js";
import o from "./AvatarGroup.module.css.js";
import { jsxs as s } from "react/jsx-runtime";
// src/components/AvatarGroup/AvatarGroup.tsx
var c = [
	"xs",
	"sm",
	"md",
	"lg",
	"xl"
], l = {
	xs: "xxs",
	sm: "sm",
	md: "md",
	lg: "lg",
	xl: "xl"
}, u = t(function({ size: t = "md", max: c, total: u, moreProps: d, className: f, children: p, ...m }, h) {
	let g = a(p), _ = c === void 0 ? g : g.slice(0, Math.max(0, c)), v = Math.max(u ?? 0, g.length) - _.length, y = !!(m["aria-label"] ?? m["aria-labelledby"]);
	return /* @__PURE__ */ s("div", {
		ref: h,
		role: y ? "group" : void 0,
		className: r(o.root, o[t], f),
		...m,
		children: [_.map((r) => n(r) ? e(r, { size: l[t] }) : r), v > 0 && t !== "xs" ? /* @__PURE__ */ s(i, {
			...d,
			variant: "secondary",
			size: t,
			className: r(o.more, d?.className),
			children: ["+", v]
		}) : null]
	});
});
export { u as AvatarGroup, c as avatarGroupSizes };

//# sourceMappingURL=AvatarGroup.js.map