"use client";
import { forwardRef as e } from "react";
import t from "clsx";
import n from "./ProjectStatus.module.css.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
// src/components/ProjectStatus/ProjectStatus.tsx
var a = [
	"in-progress",
	"completed",
	"deprecated",
	"experimental"
], o = {
	"in-progress": "In Progress",
	completed: "Completed",
	deprecated: "Deprecated",
	experimental: "Experimental"
}, s = {
	"in-progress": n.inProgress,
	completed: n.completed,
	deprecated: n.deprecated,
	experimental: n.experimental
}, c = (e) => e != null && e !== !1 && e !== "", l = e(function({ status: e = "in-progress", className: a, children: l, ...u }, d) {
	return /* @__PURE__ */ i("span", {
		ref: d,
		className: t(n.root, s[e], a),
		"data-status": e,
		...u,
		children: [/* @__PURE__ */ r("span", {
			className: n.indicator,
			"aria-hidden": "true"
		}), /* @__PURE__ */ r("span", {
			className: n.text,
			children: c(l) ? l : o[e]
		})]
	});
});
export { l as ProjectStatus, o as projectStatusLabels, a as projectStatuses };

//# sourceMappingURL=ProjectStatus.js.map