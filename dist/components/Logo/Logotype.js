"use client";
import { forwardRef as e } from "react";
import t from "clsx";
import { LogotypeArt as n } from "../../assets/generated/logos.js";
import { toLength as r } from "./Logomark.js";
import i from "./Logo.module.css.js";
import { jsx as a } from "react/jsx-runtime";
// src/components/Logo/Logotype.tsx
var o = e(function({ size: e, label: o, className: s, style: c, ...l }, u) {
	let d = r(e);
	return /* @__PURE__ */ a("span", {
		ref: u,
		className: t(i.root, s),
		style: d ? {
			"--_size": d,
			...c
		} : c,
		...o ? {
			role: "img",
			"aria-label": o
		} : {},
		...l,
		children: /* @__PURE__ */ a(n, { className: i.art })
	});
});
export { o as Logotype };

//# sourceMappingURL=Logotype.js.map