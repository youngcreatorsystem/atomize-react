"use client";
import { forwardRef as e } from "react";
import { ScrollArea as t } from "radix-ui";
import n from "clsx";
import r from "./Scroller.module.css.js";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
// src/components/Scroller/Scroller.tsx
var o = [
	"vertical",
	"horizontal",
	"both"
], s = [
	"hover",
	"scroll",
	"auto",
	"always"
], c = e(function({ orientation: e = "vertical", type: o = "hover", scrollHideDelay: s = 600, dir: c, focusable: l = !0, "aria-label": u, "aria-labelledby": d, onScroll: f, viewportRef: p, className: m, children: h, ...g }, _) {
	let v = e !== "horizontal", y = e !== "vertical", b = !!u || !!d;
	return /* @__PURE__ */ a(t.Root, {
		ref: _,
		type: o,
		scrollHideDelay: s,
		dir: c,
		className: n(r.root, m),
		...g,
		children: [
			/* @__PURE__ */ i(t.Viewport, {
				ref: p,
				className: r.viewport,
				tabIndex: l ? 0 : void 0,
				role: b ? "region" : void 0,
				"aria-label": u,
				"aria-labelledby": d,
				onScroll: f,
				children: h
			}),
			v ? /* @__PURE__ */ i(t.Scrollbar, {
				orientation: "vertical",
				className: n(r.scrollbar, r.vertical),
				children: /* @__PURE__ */ i(t.Thumb, { className: r.thumb })
			}) : null,
			y ? /* @__PURE__ */ i(t.Scrollbar, {
				orientation: "horizontal",
				className: n(r.scrollbar, r.horizontal),
				children: /* @__PURE__ */ i(t.Thumb, { className: r.thumb })
			}) : null,
			v && y ? /* @__PURE__ */ i(t.Corner, {}) : null
		]
	});
});
export { c as Scroller, o as scrollerOrientations, s as scrollerTypes };

//# sourceMappingURL=Scroller.js.map