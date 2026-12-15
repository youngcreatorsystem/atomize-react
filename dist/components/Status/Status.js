"use client";
import { forwardRef as e } from "react";
import t from "clsx";
import n from "./Status.module.css.js";
import { jsx as r } from "react/jsx-runtime";
// src/components/Status/Status.tsx
var i = [
	"success",
	"warning",
	"danger",
	"disabled"
], a = e(function({ variant: e = "success", outline: i = !1, label: a, className: o, ...s }, c) {
	return /* @__PURE__ */ r("span", {
		ref: c,
		className: t(n.root, n[e], i && n.outline, o),
		...a ? {
			role: "img",
			"aria-label": a
		} : { "aria-hidden": !0 },
		...s
	});
});
export { a as Status, i as statusVariants };

//# sourceMappingURL=Status.js.map