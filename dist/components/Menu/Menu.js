"use client";
import { createContext as e, forwardRef as t, useContext as n, useId as r, useRef as i } from "react";
import { DropdownMenu as a } from "radix-ui";
import o from "clsx";
import { Divider as s } from "../Divider/Divider.js";
import { ListItem as c } from "../ListItem/ListItem.js";
import { Scroller as l } from "../Scroller/Scroller.js";
import u from "./Menu.module.css.js";
import { usePortalTheme as d } from "../../theme/usePortalTheme.js";
import { jsx as f, jsxs as p } from "react/jsx-runtime";
// src/components/Menu/Menu.tsx
var m = [
	"top",
	"right",
	"bottom",
	"left"
], h = [
	"start",
	"center",
	"end"
], g = "[role^=\"menuitem\"]:not([data-disabled])", _ = "input:not([disabled]), textarea:not([disabled])", v = e(void 0);
function y({ children: e, ...t }) {
	let n = r();
	return /* @__PURE__ */ f(v.Provider, {
		value: n,
		children: /* @__PURE__ */ f(a.Root, {
			...t,
			children: e
		})
	});
}
y.displayName = "Menu";
var b = t(function({ children: e, disabled: t = !1, ...r }, i) {
	let o = n(v);
	return /* @__PURE__ */ f(a.Trigger, {
		ref: i,
		asChild: !0,
		id: o,
		disabled: t,
		...r,
		children: e
	});
}), x = t(function({ search: e, container: t, forceMount: r, className: s, children: c, onKeyDownCapture: m, "aria-label": h, "aria-labelledby": y, ...b }, x) {
	let S = d(), C = n(v), w = i(null), T = e != null && e !== !1, E = {
		"aria-label": h,
		"aria-labelledby": y ?? (h ? void 0 : C)
	}, D = T ? {
		role: "group",
		"aria-orientation": void 0
	} : void 0, O = T ? {
		role: "menu",
		...E
	} : void 0, k = (e) => {
		if (m?.(e), e.defaultPrevented || e.key !== "ArrowUp" || !T) return;
		let t = w.current?.querySelector(_);
		t && e.target === e.currentTarget.querySelector(g) && (e.preventDefault(), e.stopPropagation(), t.focus());
	}, A = (e) => {
		let t = e.currentTarget.closest("[data-radix-menu-content]");
		if (e.key !== "Tab" && e.key !== "Escape" && e.stopPropagation(), e.key === "ArrowDown") {
			let n = t?.querySelector(g);
			n && (e.preventDefault(), n.focus());
		}
	};
	return /* @__PURE__ */ f(a.Portal, {
		container: t,
		forceMount: r,
		children: /* @__PURE__ */ p(a.Content, {
			ref: x,
			...S,
			className: o(u.surface, u.content, s),
			onKeyDownCapture: k,
			...E,
			...D,
			...b,
			children: [T ? /* @__PURE__ */ f("div", {
				ref: w,
				className: u.search,
				onKeyDown: A,
				children: e
			}) : null, /* @__PURE__ */ f(l, {
				className: u.scroller,
				focusable: !1,
				children: /* @__PURE__ */ f("div", {
					className: u.list,
					...O,
					children: c
				})
			})]
		})
	});
}), S = t(function({ search: e, className: t, children: n, ...r }, i) {
	let a = e != null && e !== !1;
	return /* @__PURE__ */ p("div", {
		ref: i,
		className: o(u.surface, u.panel, t),
		...r,
		children: [a ? /* @__PURE__ */ f("div", {
			className: u.search,
			children: e
		}) : null, /* @__PURE__ */ f("div", {
			className: u.list,
			children: n
		})]
	});
}), C = t(function({ disabled: e = !1, onSelect: t, textValue: n, className: r, ...i }, o) {
	return /* @__PURE__ */ f(a.Item, {
		asChild: !0,
		disabled: e,
		onSelect: t,
		textValue: n,
		children: /* @__PURE__ */ f(c, {
			ref: o,
			variant: "menu",
			interactive: !0,
			className: r,
			...i
		})
	});
}), w = t(function({ ends: e = "rounded", ...t }, n) {
	return /* @__PURE__ */ f(a.Separator, {
		asChild: !0,
		children: /* @__PURE__ */ f(s, {
			ref: n,
			ends: e,
			...t
		})
	});
}), T = Object.assign(y, {
	Trigger: b,
	Content: x,
	Item: C,
	Separator: w
});
export { T as Menu, x as MenuContent, C as MenuItem, S as MenuPanel, w as MenuSeparator, b as MenuTrigger, h as menuAligns, m as menuSides };

//# sourceMappingURL=Menu.js.map