"use client";
import { createContext as e, forwardRef as t, useContext as n, useId as r, useMemo as i, useRef as a, useState as o } from "react";
import { Portal as s, Toast as c } from "radix-ui";
import l from "clsx";
import { IconCross as u } from "../../icons/generated/icons.js";
import { usePortalTheme as d } from "../../theme/usePortalTheme.js";
import { FeatureIcon as f } from "../FeatureIcon/FeatureIcon.js";
import { IconButton as p } from "../IconButton/IconButton.js";
import m from "./Toast.module.css.js";
import { Fragment as h, jsx as g, jsxs as _ } from "react/jsx-runtime";
// src/components/Toast/Toast.tsx
var v = [
	"default",
	"info",
	"success",
	"warning",
	"danger"
], y = ["foreground", "background"], b = [
	"top-left",
	"top-center",
	"top-right",
	"bottom-left",
	"bottom-center",
	"bottom-right"
], x = [
	"up",
	"down",
	"left",
	"right"
], S = e(null), C = (e) => e != null && e !== !1 && e !== "";
function w({ title: e, secondaryText: t, description: n, supportText: r, icon: i, actions: a, titleId: o, close: s }) {
	return /* @__PURE__ */ _(h, { children: [/* @__PURE__ */ _("div", {
		className: m.card,
		children: [
			C(i) ? /* @__PURE__ */ g(f, {
				variant: "primary-light",
				size: "xs",
				className: m.icon,
				children: i
			}) : null,
			/* @__PURE__ */ _("div", {
				className: m.body,
				children: [
					/* @__PURE__ */ _("div", {
						className: m.text,
						children: [/* @__PURE__ */ _("div", {
							className: m.heading,
							children: [/* @__PURE__ */ g("div", {
								id: o,
								className: m.title,
								children: e
							}), C(t) ? /* @__PURE__ */ _(h, { children: [" ", /* @__PURE__ */ g("div", {
								className: m.secondaryText,
								children: t
							})] }) : null]
						}), C(n) ? /* @__PURE__ */ _(h, { children: [" ", /* @__PURE__ */ g("div", {
							className: m.description,
							children: n
						})] }) : null]
					}),
					" ",
					C(a) ? /* @__PURE__ */ g("div", {
						className: m.actions,
						children: a
					}) : null
				]
			}),
			s
		]
	}), C(r) ? /* @__PURE__ */ _(h, { children: [" ", /* @__PURE__ */ g("div", {
		className: m.supportText,
		children: r
	})] }) : null] });
}
var T = (e) => e !== "default" && [m.toned, m[e]], E = t(function({ tone: e = "default", title: t, secondaryText: i, description: a, supportText: o, icon: s, actions: d, closable: f = !0, closeLabel: h = "Close", className: _, ...v }, y) {
	let b = r();
	if (!n(S)) throw Error("<Toast> must be rendered inside a <Toaster>.");
	return /* @__PURE__ */ g(c.Root, {
		ref: y,
		className: l(m.root, T(e), _),
		...v,
		children: /* @__PURE__ */ g(w, {
			title: t,
			secondaryText: i,
			description: a,
			supportText: o,
			icon: s,
			actions: d,
			titleId: b,
			close: f ? /* @__PURE__ */ g(c.Close, {
				asChild: !0,
				children: /* @__PURE__ */ g(p, {
					variant: "tertiary",
					size: "sm",
					"aria-label": h,
					"aria-describedby": b,
					children: /* @__PURE__ */ g(u, {})
				})
			}) : null
		})
	});
}), D = t(function({ tone: e = "default", title: t, secondaryText: n, description: i, supportText: a, icon: o, actions: s, closable: c = !0, closeLabel: d = "Close", onClose: f, className: h, ..._ }, v) {
	let y = r();
	return /* @__PURE__ */ g("div", {
		ref: v,
		className: l(m.root, T(e), h),
		..._,
		children: /* @__PURE__ */ g(w, {
			title: t,
			secondaryText: n,
			description: i,
			supportText: a,
			icon: o,
			actions: s,
			titleId: y,
			close: c ? /* @__PURE__ */ g(p, {
				variant: "tertiary",
				size: "sm",
				"aria-label": d,
				"aria-describedby": y,
				onClick: f,
				children: /* @__PURE__ */ g(u, {})
			}) : null
		})
	});
}), O = t(function({ altText: e, children: t, ...n }, r) {
	return /* @__PURE__ */ g(c.Action, {
		ref: r,
		asChild: !0,
		altText: e,
		...n,
		children: t
	});
}), k = Object.assign(E, { Action: O });
function A() {
	let e = n(S);
	if (!e) throw Error("useToast must be used inside a <Toaster>.");
	return e;
}
var j = {
	"top-left": m.topLeft,
	"top-center": m.topCenter,
	"top-right": m.topRight,
	"bottom-left": m.bottomLeft,
	"bottom-center": m.bottomCenter,
	"bottom-right": m.bottomRight
}, M = {
	"top-left": "left",
	"top-center": "up",
	"top-right": "right",
	"bottom-left": "left",
	"bottom-center": "down",
	"bottom-right": "right"
}, N = t(function({ children: e, position: t = "bottom-right", duration: n = 5e3, swipeDirection: u, swipeThreshold: f = 50, label: p = "Notification", hotkey: h, viewportLabel: v, container: y, className: b, ...x }, C) {
	let [w, T] = o([]), E = r(), D = a(0), O = d(), A = i(() => ({
		toast(e) {
			D.current += 1;
			let t = e.id ?? `${E}toast-${D.current}`, n = {
				id: t,
				options: e
			};
			return T((e) => e.some((e) => e.id === t) ? e.map((e) => e.id === t ? n : e) : [...e, n]), t;
		},
		dismiss(e) {
			T((t) => e === void 0 ? [] : t.filter((t) => t.id !== e));
		}
	}), [E]);
	return /* @__PURE__ */ g(S.Provider, {
		value: A,
		children: /* @__PURE__ */ _(c.Provider, {
			label: p,
			duration: n,
			swipeDirection: u ?? M[t],
			swipeThreshold: f,
			children: [
				e,
				w.map(({ id: e, options: { id: t, onOpenChange: n, ...r } }) => /* @__PURE__ */ g(k, {
					...r,
					onOpenChange: (t) => {
						n?.(t), t || A.dismiss(e);
					}
				}, e)),
				/* @__PURE__ */ g(s.Root, {
					asChild: !0,
					container: y,
					children: /* @__PURE__ */ g(c.Viewport, {
						ref: C,
						hotkey: h,
						label: v,
						className: l(m.viewport, j[t], b),
						...O,
						...x
					})
				})
			]
		})
	});
});
export { k as Toast, O as ToastAction, D as ToastCard, N as Toaster, v as toastTones, y as toastTypes, b as toasterPositions, x as toasterSwipeDirections, A as useToast };

//# sourceMappingURL=Toast.js.map