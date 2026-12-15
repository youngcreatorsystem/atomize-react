"use client";
import { forwardRef as e } from "react";
import t from "clsx";
import { IconArrowRightUp as n, IconInfo as r, IconUp as i } from "../../icons/generated/icons.js";
import { FeatureIcon as a } from "../FeatureIcon/FeatureIcon.js";
import o from "./DashboardInfo.module.css.js";
import { jsx as s, jsxs as c } from "react/jsx-runtime";
// src/components/DashboardInfo/DashboardInfo.tsx
var l = (e) => e != null && e !== !1 && e !== "", u = e(function({ label: e, labelIcon: u = /* @__PURE__ */ s(r, {}), value: d, change: f, changeIcon: p = /* @__PURE__ */ s(i, {}), icon: m = /* @__PURE__ */ s(n, {}), className: h, ...g }, _) {
	return /* @__PURE__ */ c("div", {
		ref: _,
		className: t(o.root, h),
		...g,
		children: [/* @__PURE__ */ c("dl", {
			className: o.text,
			children: [
				/* @__PURE__ */ c("dt", {
					className: o.label,
					children: [l(u) ? /* @__PURE__ */ s("span", {
						className: o.labelIcon,
						children: u
					}) : null, /* @__PURE__ */ s("span", {
						className: o.labelText,
						children: e
					})]
				}),
				/* @__PURE__ */ s("dd", {
					className: o.value,
					children: d
				}),
				l(f) ? /* @__PURE__ */ c("dd", {
					className: o.change,
					children: [l(p) ? /* @__PURE__ */ s("span", {
						className: o.changeIcon,
						children: p
					}) : null, /* @__PURE__ */ s("span", {
						className: o.changeText,
						children: f
					})]
				}) : null
			]
		}), l(m) ? /* @__PURE__ */ s("span", {
			className: o.badge,
			"data-az-radius": "round",
			children: /* @__PURE__ */ s(a, {
				variant: "tertiary",
				size: "xs",
				children: m
			})
		}) : null]
	});
});
export { u as DashboardInfo };

//# sourceMappingURL=DashboardInfo.js.map