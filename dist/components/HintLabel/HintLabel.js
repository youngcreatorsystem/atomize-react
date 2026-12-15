"use client";
import { forwardRef as e } from "react";
import t from "clsx";
import n from "./HintLabel.module.css.js";
import { Fragment as r, jsx as i, jsxs as a } from "react/jsx-runtime";
// src/components/HintLabel/HintLabel.tsx
var o = [
	"sm",
	"md",
	"lg"
], s = ["default", "danger"], c = (e) => e != null && e !== !1 && e !== "", l = e(function({ size: e = "md", tone: o = "default", supportText: s, icon: l, disabled: u = !1, className: d, children: f, ...p }, m) {
	return /* @__PURE__ */ a("div", {
		ref: m,
		role: o === "danger" ? "alert" : void 0,
		className: t(n.root, n[e], o === "danger" && n.danger, d),
		"data-disabled": u ? "" : void 0,
		...p,
		children: [
			c(l) ? /* @__PURE__ */ i("span", {
				className: n.icon,
				children: l
			}) : null,
			c(f) ? /* @__PURE__ */ i("span", {
				className: n.text,
				children: f
			}) : null,
			c(s) ? /* @__PURE__ */ a(r, { children: [" ", /* @__PURE__ */ i("span", {
				className: n.supportText,
				children: s
			})] }) : null
		]
	});
});
export { l as HintLabel, o as hintLabelSizes, s as hintLabelTones };

//# sourceMappingURL=HintLabel.js.map