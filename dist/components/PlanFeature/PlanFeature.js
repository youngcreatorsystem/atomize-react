"use client";
import { forwardRef as e } from "react";
import t from "clsx";
import { IconCheck as n, IconMinus as r } from "../../icons/generated/icons.js";
import { Tag as i } from "../Tag/Tag.js";
import a from "./PlanFeature.module.css.js";
import { Fragment as o, jsx as s, jsxs as c } from "react/jsx-runtime";
// src/components/PlanFeature/PlanFeature.tsx
var l = ["available", "not-available"], u = {
	available: "Included",
	"not-available": "Not included"
}, d = (e) => e != null && e !== !1 && e !== "", f = e(function({ state: e = "available", secondaryText: l, description: f, trailText: p, tag: m, stateLabel: h, className: g, children: _, ...v }, y) {
	let b = e === "available", x = b ? n : r, S = h ?? u[e];
	return /* @__PURE__ */ c("div", {
		ref: y,
		"data-state": e,
		className: t(a.root, b ? a.available : a.notAvailable, g),
		...v,
		children: [
			/* @__PURE__ */ s(x, {
				className: a.icon,
				label: S === "" ? void 0 : S
			}),
			/* @__PURE__ */ c("span", {
				className: a.text,
				children: [/* @__PURE__ */ c("span", {
					className: a.heading,
					children: [/* @__PURE__ */ s("span", {
						className: a.name,
						children: _
					}), d(l) ? /* @__PURE__ */ c(o, { children: [" ", /* @__PURE__ */ s("span", {
						className: a.secondaryText,
						children: l
					})] }) : null]
				}), d(f) ? /* @__PURE__ */ s("span", {
					className: a.description,
					children: f
				}) : null]
			}),
			d(p) ? /* @__PURE__ */ s("span", {
				className: a.trailText,
				children: p
			}) : null,
			d(m) ? /* @__PURE__ */ s(i, {
				variant: "secondary",
				size: "sm",
				disabled: !b,
				className: a.tag,
				children: m
			}) : null
		]
	});
});
export { f as PlanFeature, l as planFeatureStates };

//# sourceMappingURL=PlanFeature.js.map