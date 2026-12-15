"use client";
import { forwardRef as e } from "react";
import t from "clsx";
import n from "./InputLabel.module.css.js";
import { Fragment as r, jsx as i, jsxs as a } from "react/jsx-runtime";
// src/components/InputLabel/InputLabel.tsx
var o = [
	"sm",
	"md",
	"lg"
], s = (e) => e != null && e !== !1 && e !== "", c = e(function({ size: e = "md", supportText: o, icon: c, htmlFor: l, disabled: u = !1, className: d, children: f, ...p }, m) {
	return /* @__PURE__ */ a("label", {
		ref: m,
		htmlFor: l,
		className: t(n.root, n[e], d),
		"data-disabled": u ? "" : void 0,
		...p,
		children: [
			s(f) ? /* @__PURE__ */ i("span", {
				className: n.text,
				children: f
			}) : null,
			s(o) ? /* @__PURE__ */ a(r, { children: [" ", /* @__PURE__ */ i("span", {
				className: n.supportText,
				children: o
			})] }) : null,
			s(c) ? /* @__PURE__ */ i("span", {
				className: n.icon,
				children: c
			}) : null
		]
	});
});
export { c as InputLabel, o as inputLabelSizes };

//# sourceMappingURL=InputLabel.js.map