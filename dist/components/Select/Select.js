"use client";
import { forwardRef as e, useId as ee } from "react";
import { Select as t } from "radix-ui";
import n from "clsx";
import { IconChevronDown as te } from "../../icons/generated/icons.js";
import { HintLabel as r } from "../HintLabel/HintLabel.js";
import { inputSizes as i } from "../Input/Input.js";
import a from "../Input/field.module.css.js";
import o from "../Input/Input.module.css.js";
import { InputLabel as ne } from "../InputLabel/InputLabel.js";
import s from "../Menu/Menu.module.css.js";
import { usePortalTheme as c } from "../../theme/usePortalTheme.js";
import { Scroller as re } from "../Scroller/Scroller.js";
import l from "./Select.module.css.js";
import { SelectItem as u } from "./SelectItem.js";
import { Fragment as ie, jsx as d, jsxs as f } from "react/jsx-runtime";
// src/components/Select/Select.tsx
var p = i, m = [
	"default",
	"dark",
	"focus",
	"primary-light"
], h = [
	"top",
	"right",
	"bottom",
	"left"
], g = [
	"start",
	"center",
	"end"
], _ = {
	default: void 0,
	dark: l.dark,
	focus: l.focus,
	"primary-light": l.primaryLight
}, v = (e) => e != null && e !== !1 && e !== "", ae = (...e) => e.filter(Boolean).join(" ") || void 0, y = e(function({ children: e, value: i, defaultValue: u, onValueChange: p, open: m, defaultOpen: h, onOpenChange: g, placeholder: y, name: b, form: x, required: S, autoComplete: C, disabled: w = !1, invalid: oe = !1, size: T = "md", variant: se = "default", fullWidth: ce = !1, leftIcon: E, imageSrc: D, secondaryText: O, rightIcon: k = /* @__PURE__ */ d(te, {}), label: A, labelSupportText: j, labelIcon: M, labelSize: N = "md", hint: P, hintSupportText: F, hintIcon: I, hintSize: L = "md", error: R, side: z, sideOffset: B, align: V, alignOffset: H, avoidCollisions: U, collisionPadding: le, container: W, dir: ue, className: de, style: fe, id: pe, "aria-label": G, "aria-labelledby": K, "aria-describedby": q, "aria-errormessage": me, ...he }, ge) {
	let _e = c(), J = ee(), Y = pe ?? `${J}-trigger`, X = v(A), Z = X ? `${J}-label` : void 0, Q = v(R), $ = Q || v(P) || v(F) ? `${J}-${Q ? "error" : "hint"}` : void 0, ve = !!D || v(E), ye = K ? { "aria-labelledby": K } : G ? { "aria-label": G } : { "aria-labelledby": Z ?? Y };
	return /* @__PURE__ */ f(t.Root, {
		value: i,
		defaultValue: u,
		onValueChange: p,
		open: m,
		defaultOpen: h,
		onOpenChange: g,
		name: b,
		form: x,
		required: S,
		autoComplete: C,
		disabled: w,
		dir: ue,
		children: [/* @__PURE__ */ f("div", {
			className: n(l.root, ce && l.fullWidth, de),
			style: fe,
			children: [
				X ? /* @__PURE__ */ d(ne, {
					id: Z,
					htmlFor: Y,
					size: N,
					supportText: j,
					icon: M,
					disabled: w,
					children: A
				}) : null,
				/* @__PURE__ */ f(t.Trigger, {
					ref: ge,
					id: Y,
					"aria-label": G,
					"aria-labelledby": K,
					"aria-invalid": oe || Q || void 0,
					"aria-describedby": ae(q, $),
					"aria-errormessage": Q ? $ : me,
					className: n(a.box, a[T], o.root, o[T], l.trigger, _[se]),
					...he,
					children: [
						ve ? /* @__PURE__ */ f("span", {
							className: o.left,
							children: [D ? /* @__PURE__ */ d("img", {
								className: o.image,
								src: D,
								alt: ""
							}) : null, E]
						}) : null,
						/* @__PURE__ */ f("span", {
							className: n(o.text, l.text),
							children: [/* @__PURE__ */ d("span", {
								className: l.value,
								children: /* @__PURE__ */ d(t.Value, { placeholder: y })
							}), v(O) ? /* @__PURE__ */ f(ie, { children: [" ", /* @__PURE__ */ d("span", {
								className: o.secondaryText,
								children: O
							})] }) : null]
						}),
						v(k) ? /* @__PURE__ */ d(t.Icon, {
							className: o.right,
							children: k
						}) : null
					]
				}),
				$ ? /* @__PURE__ */ d(r, {
					id: $,
					size: L,
					tone: Q ? "danger" : "default",
					supportText: F,
					icon: I,
					disabled: w,
					children: Q ? R : P
				}, $) : null
			]
		}), /* @__PURE__ */ d(t.Portal, {
			container: W,
			children: /* @__PURE__ */ d(t.Content, {
				..._e,
				...ye,
				position: "popper",
				side: z,
				sideOffset: B,
				align: V,
				alignOffset: H,
				avoidCollisions: U,
				collisionPadding: le,
				className: n(s.surface, l.content),
				children: /* @__PURE__ */ d(re, {
					className: s.scroller,
					focusable: !1,
					children: /* @__PURE__ */ d(t.Viewport, {
						className: s.list,
						style: {
							overflowX: "visible",
							overflowY: "visible"
						},
						children: e
					})
				})
			})
		})]
	});
});
y.displayName = "Select";
var b = Object.assign(y, { Item: u });
export { b as Select, g as selectAligns, h as selectSides, p as selectSizes, m as selectVariants };

//# sourceMappingURL=Select.js.map