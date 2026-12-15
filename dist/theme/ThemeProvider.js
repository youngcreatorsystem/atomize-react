"use client";
import { createContext as e, forwardRef as t, useContext as n, useMemo as r } from "react";
import { Slot as i } from "radix-ui";
import { defaultTheme as a, themeAttributes as o } from "./attributes.js";
import { jsx as s } from "react/jsx-runtime";
// src/theme/ThemeProvider.tsx
var c = e(a), l = () => n(c), u = t(function({ theme: e, brand: t, accent: n, radius: a, typeface: u, asChild: d = !1, children: f, ...p }, m) {
	let h = l(), g = r(() => ({
		theme: e ?? h.theme,
		brand: t ?? h.brand,
		accent: n ?? h.accent,
		radius: a ?? h.radius,
		typeface: u ?? h.typeface
	}), [
		e,
		t,
		n,
		a,
		u,
		h
	]), _ = d ? i.Root : "div";
	return /* @__PURE__ */ s(c.Provider, {
		value: g,
		children: /* @__PURE__ */ s(_, {
			ref: m,
			...o(g),
			...p,
			children: f
		})
	});
});
export { u as ThemeProvider, a as defaultTheme, o as themeAttributes, l as useTheme };

//# sourceMappingURL=ThemeProvider.js.map