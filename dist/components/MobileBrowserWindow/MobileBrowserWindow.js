"use client";
import { forwardRef as e, useId as t } from "react";
import n from "clsx";
import { IconChevronLeft as r, IconLock as i, IconMoreHorizontal as a, IconRefreshRight as o } from "../../icons/generated/icons.js";
import { IconButton as s } from "../IconButton/IconButton.js";
import { Input as c } from "../Input/Input.js";
import l from "./MobileBrowserWindow.module.css.js";
import { jsx as u, jsxs as d } from "react/jsx-runtime";
// src/components/MobileBrowserWindow/MobileBrowserWindow.tsx
var f = (e) => e != null && e !== !1 && e !== "", p = e(function({ url: e = "yoursite.com", className: p, children: m, ...h }, g) {
	let _ = t(), v = typeof e == "string" && e !== "", y = h["aria-label"] !== void 0 || h["aria-labelledby"] !== void 0;
	return /* @__PURE__ */ d("figure", {
		ref: g,
		className: n(l.root, p),
		"aria-labelledby": v && !y ? _ : void 0,
		...h,
		children: [
			v ? /* @__PURE__ */ u("figcaption", {
				id: _,
				className: l.caption,
				children: e
			}) : null,
			f(m) ? /* @__PURE__ */ u("div", {
				className: l.page,
				children: m
			}) : null,
			/* @__PURE__ */ d("div", {
				className: l.bar,
				"data-az-radius": "round",
				"aria-hidden": "true",
				children: [v ? /* @__PURE__ */ d("div", {
					className: l.top,
					children: [
						/* @__PURE__ */ u(s, {
							asChild: !0,
							variant: "secondary",
							size: "lg",
							"aria-label": "",
							children: /* @__PURE__ */ u("span", { children: /* @__PURE__ */ u(r, {}) })
						}),
						/* @__PURE__ */ u(c, {
							className: l.address,
							size: "lg",
							surface: "dark",
							value: e,
							readOnly: !0,
							tabIndex: -1,
							leftIcon: /* @__PURE__ */ u(i, {}),
							rightIcon: /* @__PURE__ */ u(o, {})
						}),
						/* @__PURE__ */ u(s, {
							asChild: !0,
							variant: "secondary",
							size: "lg",
							"aria-label": "",
							children: /* @__PURE__ */ u("span", { children: /* @__PURE__ */ u(a, {}) })
						})
					]
				}) : null, /* @__PURE__ */ u("span", {
					className: l.homeIndicator,
					"data-part": "home-indicator"
				})]
			})
		]
	});
});
export { p as MobileBrowserWindow };

//# sourceMappingURL=MobileBrowserWindow.js.map