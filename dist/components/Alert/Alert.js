"use client";
import { forwardRef as e, useId as t } from "react";
import n from "clsx";
import { IconCross as r } from "../../icons/generated/icons.js";
import { FeatureIcon as i } from "../FeatureIcon/FeatureIcon.js";
import { IconButton as a } from "../IconButton/IconButton.js";
import o from "./Alert.module.css.js";
import { jsx as s, jsxs as c } from "react/jsx-runtime";
// src/components/Alert/Alert.tsx
var l = [
	"default",
	"info",
	"success",
	"warning",
	"danger"
], u = (e) => e != null && e !== !1 && e !== "", d = e(function({ tone: e = "default", title: l, description: d, icon: f, leftActions: p, rightActions: m, onClose: h, closeLabel: g = "Close", className: _, ...v }, y) {
	let b = t(), x = u(f), S = u(p), C = u(m);
	return /* @__PURE__ */ s("div", {
		ref: y,
		role: e === "warning" || e === "danger" ? "alert" : "status",
		className: n(o.root, e !== "default" && [o.toned, o[e]], _),
		...v,
		children: /* @__PURE__ */ c("div", {
			className: o.card,
			children: [
				x ? /* @__PURE__ */ s(i, {
					variant: "primary-light",
					size: "xs",
					className: o.icon,
					children: f
				}) : null,
				/* @__PURE__ */ c("div", {
					className: n(o.text, h && !x && o.besideClose),
					children: [/* @__PURE__ */ s("div", {
						id: b,
						className: o.title,
						children: l
					}), u(d) ? /* @__PURE__ */ s("div", {
						className: o.description,
						children: d
					}) : null]
				}),
				S || C ? /* @__PURE__ */ c("div", {
					className: o.actions,
					children: [S ? /* @__PURE__ */ s("div", {
						className: o.left,
						children: p
					}) : null, C ? /* @__PURE__ */ s("div", {
						className: o.right,
						children: m
					}) : null]
				}) : null,
				h ? /* @__PURE__ */ s("span", {
					className: o.close,
					children: /* @__PURE__ */ s(a, {
						variant: "tertiary",
						size: "xs",
						"aria-label": g,
						"aria-describedby": b,
						onClick: h,
						children: /* @__PURE__ */ s(r, {})
					})
				}) : null
			]
		})
	});
});
export { d as Alert, l as alertTones };

//# sourceMappingURL=Alert.js.map