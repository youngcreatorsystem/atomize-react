"use client";
import { createContext as e, forwardRef as t, useContext as n } from "react";
import { Tooltip as r } from "radix-ui";
import i from "clsx";
import { usePortalTheme as a } from "../../theme/usePortalTheme.js";
import { FeatureIcon as o } from "../FeatureIcon/FeatureIcon.js";
import s from "./Tooltip.module.css.js";
import { jsx as c, jsxs as l } from "react/jsx-runtime";
// src/components/Tooltip/Tooltip.tsx
var u = [
	"top",
	"right",
	"bottom",
	"left"
], d = [
	"start",
	"center",
	"end"
], f = e(!1), p = 16, m = 8, h = "M0 0h16L9.06 6.94a1.5 1.5 0 0 1-2.12 0z", g = 32;
function _({ children: e, delayDuration: t = 700, skipDelayDuration: n = 300, disableHoverableContent: i = !1 }) {
	return /* @__PURE__ */ c(f.Provider, {
		value: !0,
		children: /* @__PURE__ */ c(r.Provider, {
			delayDuration: t,
			skipDelayDuration: n,
			disableHoverableContent: i,
			children: e
		})
	});
}
var v = (e) => e != null && e !== !1 && e !== "", y = t(function({ children: e, title: t, description: u, icon: d, media: _, side: y = "top", align: b = "center", sideOffset: x = 0, open: S, defaultOpen: C, onOpenChange: w, delayDuration: T, disableHoverableContent: E, className: D, ...O }, k) {
	let A = n(f), j = a(), M = /* @__PURE__ */ l(r.Root, {
		open: S,
		defaultOpen: C,
		onOpenChange: w,
		delayDuration: T,
		disableHoverableContent: E,
		children: [/* @__PURE__ */ c(r.Trigger, {
			asChild: !0,
			children: e
		}), /* @__PURE__ */ c(r.Portal, { children: /* @__PURE__ */ l(r.Content, {
			ref: k,
			side: y,
			align: b,
			sideOffset: x,
			arrowPadding: g,
			className: i(s.root, D),
			...j,
			...O,
			children: [
				v(d) ? /* @__PURE__ */ c(o, {
					variant: "secondary",
					size: "xs",
					children: d
				}) : null,
				/* @__PURE__ */ l("div", {
					className: s.text,
					children: [/* @__PURE__ */ c("div", {
						className: s.title,
						children: t
					}), v(u) ? /* @__PURE__ */ c("div", {
						className: s.description,
						children: u
					}) : null]
				}),
				v(_) ? /* @__PURE__ */ c("div", {
					className: s.media,
					children: _
				}) : null,
				/* @__PURE__ */ c(r.Arrow, {
					asChild: !0,
					width: p,
					height: m,
					children: /* @__PURE__ */ c("svg", {
						className: s.pointer,
						viewBox: `0 0 ${p} ${m}`,
						"aria-hidden": "true",
						focusable: "false",
						children: /* @__PURE__ */ c("path", { d: h })
					})
				})
			]
		}) })]
	});
	return A ? M : /* @__PURE__ */ c(r.Provider, { children: M });
}), b = Object.assign(y, { Provider: _ });
export { b as Tooltip, _ as TooltipProvider, d as tooltipAligns, u as tooltipSides };

//# sourceMappingURL=Tooltip.js.map