"use client";
import { forwardRef as e } from "react";
import { Avatar as t } from "radix-ui";
import n from "clsx";
import { IconUserFilled as r } from "../../icons/generated/icons.js";
import i from "./Avatar.module.css.js";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
// src/components/Avatar/Avatar.tsx
var s = [
	"xxs",
	"xs",
	"sm",
	"md",
	"lg",
	"xl"
], c = (e) => e != null && e !== !1 && e !== "", l = e(function({ size: e = "md", src: s, alt: l = "", children: u, icon: d, status: f, className: p, ...m }, h) {
	let g = c(u), _ = l ? {
		role: "img",
		"aria-label": l
	} : { "aria-hidden": !0 };
	return /* @__PURE__ */ o(t.Root, {
		ref: h,
		className: n(i.root, i[e], p),
		...m,
		children: [
			/* @__PURE__ */ a(t.Image, {
				className: i.image,
				src: s,
				alt: l
			}),
			/* @__PURE__ */ a(t.Fallback, {
				className: n(i.fallback, g ? i.typeText : i.typeIcon),
				..._,
				children: g ? /* @__PURE__ */ a("span", {
					className: i.text,
					children: u
				}) : /* @__PURE__ */ a(r, {})
			}),
			c(d) && e !== "xxs" ? /* @__PURE__ */ a("span", {
				className: i.icon,
				children: d
			}) : null,
			c(f) ? /* @__PURE__ */ a("span", {
				className: i.status,
				children: f
			}) : null
		]
	});
});
export { l as Avatar, s as avatarSizes };

//# sourceMappingURL=Avatar.js.map