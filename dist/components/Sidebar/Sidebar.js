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
import b from "./Sidebar.module.css.js";
import { Fragment as x, jsx as S, jsxs as C } from "react/jsx-runtime";
// src/components/Sidebar/Sidebar.tsx
var w = n({
	collapsed: !1,
	setCollapsed: () => {},
	activeVariant: "tertiary"
});
function T() {
	let { collapsed: e, setCollapsed: t } = o(w);
	return {
		collapsed: e,
		setCollapsed: t
	};
}
var E = (e) => e != null && e !== !1 && e !== "", D = r(function({ collapsed: e, defaultCollapsed: t = !1, onCollapsedChange: n, logo: r, title: i, collapseIcon: o = /* @__PURE__ */ S(p, {}), collapseLabel: m = "Collapse sidebar", expandLabel: v = "Expand sidebar", actions: y, footer: x, profile: T, activeVariant: D = "tertiary", "aria-label": O = "Sidebar", id: k, className: A, children: j, ...M }, N) {
	let P = c(), F = k ?? P, [I, L] = d(t), R = e !== void 0, z = R ? e : I, B = a((e) => {
		R || L(e), n?.(e);
	}, [R, n]), V = l(() => ({
		collapsed: z,
		setCollapsed: B,
		activeVariant: D
	}), [
		z,
		B,
		D
	]), H = u(null), U = u(null), W = () => {
		U.current = document.activeElement === H.current ? !z : null, B(!z);
	};
	s(() => {
		U.current === z && H.current?.focus(), U.current = null;
	}, [z]);
	let G = E(r), K = G ? /* @__PURE__ */ S("span", {
		className: b.logo,
		children: r
	}) : void 0;
	return /* @__PURE__ */ S("aside", {
		ref: N,
		id: F,
		"aria-label": O,
		"data-state": z ? "collapsed" : "expanded",
		className: f(b.root, z && b.collapsed, A),
		...M,
		children: /* @__PURE__ */ C(w.Provider, {
			value: V,
			children: [/* @__PURE__ */ C("div", {
				className: b.top,
				children: [
					/* @__PURE__ */ S("div", {
						className: b.header,
						children: /* @__PURE__ */ S("div", {
							className: b.brand,
							children: z ? /* @__PURE__ */ S(g, {
								asChild: !0,
								size: "md",
								className: b.brandRow,
								lead: K,
								leftIcon: G ? void 0 : o,
								children: /* @__PURE__ */ S("button", {
									ref: H,
									type: "button",
									"aria-label": v,
									"aria-expanded": !1,
									"aria-controls": F,
									onClick: W
								})
							}) : /* @__PURE__ */ S(g, {
								size: "md",
								leadSize: "lg",
								className: b.brandRow,
								lead: K,
								right: /* @__PURE__ */ S(h, {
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
					E(y) ? /* @__PURE__ */ S("div", {
						className: b.actions,
						children: y
					}) : null,
					/* @__PURE__ */ S(_, {
						className: b.scroller,
						focusable: !1,
						children: /* @__PURE__ */ S("div", {
							className: b.sections,
							children: j
						})
					})
				]
			}), E(x) || E(T) ? /* @__PURE__ */ C("div", {
				className: b.bottom,
				children: [E(x) ? /* @__PURE__ */ S("div", {
					className: b.footer,
					children: x
				}) : null, E(T) ? /* @__PURE__ */ S("div", {
					className: b.profile,
					children: T
				}) : null]
			}) : null]
		})
	});
}), O = r(function({ heading: e, "aria-label": t, "aria-labelledby": n, className: r, children: i, ...a }, s) {
	let { collapsed: l, activeVariant: u } = o(w), d = c(), p = E(e), m = n ?? (p && !t ? d : void 0);
	return /* @__PURE__ */ C("div", {
		ref: s,
		className: f(b.section, r),
		...a,
		children: [p ? /* @__PURE__ */ S("div", {
			className: b.heading,
			children: /* @__PURE__ */ S("span", {
				id: d,
				className: l ? b.srOnly : b.headingText,
				children: e
			})
		}) : null, /* @__PURE__ */ S(v, {
			size: "md",
			activeVariant: u,
			"aria-label": t,
			"aria-labelledby": m,
			children: i
		})]
	});
}), k = r(function(e, n) {
	let { collapsed: r } = o(w);
	if (!r) return /* @__PURE__ */ S(v.Item, {
		ref: n,
		...e
	});
	let { leftIcon: a, rightIcon: s, secondaryText: c, tag: l, asChild: u = !1, children: d, ...f } = e, p = u && i(d) ? d : null, m = p ? p.props.children : d, h = E(a), g = /* @__PURE__ */ C(x, { children: [E(c) ? /* @__PURE__ */ C(x, { children: [" ", c] }) : null, E(l) ? /* @__PURE__ */ C(x, { children: [" ", l] }) : null] }), _ = E(c) || E(l), y = h ? /* @__PURE__ */ C(x, { children: [a, /* @__PURE__ */ C("span", {
		className: b.srOnly,
		children: [m, g]
	})] }) : void 0, T = h ? null : _ ? /* @__PURE__ */ C(x, { children: [
		m,
		" ",
		/* @__PURE__ */ S("span", {
			className: b.srOnly,
			children: g
		})
	] }) : m;
	return p ? /* @__PURE__ */ S(v.Item, {
		ref: n,
		asChild: !0,
		leftIcon: y,
		...f,
		children: t(p, void 0, T)
	}) : /* @__PURE__ */ S(v.Item, {
		ref: n,
		leftIcon: y,
		...f,
		children: T
	});
}), A = r(function({ icon: e, variant: t = "primary", "aria-label": n, children: r, ...i }, a) {
	let { collapsed: s } = o(w);
	return s ? /* @__PURE__ */ S(h, {
		ref: a,
		variant: t,
		size: "md",
		"aria-label": n ?? (typeof r == "string" ? r : ""),
		...i,
		children: e
	}) : /* @__PURE__ */ S(m, {
		ref: a,
		variant: t,
		size: "md",
		fullWidth: !0,
		rightIcon: e,
		...i,
		children: r
	});
}), j = r(function({ label: t = "Theme", value: n, defaultValue: r, onValueChange: a, name: s, form: l, disabled: u, className: p, children: m, ...h }, g) {
	let { collapsed: _ } = o(w), v = c(), [x, T] = d(r), E = n ?? x, D = (e) => {
		T(e), a?.(e);
	}, O = e.toArray(m), k = O.find((e) => i(e) && e.props.value === E) ?? O[0];
	return /* @__PURE__ */ C("div", {
		ref: g,
		className: f(b.theme, p),
		...h,
		children: [/* @__PURE__ */ S("span", {
			id: v,
			className: _ ? b.srOnly : b.themeLabel,
			children: t
		}), /* @__PURE__ */ S(y, {
			className: b.switcher,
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
}), M = Object.assign(D, {
	Section: O,
	Item: k,
	Action: A,
	Theme: j
});
export { M as Sidebar, A as SidebarAction, k as SidebarItem, O as SidebarSection, j as SidebarTheme, T as useSidebar };

//# sourceMappingURL=Sidebar.js.map