"use client";
import { forwardRef as e } from "react";
import t from "clsx";
import n from "./InfoNote.module.css.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
// src/components/InfoNote/InfoNote.tsx
var a = [
	"default",
	"info",
	"success",
	"warning",
	"danger"
], o = [
	"sm",
	"md",
	"lg"
], s = (e) => e != null && e !== !1 && e !== "", c = e(function({ tone: e = "default", size: a = "md", icon: o, className: c, children: l, ...u }, d) {
	return /* @__PURE__ */ i("div", {
		ref: d,
		role: "note",
		className: t(n.root, n[a], e !== "default" && n[e], c),
		...u,
		children: [s(o) ? /* @__PURE__ */ r("span", {
			className: n.icon,
			children: o
		}) : null, s(l) ? /* @__PURE__ */ r("div", {
			className: n.text,
			children: l
		}) : null]
	});
});
export { c as InfoNote, o as infoNoteSizes, a as infoNoteTones };

//# sourceMappingURL=InfoNote.js.map