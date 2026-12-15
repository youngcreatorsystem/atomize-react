"use client";
import { forwardRef as e } from "react";
import { Tabs as t } from "radix-ui";
import n from "clsx";
import r from "./Tabs.module.css.js";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
// src/components/Tabs/Tabs.tsx
var o = [
	"xs",
	"sm",
	"md",
	"lg",
	"xl"
], s = ["automatic", "manual"], c = (e) => e != null && e !== !1, l = e(function({ size: e = "md", className: a, children: o, ...s }, c) {
	return /* @__PURE__ */ i(t.Root, {
		ref: c,
		className: n(r.root, r[e], a),
		...s,
		children: o
	});
}), u = e(function({ className: e, children: a, ...o }, s) {
	return /* @__PURE__ */ i(t.List, {
		ref: s,
		className: n(r.list, e),
		...o,
		children: a
	});
}), d = e(function({ value: e, secondaryText: o, leftIcon: s, rightIcon: l, imageSrc: u, className: d, children: f, ...p }, m) {
	let h = !!u || c(s), g = c(f), _ = c(o);
	return /* @__PURE__ */ a(t.Trigger, {
		ref: m,
		value: e,
		className: n(r.tab, d),
		...p,
		children: [
			h ? /* @__PURE__ */ a("span", {
				className: r.left,
				children: [u ? /* @__PURE__ */ i("img", {
					className: r.image,
					src: u,
					alt: ""
				}) : null, s]
			}) : null,
			g || _ ? /* @__PURE__ */ a("span", {
				className: r.text,
				children: [
					g ? /* @__PURE__ */ i("span", {
						className: r.primaryText,
						children: f
					}) : null,
					g && _ ? " " : null,
					_ ? /* @__PURE__ */ i("span", {
						className: r.secondaryText,
						children: o
					}) : null
				]
			}) : null,
			c(l) ? /* @__PURE__ */ i("span", {
				className: r.right,
				children: l
			}) : null
		]
	});
}), f = e(function({ value: e, forceMount: a = !1, className: o, children: s, ...c }, l) {
	return /* @__PURE__ */ i(t.Content, {
		ref: l,
		value: e,
		forceMount: a || void 0,
		className: n(r.panel, o),
		...c,
		children: s
	});
}), p = Object.assign(l, {
	List: u,
	Tab: d,
	Panel: f
});
export { p as Tabs, u as TabsList, f as TabsPanel, d as TabsTab, s as tabsActivationModes, o as tabsSizes };

//# sourceMappingURL=Tabs.js.map