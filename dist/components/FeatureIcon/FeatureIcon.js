"use client";
import { forwardRef as e } from "react";
import t from "clsx";
import n from "./FeatureIcon.module.css.js";
import { jsx as r } from "react/jsx-runtime";
// src/components/FeatureIcon/FeatureIcon.tsx
var i = [
	"primary",
	"primary-light",
	"primary-flat",
	"secondary",
	"tertiary",
	"quaternary",
	"neutral"
], a = [
	"xs",
	"sm",
	"md",
	"lg",
	"xl"
], o = {
	primary: n.primary,
	"primary-light": n.primaryLight,
	"primary-flat": n.primaryFlat,
	secondary: n.secondary,
	tertiary: n.tertiary,
	quaternary: n.quaternary,
	neutral: n.neutral
}, s = e(function({ variant: e = "primary", size: i = "md", className: a, children: s, ...c }, l) {
	return /* @__PURE__ */ r("span", {
		ref: l,
		className: t(n.root, n[i], o[e], a),
		...c,
		children: s
	});
});
export { s as FeatureIcon, a as featureIconSizes, i as featureIconVariants };

//# sourceMappingURL=FeatureIcon.js.map