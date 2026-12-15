"use client";
import { forwardRef as e } from "react";
import t from "clsx";
import { Avatar as n } from "../Avatar/Avatar.js";
import { IconChevronDown as r } from "../../icons/generated/icons.js";
import i from "./ProfileDropdown.module.css.js";
import { Fragment as a, jsx as o, jsxs as s } from "react/jsx-runtime";
// src/components/ProfileDropdown/ProfileDropdown.tsx
var c = e(function({ children: e, secondaryText: c, imageSrc: l, lead: u, icon: d = /* @__PURE__ */ o(r, {}), className: f, type: p = "button", ...m }, h) {
	let g = (e) => e != null && e !== !1 && e !== "", _ = g(u) ? u : l ? /* @__PURE__ */ o(n, {
		size: "xs",
		src: l
	}) : null;
	return /* @__PURE__ */ s("button", {
		ref: h,
		type: p,
		className: t(i.root, f),
		...m,
		children: [
			_ ? /* @__PURE__ */ o("span", {
				className: i.left,
				children: _
			}) : null,
			/* @__PURE__ */ s("span", {
				className: i.text,
				children: [/* @__PURE__ */ o("span", {
					className: i.primary,
					children: e
				}), g(c) ? /* @__PURE__ */ s(a, { children: [" ", /* @__PURE__ */ o("span", {
					className: i.secondary,
					children: c
				})] }) : null]
			}),
			g(d) ? /* @__PURE__ */ o("span", {
				className: i.badge,
				"aria-hidden": "true",
				children: d
			}) : null
		]
	});
});
export { c as ProfileDropdown };

//# sourceMappingURL=ProfileDropdown.js.map