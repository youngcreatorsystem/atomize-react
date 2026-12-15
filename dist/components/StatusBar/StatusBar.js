"use client";
import { forwardRef as e } from "react";
import t from "clsx";
import { StatusLensArt as n, StatusWifiArt as r } from "../../assets/generated/mobile.js";
import i from "./StatusBar.module.css.js";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
// src/components/StatusBar/StatusBar.tsx
var s = e(function({ time: e = "12.27", className: s, ...c }, l) {
	return /* @__PURE__ */ o("div", {
		ref: l,
		className: t(i.root, s),
		...c,
		children: [
			/* @__PURE__ */ a("span", {
				className: i.time,
				children: e
			}),
			/* @__PURE__ */ a("span", {
				className: i.island,
				"aria-hidden": "true",
				children: /* @__PURE__ */ a(n, { className: i.lens })
			}),
			/* @__PURE__ */ o("span", {
				className: i.indicators,
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ o("span", {
						className: i.connection,
						children: [
							/* @__PURE__ */ a("span", { className: i.bar }),
							/* @__PURE__ */ a("span", { className: i.bar }),
							/* @__PURE__ */ a("span", { className: i.bar }),
							/* @__PURE__ */ a("span", { className: i.bar })
						]
					}),
					/* @__PURE__ */ a(r, { className: i.wifi }),
					/* @__PURE__ */ o("span", {
						className: i.battery,
						children: [
							/* @__PURE__ */ a("span", { className: i.batteryFilled }),
							/* @__PURE__ */ a("span", { className: i.batteryEmpty }),
							/* @__PURE__ */ a("span", { className: i.batteryCap })
						]
					})
				]
			})
		]
	});
});
export { s as StatusBar };

//# sourceMappingURL=StatusBar.js.map