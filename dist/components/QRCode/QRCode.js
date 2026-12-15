"use client";
import { forwardRef as e, useMemo as t } from "react";
import n from "clsx";
import { roundPath as r, squarePath as i, toMatrix as a } from "./matrix.js";
import o from "./QRCode.module.css.js";
import { jsx as s } from "react/jsx-runtime";
// src/components/QRCode/QRCode.tsx
var c = ["square", "round"], l = [
	"L",
	"M",
	"Q",
	"H"
], u = 8 / 112, d = e(function({ value: e, label: c, variant: l = "square", size: d, errorCorrection: f = "M", className: p, style: m, ...h }, g) {
	let { path: _, modules: v } = t(() => {
		let t = a(e, f);
		return {
			path: l === "round" ? r(t) : i(t),
			modules: t.length
		};
	}, [
		e,
		f,
		l
	]), y = v * u, b = d === void 0 ? void 0 : typeof d == "number" ? `${d}px` : d;
	return /* @__PURE__ */ s("span", {
		ref: g,
		role: "img",
		"aria-label": c,
		className: n(o.root, p),
		style: b ? {
			"--_size": b,
			...m
		} : m,
		"data-variant": l,
		...h,
		children: /* @__PURE__ */ s("svg", {
			xmlns: "http://www.w3.org/2000/svg",
			viewBox: `${-y} ${-y} ${v + y * 2} ${v + y * 2}`,
			className: o.code,
			"aria-hidden": !0,
			focusable: "false",
			shapeRendering: l === "square" ? "crispEdges" : void 0,
			children: /* @__PURE__ */ s("path", {
				d: _,
				fill: "currentColor",
				fillRule: "evenodd"
			})
		})
	});
});
export { d as QRCode, l as qrCodeErrorCorrections, c as qrCodeVariants };

//# sourceMappingURL=QRCode.js.map