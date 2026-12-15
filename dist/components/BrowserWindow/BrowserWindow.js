"use client";
import { forwardRef as e, useId as t } from "react";
import n from "clsx";
import { IconChevronDown as r, IconChevronLeft as i, IconChevronRight as a, IconCopy as o, IconLock as s, IconPanel as c, IconPlus as l, IconRefreshRight as u, IconShare as d } from "../../icons/generated/icons.js";
import { IconButton as f } from "../IconButton/IconButton.js";
import { IconButtonGroup as p } from "../IconButtonGroup/IconButtonGroup.js";
import { Input as m } from "../Input/Input.js";
import h from "./BrowserWindow.module.css.js";
import { jsx as g, jsxs as _ } from "react/jsx-runtime";
// src/components/BrowserWindow/BrowserWindow.tsx
var v = (e) => e != null && e !== !1 && e !== "", y = (e) => /* @__PURE__ */ g(f, {
	asChild: !0,
	variant: "secondary",
	"aria-label": "",
	children: /* @__PURE__ */ g("span", { children: e })
}), b = e(function({ url: e = "yoursite.com", className: f, children: b, ...x }, S) {
	let C = t(), w = x["aria-label"] !== void 0 || x["aria-labelledby"] !== void 0;
	return /* @__PURE__ */ _("figure", {
		ref: S,
		className: n(h.root, f),
		"aria-labelledby": e && !w ? C : void 0,
		...x,
		children: [
			e ? /* @__PURE__ */ g("figcaption", {
				id: C,
				className: h.caption,
				children: e
			}) : null,
			/* @__PURE__ */ g("div", {
				className: h.chrome,
				"data-az-radius": "round",
				"aria-hidden": "true",
				children: /* @__PURE__ */ _("div", {
					className: h.bar,
					children: [
						/* @__PURE__ */ _("div", {
							className: h.start,
							children: [/* @__PURE__ */ _("span", {
								className: h.controls,
								"data-part": "controls",
								children: [
									/* @__PURE__ */ g("span", { className: n(h.control, h.close) }),
									/* @__PURE__ */ g("span", { className: n(h.control, h.minimize) }),
									/* @__PURE__ */ g("span", { className: n(h.control, h.zoom) })
								]
							}), /* @__PURE__ */ _("span", {
								className: h.nav,
								"data-part": "nav",
								children: [/* @__PURE__ */ _("span", {
									className: h.sidebar,
									children: [/* @__PURE__ */ g(c, {}), /* @__PURE__ */ g(r, {})]
								}), /* @__PURE__ */ _(p, {
									size: "md",
									children: [y(/* @__PURE__ */ g(i, {})), y(/* @__PURE__ */ g(a, {}))]
								})]
							})]
						}),
						/* @__PURE__ */ g(m, {
							className: h.address,
							size: "md",
							value: e,
							readOnly: !0,
							tabIndex: -1,
							leftIcon: /* @__PURE__ */ g(s, {}),
							rightIcon: /* @__PURE__ */ g(u, {})
						}),
						/* @__PURE__ */ _(p, {
							size: "md",
							className: h.actions,
							"data-part": "actions",
							children: [
								y(/* @__PURE__ */ g(d, {})),
								y(/* @__PURE__ */ g(l, {})),
								y(/* @__PURE__ */ g(o, {}))
							]
						})
					]
				})
			}),
			v(b) ? /* @__PURE__ */ g("div", {
				className: h.page,
				children: b
			}) : null
		]
	});
});
export { b as BrowserWindow };

//# sourceMappingURL=BrowserWindow.js.map