"use client";
import { createContext as e, forwardRef as t, useCallback as n, useContext as r, useEffect as i, useId as a, useMemo as o, useRef as s, useState as c } from "react";
import { Dialog as l } from "radix-ui";
import u from "clsx";
import { IconChevronLeft as d, IconCross as f } from "../../icons/generated/icons.js";
import { usePortalTheme as p } from "../../theme/usePortalTheme.js";
import { Button as m } from "../Button/Button.js";
import { FeatureIcon as h } from "../FeatureIcon/FeatureIcon.js";
import { IconButton as g } from "../IconButton/IconButton.js";
import { ModalDragger as _ } from "../ModalDragger/ModalDragger.js";
import { ModalOverlay as v } from "../ModalOverlay/ModalOverlay.js";
import { Scroller as y } from "../Scroller/Scroller.js";
import b from "./Modal.module.css.js";
import { Fragment as x, jsx as S, jsxs as C } from "react/jsx-runtime";
// src/components/Modal/Modal.tsx
var w = ["compact", "large"], T = [
	"auto",
	"desktop",
	"mobile"
], E = ["compact", "large"], D = [
	"sm",
	"md",
	"lg"
], O = [
	"horizontal-ctas",
	"vertical-ctas",
	"cta-group"
], k = (e) => e != null && e !== !1 && e !== "";
function A(e, t) {
	typeof e == "function" ? e(t) : e && (e.current = t);
}
var j = e({
	size: "compact",
	titleId: void 0,
	registerTitle: () => {}
}), M = function({ open: e, defaultOpen: t, onOpenChange: n, children: r }) {
	return /* @__PURE__ */ S(l.Root, {
		open: e,
		defaultOpen: t,
		onOpenChange: n,
		children: r
	});
}, N = t(function(e, t) {
	return /* @__PURE__ */ S(l.Trigger, {
		ref: t,
		...e
	});
}), P = t(function(e, t) {
	return /* @__PURE__ */ S(l.Close, {
		ref: t,
		...e
	});
}), F = t(function({ size: e = "compact", layout: t = "auto", container: n, className: r, children: i, ...a }, s) {
	let d = p(), [f, m] = c(), h = o(() => ({
		size: e,
		titleId: f,
		registerTitle: m
	}), [e, f]);
	return /* @__PURE__ */ C(l.Portal, {
		container: n,
		children: [/* @__PURE__ */ S(l.Overlay, {
			asChild: !0,
			children: /* @__PURE__ */ S(v, {
				...d,
				className: b.overlay
			})
		}), /* @__PURE__ */ S(l.Content, {
			ref: s,
			...d,
			"data-size": e,
			"data-layout": t,
			className: u(b.content, b[e], b[t], r),
			...a,
			children: /* @__PURE__ */ S(j.Provider, {
				value: h,
				children: i
			})
		})]
	});
}), I = {
	compact: b.spacingCompact,
	large: b.spacingLarge
}, L = t(function({ spacing: e, icon: t, onBack: n, backLabel: i = "Back", closeButton: a = !0, closeLabel: o = "Close", className: s, children: c, ...p }, v) {
	let { size: y } = r(j), x = e ?? y, w = x === "large";
	return /* @__PURE__ */ C("div", {
		ref: v,
		"data-spacing": x,
		className: u(b.header, I[x], s),
		...p,
		children: [
			/* @__PURE__ */ S(_, { className: b.dragger }),
			n ? /* @__PURE__ */ S(m, {
				className: b.back,
				variant: "secondary",
				size: w ? "md" : "sm",
				leftIcon: /* @__PURE__ */ S(d, {}),
				onClick: n,
				children: i
			}) : null,
			a ? /* @__PURE__ */ S(l.Close, {
				asChild: !0,
				children: /* @__PURE__ */ S(g, {
					className: b.close,
					variant: "secondary",
					size: "sm",
					"aria-label": o,
					children: /* @__PURE__ */ S(f, {})
				})
			}) : null,
			k(t) ? /* @__PURE__ */ S("span", {
				className: b.headerIcon,
				children: /* @__PURE__ */ S(h, {
					variant: "primary-light",
					size: w ? "xl" : "md",
					children: t
				})
			}) : null,
			k(c) ? /* @__PURE__ */ S("div", {
				className: b.headerText,
				children: c
			}) : null
		]
	});
}), R = {
	sm: b.titleSm,
	md: b.titleMd,
	lg: b.titleLg
}, z = t(function({ size: e = "md", icon: t, visuallyHidden: n = !1, id: o, className: s, children: c, ...d }, f) {
	let p = a(), m = o ?? p, { registerTitle: h } = r(j);
	i(() => (h(m), () => h(void 0)), [m, h]);
	let g = e === "md" && k(t);
	return /* @__PURE__ */ S(l.Title, {
		ref: f,
		id: m,
		className: u(b.title, R[e], g && b.titleWithIcon, n && b.visuallyHidden, s),
		...d,
		children: g ? /* @__PURE__ */ C(x, { children: [/* @__PURE__ */ S("span", {
			className: b.titleIcon,
			children: t
		}), /* @__PURE__ */ S("span", {
			className: b.titleText,
			children: c
		})] }) : c
	});
}), B = t(function({ link: e, visuallyHidden: t = !1, className: n, children: r, ...i }, a) {
	return /* @__PURE__ */ C(l.Description, {
		ref: a,
		className: u(b.description, t && b.visuallyHidden, n),
		...i,
		children: [r, k(e) ? /* @__PURE__ */ S("span", {
			className: u(b.link, k(r) && b.linkAfterText),
			children: e
		}) : null]
	});
}), V = t(function({ type: e = "auto", viewportRef: t, "aria-label": a, "aria-labelledby": o, className: l, children: d, ...f }, p) {
	let { titleId: m } = r(j), [h, g] = c(null), _ = s(null), [v, x] = c(!1), C = n((e) => {
		g(e), A(t, e);
	}, [t]);
	return i(() => {
		if (!h || typeof ResizeObserver > "u") return;
		let e = () => x(h.scrollHeight > h.clientHeight), t = new ResizeObserver(e);
		return t.observe(h), _.current && t.observe(_.current), e(), () => t.disconnect();
	}, [h]), /* @__PURE__ */ S(y, {
		ref: p,
		type: e,
		viewportRef: C,
		focusable: v,
		"aria-label": a,
		"aria-labelledby": o ?? (v && !(a || o) ? m : void 0),
		className: u(b.body, l),
		...f,
		children: /* @__PURE__ */ S("div", {
			ref: _,
			className: b.bodyContent,
			children: d
		})
	});
}), H = {
	"horizontal-ctas": b.horizontalCtas,
	"vertical-ctas": b.verticalCtas,
	"cta-group": b.ctaGroup
}, U = t(function({ variant: e = "vertical-ctas", left: t, description: n, link: r, className: i, children: a, ...o }, s) {
	let c = e === "cta-group", l = !c && (k(n) || k(r));
	return /* @__PURE__ */ C("div", {
		ref: s,
		"data-variant": e,
		className: u(b.actions, H[e], i),
		...o,
		children: [
			c && k(t) ? /* @__PURE__ */ S("div", {
				className: b.left,
				children: t
			}) : null,
			k(a) ? /* @__PURE__ */ S("div", {
				className: b.ctas,
				children: a
			}) : null,
			l ? /* @__PURE__ */ C("p", {
				className: b.note,
				children: [n, k(r) ? /* @__PURE__ */ S("span", {
					className: u(b.link, k(n) && b.linkAfterText),
					children: r
				}) : null]
			}) : null
		]
	});
}), W = Object.assign(M, {
	Trigger: N,
	Content: F,
	Header: L,
	Title: z,
	Description: B,
	Body: V,
	Actions: U,
	Close: P
});
export { W as Modal, U as ModalActions, V as ModalBody, P as ModalClose, F as ModalContent, B as ModalDescription, L as ModalHeader, z as ModalTitle, N as ModalTrigger, O as modalActionsVariants, E as modalHeaderSpacings, T as modalLayouts, w as modalSizes, D as modalTitleSizes };

//# sourceMappingURL=Modal.js.map