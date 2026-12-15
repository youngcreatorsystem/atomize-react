"use client";
import { forwardRef as e } from "react";
import t from "clsx";
import n from "./Indicator.module.css.js";
import { jsx as r } from "react/jsx-runtime";
// src/components/Indicator/Indicator.tsx
var i = [
	"active",
	"active-2",
	"inactive"
], a = {
	active: n.active,
	"active-2": n.active2,
	inactive: n.inactive
}, o = e(function({ state: e = "inactive", label: i, className: o, ...s }, c) {
	return /* @__PURE__ */ r("span", {
		ref: c,
		className: t(n.root, a[e], o),
		...i ? {
			role: "img",
			"aria-label": i,
			"aria-current": e !== "inactive" || void 0
		} : { "aria-hidden": !0 },
		...s,
		children: /* @__PURE__ */ r("span", { className: n.shape })
	});
});
export { o as Indicator, i as indicatorStates };

//# sourceMappingURL=Indicator.js.map