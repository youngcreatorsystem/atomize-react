"use client";
import { Children as e, Fragment as t, createElement as n, forwardRef as r, isValidElement as i, useId as a } from "react";
import o from "clsx";
import { IconVerificationTick as s } from "../../icons/generated/icons.js";
import { FeatureIcon as c } from "../FeatureIcon/FeatureIcon.js";
import { Tag as l } from "../Tag/Tag.js";
import u from "./PriceCard.module.css.js";
import { Fragment as d, jsx as f, jsxs as p } from "react/jsx-runtime";
// src/components/PriceCard/PriceCard.tsx
var m = ["1", "2"], h = ["stacked", "inline"], g = [
	1,
	2,
	3,
	4,
	5,
	6
], _ = (e) => e != null && e !== !1 && e !== "";
function v(n) {
	return e.toArray(n).flatMap((e) => i(e) && e.type === t ? v(e.props.children) : [e]);
}
var y = r(function({ variant: e = "1", name: t, headingLevel: r = 3, description: m, price: h, period: g, emoji: y, icon: b, recommended: x, subHeader: S, actions: C, actionsLayout: w = "stacked", actionDescription: T, className: E, children: D, ...O }, k) {
	let A = a(), j = v(D), M = _(y), N = _(b), P = e === "1" && _(T), F = _(C) || P ? /* @__PURE__ */ p("div", {
		className: u.actions,
		children: [P ? /* @__PURE__ */ f("p", {
			className: u.actionDescription,
			children: T
		}) : null, _(C) ? /* @__PURE__ */ f("div", {
			className: o(u.ctas, w === "inline" ? u.inline : u.stacked),
			children: C
		}) : null]
	}) : null;
	return /* @__PURE__ */ p("article", {
		ref: k,
		"aria-labelledby": O["aria-label"] === void 0 ? A : void 0,
		className: o(u.root, e === "2" ? u.type2 : u.type1, E),
		...O,
		children: [
			/* @__PURE__ */ p("header", {
				className: u.header,
				children: [
					M || N ? /* @__PURE__ */ p("div", {
						className: u.icon,
						"data-az-radius": "round",
						children: [M ? /* @__PURE__ */ f("span", {
							className: u.emoji,
							"aria-hidden": "true",
							children: y
						}) : null, N ? /* @__PURE__ */ f(c, {
							variant: "tertiary",
							size: "md",
							children: b
						}) : null]
					}) : null,
					/* @__PURE__ */ p("div", {
						className: o(u.headerText, _(x) && !M && !N && u.belowTag),
						children: [/* @__PURE__ */ p("div", {
							className: u.info,
							children: [n(`h${r}`, {
								id: A,
								className: u.name
							}, t), _(m) ? /* @__PURE__ */ f("p", {
								className: u.description,
								children: m
							}) : null]
						}), /* @__PURE__ */ p("p", {
							className: u.price,
							children: [/* @__PURE__ */ f("span", {
								className: u.amount,
								children: h
							}), _(g) ? /* @__PURE__ */ p(d, { children: [" ", /* @__PURE__ */ f("span", {
								className: u.period,
								children: g
							})] }) : null]
						})]
					}),
					_(x) ? /* @__PURE__ */ f("span", {
						className: u.recommended,
						"data-az-radius": "round",
						children: /* @__PURE__ */ f(l, {
							variant: "primary-light",
							size: "md",
							rightIcon: /* @__PURE__ */ f(s, {}),
							children: x
						})
					}) : null
				]
			}),
			e === "2" ? F : null,
			_(S) ? /* @__PURE__ */ f("p", {
				className: u.subHeader,
				children: S
			}) : null,
			j.length > 0 ? /* @__PURE__ */ f("ul", {
				className: u.features,
				children: j.map((e, t) => /* @__PURE__ */ f("li", { children: e }, i(e) && e.key !== null ? e.key : t))
			}) : null,
			e === "1" ? F : null
		]
	});
});
export { y as PriceCard, h as priceCardActionsLayouts, g as priceCardHeadingLevels, m as priceCardVariants };

//# sourceMappingURL=PriceCard.js.map