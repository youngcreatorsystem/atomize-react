"use client";
import { forwardRef as e } from "react";
import t from "clsx";
import { MobileBrowserWindow as n } from "../MobileBrowserWindow/MobileBrowserWindow.js";
import { StatusBar as r } from "../StatusBar/StatusBar.js";
import i from "./MobileDevice.module.css.js";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
// src/components/MobileDevice/MobileDevice.tsx
var s = ["black", "white"], c = (e) => e != null && e !== !1 && e !== "", l = /* @__PURE__ */ a(r, {}), u = /* @__PURE__ */ a(n, {}), d = e(function({ variant: e = "black", statusBar: n = l, bottomBar: r = u, className: s, children: d, ...f }, p) {
	return /* @__PURE__ */ a("div", {
		ref: p,
		className: t(i.root, e === "white" ? i.white : i.black, s),
		"data-variant": e,
		...f,
		children: /* @__PURE__ */ o("div", {
			className: i.stage,
			children: [/* @__PURE__ */ o("span", {
				className: i.buttons,
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ a("span", { className: i.button }),
					/* @__PURE__ */ a("span", { className: i.button }),
					/* @__PURE__ */ a("span", { className: i.button })
				]
			}), /* @__PURE__ */ a("div", {
				className: i.body,
				children: /* @__PURE__ */ a("div", {
					className: i.bezel,
					children: /* @__PURE__ */ o("div", {
						className: i.screen,
						"data-az-scale": "mobile",
						children: [
							/* @__PURE__ */ a("div", {
								className: i.content,
								"data-part": "screen",
								children: d
							}),
							c(n) ? /* @__PURE__ */ a("div", {
								className: i.statusBar,
								"data-part": "status-bar",
								"aria-hidden": "true",
								children: n
							}) : null,
							c(r) ? /* @__PURE__ */ a("div", {
								className: i.bottomBar,
								"data-part": "bottom-bar",
								children: r
							}) : null
						]
					})
				})
			})]
		})
	});
});
export { d as MobileDevice, s as mobileDeviceVariants };

//# sourceMappingURL=MobileDevice.js.map