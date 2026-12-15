"use client";
import { forwardRef as e } from "react";
import t from "clsx";
import { Indicator as n } from "../Indicator/Indicator.js";
import r from "./NavIndicator.module.css.js";
import { jsx as i } from "react/jsx-runtime";
// src/components/NavIndicator/NavIndicator.tsx
var a = [
	2,
	3,
	4
], o = (e, t) => Number.isFinite(e) ? Math.min(Math.max(Math.trunc(e), 0), t) : 0, s = e(function({ count: e = 4, current: a = 0, label: s, className: c, ...l }, u) {
	let d = o(a, e - 1);
	return /* @__PURE__ */ i("span", {
		ref: u,
		className: t(r.root, c),
		...s ? {
			role: "img",
			"aria-label": s
		} : { "aria-hidden": !0 },
		...l,
		children: Array.from({ length: e }, (e, t) => /* @__PURE__ */ i(n, { state: t === d ? "active" : "inactive" }, t))
	});
});
export { s as NavIndicator, a as navIndicatorCounts };

//# sourceMappingURL=NavIndicator.js.map