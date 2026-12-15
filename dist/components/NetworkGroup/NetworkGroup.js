"use client";
import { forwardRef as e } from "react";
import t from "clsx";
import { Button as n } from "../Button/Button.js";
import { flattenChildren as r } from "../ButtonGroup/flattenChildren.js";
import i from "./NetworkGroup.module.css.js";
import { jsxs as a } from "react/jsx-runtime";
// src/components/NetworkGroup/NetworkGroup.tsx
var o = [
	"xxs",
	"xs",
	"icon"
], s = 4, c = e(function({ size: e = "xs", max: o, total: c, moreProps: l, className: u, children: d, ...f }, p) {
	let m = r(d), h = e === "icon" ? Math.min(o ?? s, s) : o, g = h === void 0 ? m : m.slice(0, Math.max(0, h)), _ = e === "icon" ? 0 : Math.max(c ?? 0, m.length) - g.length, v = !!(f["aria-label"] ?? f["aria-labelledby"]);
	return /* @__PURE__ */ a("span", {
		ref: p,
		role: v ? "group" : void 0,
		className: t(i.root, i[e], u),
		...f,
		children: [g, _ > 0 ? /* @__PURE__ */ a(n, {
			...l,
			variant: "secondary",
			size: "xs",
			className: t(i.more, l?.className),
			children: ["+", _]
		}) : null]
	});
});
export { c as NetworkGroup, o as networkGroupSizes };

//# sourceMappingURL=NetworkGroup.js.map