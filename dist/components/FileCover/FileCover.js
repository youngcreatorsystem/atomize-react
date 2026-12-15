"use client";
import { forwardRef as e } from "react";
import t from "clsx";
import { Logomark as n } from "../Logo/Logomark.js";
import { ProjectStatus as r } from "../ProjectStatus/ProjectStatus.js";
import i from "./FileCover.module.css.js";
import { Fragment as a, jsx as o, jsxs as s } from "react/jsx-runtime";
// src/components/FileCover/FileCover.tsx
var c = ["1", "2"], l = (e) => e != null && e !== !1 && e !== "", u = /* @__PURE__ */ o(r, { status: "experimental" }), d = {
	1: /* @__PURE__ */ o(n, {
		variant: "placeholder",
		size: "5rem"
	}),
	2: /* @__PURE__ */ o(n, { variant: "placeholder" })
}, f = e(function({ variant: e = "1", projectName: n = "Project name", pageName: r = "Homepage", website: c = "atomizedesign.com", status: f = u, avatars: p, logo: m, className: h, ...g }, _) {
	let v = e === "2" ? "2" : "1", y = m === void 0 ? d[v] : m, b = /* @__PURE__ */ s(a, { children: [l(f) ? /* @__PURE__ */ o("div", {
		className: i.status,
		children: f
	}) : null, l(p) ? /* @__PURE__ */ o("div", {
		className: i.avatars,
		children: p
	}) : null] });
	return /* @__PURE__ */ o("div", {
		ref: _,
		className: t(i.root, v === "2" ? i.page : i.project, h),
		"data-variant": v,
		...g,
		children: /* @__PURE__ */ o("div", {
			className: i.stage,
			children: v === "1" ? /* @__PURE__ */ s(a, { children: [
				/* @__PURE__ */ o("div", {
					className: i.band,
					children: b
				}),
				/* @__PURE__ */ o("div", {
					className: i.center,
					children: /* @__PURE__ */ o("div", {
						className: i.title,
						children: n
					})
				}),
				/* @__PURE__ */ s("div", {
					className: i.band,
					children: [l(c) ? /* @__PURE__ */ o("div", {
						className: i.website,
						children: /* @__PURE__ */ o("span", {
							className: i.websiteText,
							children: c
						})
					}) : null, l(y) ? /* @__PURE__ */ o("div", {
						className: i.logo,
						children: y
					}) : null]
				})
			] }) : /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ s("div", {
				className: i.center,
				children: [l(y) ? /* @__PURE__ */ o("div", {
					className: i.logo,
					children: y
				}) : null, /* @__PURE__ */ s("div", {
					className: i.text,
					children: [/* @__PURE__ */ o("div", {
						className: i.overline,
						children: n
					}), /* @__PURE__ */ o("div", {
						className: i.title,
						children: r
					})]
				})]
			}), /* @__PURE__ */ o("div", {
				className: i.band,
				children: b
			})] })
		})
	});
});
export { f as FileCover, c as fileCoverVariants };

//# sourceMappingURL=FileCover.js.map