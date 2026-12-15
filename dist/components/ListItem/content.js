"use client";
import e from "clsx";
import t from "./ListItem.module.css.js";
import { Fragment as n, jsx as r, jsxs as i } from "react/jsx-runtime";
// src/components/ListItem/content.tsx
var a = [
	"sm",
	"md",
	"lg"
], o = [
	"leadAction",
	"leftIcon",
	"imageSrc",
	"lead",
	"leadSize",
	"children",
	"secondaryText",
	"description",
	"descriptionIcon",
	"trailPrimaryText",
	"trailSecondaryText",
	"trailDescription",
	"trailDescriptionIcon",
	"rightIcon",
	"right"
];
function s(e) {
	let t = {}, n = {};
	for (let [r, i] of Object.entries(e)) (o.includes(r) ? t : n)[r] = i;
	return [t, n];
}
var c = (e) => e != null && e !== !1 && e !== "", l = {
	sm: t.leadSm,
	md: t.leadMd,
	lg: t.leadLg
};
function u({ leadAction: a, leftIcon: o, imageSrc: s, lead: u, leadSize: d = "md", children: f, secondaryText: p, description: m, descriptionIcon: h, trailPrimaryText: g, trailSecondaryText: _, trailDescription: v, trailDescriptionIcon: y, rightIcon: b, right: x }) {
	let S = c(o) || !!s || c(u), C = c(f) || c(p), w = C || c(m), T = c(g) || c(_), E = T || c(v), D = c(b) || c(x);
	return /* @__PURE__ */ i(n, { children: [
		c(a) ? /* @__PURE__ */ r("span", {
			className: t.leadAction,
			children: a
		}) : null,
		S ? /* @__PURE__ */ i("span", {
			className: e(t.left, l[d]),
			children: [
				c(o) ? /* @__PURE__ */ r("span", {
					className: t.icon,
					children: o
				}) : null,
				s ? /* @__PURE__ */ r("img", {
					className: t.image,
					src: s,
					alt: ""
				}) : null,
				c(u) ? /* @__PURE__ */ r("span", {
					className: t.lead,
					children: u
				}) : null
			]
		}) : null,
		w ? /* @__PURE__ */ i("span", {
			className: t.text,
			children: [C ? /* @__PURE__ */ i("span", {
				className: t.heading,
				children: [c(f) ? /* @__PURE__ */ r("span", {
					className: t.primary,
					children: f
				}) : null, c(p) ? /* @__PURE__ */ i(n, { children: [" ", /* @__PURE__ */ r("span", {
					className: t.secondary,
					children: p
				})] }) : null]
			}) : null, c(m) ? /* @__PURE__ */ i(n, { children: [" ", /* @__PURE__ */ i("span", {
				className: t.bottom,
				children: [c(h) ? /* @__PURE__ */ r("span", {
					className: t.descriptionIcon,
					children: h
				}) : null, /* @__PURE__ */ r("span", {
					className: t.description,
					children: m
				})]
			})] }) : null]
		}) : null,
		E ? /* @__PURE__ */ i(n, { children: [" ", /* @__PURE__ */ i("span", {
			className: t.trail,
			children: [T ? /* @__PURE__ */ i("span", {
				className: t.trailHeading,
				children: [c(g) ? /* @__PURE__ */ r("span", {
					className: t.trailPrimary,
					children: g
				}) : null, c(_) ? /* @__PURE__ */ i(n, { children: [" ", /* @__PURE__ */ r("span", {
					className: t.secondary,
					children: _
				})] }) : null]
			}) : null, c(v) ? /* @__PURE__ */ i(n, { children: [" ", /* @__PURE__ */ i("span", {
				className: t.trailBottom,
				children: [c(y) ? /* @__PURE__ */ r("span", {
					className: t.descriptionIcon,
					children: y
				}) : null, /* @__PURE__ */ r("span", {
					className: t.trailDescription,
					children: v
				})]
			})] }) : null]
		})] }) : null,
		D ? /* @__PURE__ */ i(n, { children: [" ", /* @__PURE__ */ i("span", {
			className: t.right,
			children: [c(b) ? /* @__PURE__ */ r("span", {
				className: t.rightIcon,
				children: b
			}) : null, x]
		})] }) : null
	] });
}
export { u as ListItemContent, c as isFilled, a as listItemLeadSizes, s as splitListItemContent };

//# sourceMappingURL=content.js.map