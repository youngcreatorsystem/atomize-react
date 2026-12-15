"use client";
import { forwardRef as e } from "react";
import t from "clsx";
import n from "./Divider.module.css.js";
import { jsx as r } from "react/jsx-runtime";
// src/components/Divider/Divider.tsx
var i = ["horizontal", "vertical"], a = [
	"top",
	"center",
	"bottom"
], o = [
	"left",
	"center",
	"right"
], s = ["pointed", "rounded"], c = e(function({ orientation: e = "horizontal", align: i = "center", ends: a = "pointed", decorative: o = !1, className: s, ...c }, l) {
	return /* @__PURE__ */ r("hr", {
		ref: l,
		"data-orientation": e,
		...o ? { role: "none" } : e === "vertical" ? { "aria-orientation": "vertical" } : void 0,
		className: t(n.root, n[e], n[i], n[a], s),
		...c
	});
});
export { c as Divider, s as dividerEnds, a as dividerHorizontalAligns, i as dividerOrientations, o as dividerVerticalAligns };

//# sourceMappingURL=Divider.js.map