"use client";
import { Children as e, cloneElement as t, createContext as n, forwardRef as r, isValidElement as i, useCallback as a, useContext as o, useEffect as s, useId as c, useMemo as l, useRef as u, useState as d } from "react";
import f from "clsx";
import { IconPanel as p } from "../../icons/generated/icons.js";
import { Button as m } from "../Button/Button.js";
import { IconButton as h } from "../IconButton/IconButton.js";
import { ListItem as g } from "../ListItem/ListItem.js";
import { Scroller as _ } from "../Scroller/Scroller.js";
import { SidebarNav as v } from "../SidebarNav/SidebarNav.js";
import { Switcher as y } from "../Switcher/Switcher.js";
import { getSlotChild as b } from "../../utils/lazyChildren.js";
import x from "./Sidebar.module.css.js";
import { Fragment as S, jsx as C, jsxs as w } from "react/jsx-runtime";
// src/components/Sidebar/Sidebar.tsx
var T = n({
	collapsed: !1,
	setCollapsed: () => {},
	activeVariant: "tertiary"
});
function E() {
	let { collapsed: e, setCollapsed: t } = o(T);
	return {
		collapsed: e,
		setCollapsed: t
	};
}
var D = (e) => e != null && e !== !1 && e !== "", O = r(function({ collapsed: e, defaultCollapsed: t = !1, onCollapsedChange: n, logo: r, title: i, collapseIcon: o = /* @__PURE__ */ C(p, {}), collapseLabel: m = "Collapse sidebar", expandLabel: v = "Expand sidebar", actions: y, footer: b, profile: S, activeVariant: E = "tertiary", "aria-label": O = "Sidebar", id: k, className: A, children: j, ...M }, N) {
	let P = c(), F = k ?? P, [I, L] = d(t), R = e !== void 0, z = R ? e : I, B = a((e) => {
		R || L(e), n?.(e);
	}, [R, n]), V = l(() => ({
		collapsed: z,
		setCollapsed: B,
		activeVariant: E
	}), [
		z,
		B,
		E
	]), H = u(null), U = u(null), W = () => {
		U.current = document.activeElement === H.current ? !z : null, B(!z);
	};
	s(() => {
		U.current === z && H.current?.focus(), U.current = null;
	}, [z]);
	let G = D(r), K = G ? /* @__PURE__ */ C("span", {
		className: x.logo,
		children: r
	}) : void 0;
	return /* @__PURE__ */ C("aside", {
		ref: N,
		id: F,
		"aria-label": O,
		"data-state": z ? "collapsed" : "expanded",
		className: f(x.root, z && x.collapsed, A),
		...M,
		children: /* @__PURE__ */ w(T.Provider, {
			value: V,
			children: [/* @__PURE__ */ w("div", {
				className: x.top,
				children: [
					/* @__PURE__ */ C("div", {
						className: x.header,
						children: /* @__PURE__ */ C("div", {
							className: x.brand,
							children: z ? /* @__PURE__ */ C(g, {
								asChild: !0,
								size: "md",
								className: x.brandRow,
								lead: K,
								leftIcon: G ? void 0 : o,
								children: /* @__PURE__ */ C("button", {
									ref: H,
									type: "button",
									"aria-label": v,
									"aria-expanded": !1,
									"aria-controls": F,
									onClick: W
								})
							}) : /* @__PURE__ */ C(g, {
								size: "md",
								leadSize: "lg",
								className: x.brandRow,
								lead: K,
								right: /* @__PURE__ */ C(h, {
									ref: H,
									variant: "tertiary",
									size: "sm",
									"aria-label": m,
									"aria-expanded": !0,
									"aria-controls": F,
									onClick: W,
									children: o
								}),
								children: i
							})
						})
					}),
					D(y) ? /* @__PURE__ */ C("div", {
						className: x.actions,
						children: y
					}) : null,
					/* @__PURE__ */ C(_, {
						className: x.scroller,
						focusable: !1,
						children: /* @__PURE__ */ C("div", {
							className: x.sections,
							children: j
						})
					})
				]
			}), D(b) || D(S) ? /* @__PURE__ */ w("div", {
				className: x.bottom,
				children: [D(b) ? /* @__PURE__ */ C("div", {
					className: x.footer,
					children: b
				}) : null, D(S) ? /* @__PURE__ */ C("div", {
					className: x.profile,
					children: S
				}) : null]
			}) : null]
		})
	});
}), k = r(function({ heading: e, "aria-label": t, "aria-labelledby": n, className: r, children: i, ...a }, s) {
	let { collapsed: l, activeVariant: u } = o(T), d = c(), p = D(e), m = n ?? (p && !t ? d : void 0);
	return /* @__PURE__ */ w("div", {
		ref: s,
		className: f(x.section, r),
		...a,
		children: [p ? /* @__PURE__ */ C("div", {
			className: x.heading,
			children: /* @__PURE__ */ C("span", {
				id: d,
				className: l ? x.srOnly : x.headingText,
				children: e
			})
		}) : null, /* @__PURE__ */ C(v, {
			size: "md",
			activeVariant: u,
			"aria-label": t,
			"aria-labelledby": m,
			children: i
		})]
	});
}), A = r(function(e, n) {
	let { collapsed: r } = o(T);
	if (!r) return /* @__PURE__ */ C(v.Item, {
		ref: n,
		...e
	});
	let { leftIcon: i, rightIcon: a, secondaryText: s, tag: c, asChild: l = !1, children: u, ...d } = e, f = b(l, u), p = f ? f.props.children : u, m = D(i), h = /* @__PURE__ */ w(S, { children: [D(s) ? /* @__PURE__ */ w(S, { children: [" ", s] }) : null, D(c) ? /* @__PURE__ */ w(S, { children: [" ", c] }) : null] }), g = D(s) || D(c), _ = m ? /* @__PURE__ */ w(S, { children: [i, /* @__PURE__ */ w("span", {
		className: x.srOnly,
		children: [p, h]
	})] }) : void 0, y = m ? null : g ? /* @__PURE__ */ w(S, { children: [
		p,
		" ",
		/* @__PURE__ */ C("span", {
			className: x.srOnly,
			children: h
		})
	] }) : p;
	return f ? /* @__PURE__ */ C(v.Item, {
		ref: n,
		asChild: !0,
		leftIcon: _,
		...d,
		children: t(f, void 0, y)
	}) : /* @__PURE__ */ C(v.Item, {
		ref: n,
		leftIcon: _,
		...d,
		children: y
	});
}), j = r(function({ icon: e, variant: t = "primary", "aria-label": n, children: r, ...i }, a) {
	let { collapsed: s } = o(T);
	return s ? /* @__PURE__ */ C(h, {
		ref: a,
		variant: t,
		size: "md",
		"aria-label": n ?? (typeof r == "string" ? r : ""),
		...i,
		children: e
	}) : /* @__PURE__ */ C(m, {
		ref: a,
		variant: t,
		size: "md",
		fullWidth: !0,
		rightIcon: e,
		...i,
		children: r
	});
}), M = r(function({ label: t = "Theme", value: n, defaultValue: r, onValueChange: a, name: s, form: l, disabled: u, className: p, children: m, ...h }, g) {
	let { collapsed: _ } = o(T), v = c(), [b, S] = d(r), E = n ?? b, D = (e) => {
		S(e), a?.(e);
	}, O = e.toArray(m), k = O.find((e) => i(e) && e.props.value === E) ?? O[0];
	return /* @__PURE__ */ w("div", {
		ref: g,
		className: f(x.theme, p),
		...h,
		children: [/* @__PURE__ */ C("span", {
			id: v,
			className: _ ? x.srOnly : x.themeLabel,
			children: t
		}), /* @__PURE__ */ C(y, {
			className: x.switcher,
			variant: "default",
			size: "sm",
			"aria-labelledby": v,
			value: n,
			defaultValue: r,
			onValueChange: D,
			name: s,
			form: l,
			disabled: u,
			children: _ ? k : O
		})]
	});
}), N = Object.assign(O, {
	Section: k,
	Item: A,
	Action: j,
	Theme: M
});
export { N as Sidebar, j as SidebarAction, A as SidebarItem, k as SidebarSection, M as SidebarTheme, E as useSidebar };

//# sourceMappingURL=Sidebar.js.map