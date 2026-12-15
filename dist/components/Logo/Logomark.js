"use client";
import { forwardRef as e } from "react";
import t from "clsx";
import { LogomarkCustomArt as n, LogomarkDefaultArt as r, LogomarkNakedArt as i, LogomarkPlaceholderArt as a, LogomarkPlusArt as o } from "../../assets/generated/logos.js";
import s from "./Logo.module.css.js";
import { jsx as c } from "react/jsx-runtime";
// src/components/Logo/Logomark.tsx
var l = [
	"default",
	"naked",
	"plus",
	"custom",
	"placeholder"
], u = {
	default: r,
	naked: i,
	plus: o,
	custom: n,
	placeholder: a
}, d = (e) => e === void 0 ? void 0 : typeof e == "number" ? `${e}px` : e, f = e(function({ variant: e = "default", size: n, label: r, className: i, style: a, ...o }, l) {
	let f = u[e], p = d(n);
	return /* @__PURE__ */ c("span", {
		ref: l,
		className: t(s.root, i),
		style: p ? {
			"--_size": p,
			...a
		} : a,
		...r ? {
			role: "img",
			"aria-label": r
		} : {},
		...o,
		children: /* @__PURE__ */ c(f, { className: s.art })
	});
});
export { f as Logomark, l as logomarkVariants, d as toLength };

//# sourceMappingURL=Logomark.js.map