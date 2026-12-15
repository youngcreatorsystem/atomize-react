"use client";
import { forwardRef as e } from "react";
import t from "clsx";
import { Logomark as n, toLength as r } from "./Logomark.js";
import { Logotype as i } from "./Logotype.js";
import a from "./Logo.module.css.js";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
// src/components/Logo/Logo.tsx
var c = e(function({ variant: e = "default", size: c, label: l, className: u, style: d, ...f }, p) {
	let m = r(c);
	return /* @__PURE__ */ s("span", {
		ref: p,
		className: t(a.root, a.logo, u),
		style: m ? {
			"--_size": m,
			...d
		} : d,
		...l ? {
			role: "img",
			"aria-label": l
		} : {},
		...f,
		children: [/* @__PURE__ */ o(n, {
			variant: e,
			size: "100%"
		}), /* @__PURE__ */ o(i, { size: "100%" })]
	});
});
export { c as Logo };

//# sourceMappingURL=Logo.js.map