"use client";
import { forwardRef as e, useCallback as t, useEffect as n, useLayoutEffect as r, useRef as i } from "react";
import a from "clsx";
import o from "./Checkbox.module.css.js";
import { jsx as s, jsxs as c } from "react/jsx-runtime";
// src/components/Checkbox/Checkbox.tsx
var l = [
	"sm",
	"md",
	"lg"
], u = "M8.738 1.608L3.883 6.724C3.715 6.901 3.487 7 3.25 7C3.012 7 2.785 6.901 2.618 6.724L0.261 4.238C-0.087 3.869 -0.087 3.273 0.262 2.905C0.613 2.538 1.178 2.539 1.527 2.906L3.251 4.725L7.473 0.276C7.822 -0.092 8.389 -0.092 8.738 0.276C9.087 0.644 9.087 1.24 8.738 1.608Z", d = typeof document > "u" ? n : r;
function f(e, t) {
	if (typeof e == "function") {
		let n = e(t);
		return typeof n == "function" ? n : void 0;
	}
	e && (e.current = t);
}
var p = e(function({ size: e = "md", indeterminate: n = !1, onChange: r, onCheckedChange: l, className: p, style: m, ...h }, g) {
	let _ = i(null), v = t((e) => {
		_.current = e;
		let t = f(g, e);
		return t ? () => {
			_.current = null, t();
		} : void 0;
	}, [g]);
	return d(() => {
		_.current && (_.current.indeterminate = n);
	}, [n]), /* @__PURE__ */ c("span", {
		className: a(o.root, o[e], p),
		style: m,
		children: [/* @__PURE__ */ s("input", {
			ref: v,
			type: "checkbox",
			className: o.input,
			onChange: (e) => {
				let t = e.currentTarget;
				r?.(e), l?.(t.checked), t.indeterminate = n;
			},
			...h
		}), /* @__PURE__ */ c("span", {
			className: o.box,
			"aria-hidden": "true",
			children: [/* @__PURE__ */ s("svg", {
				className: o.check,
				viewBox: "0 0 9 7",
				preserveAspectRatio: "none",
				focusable: "false",
				children: /* @__PURE__ */ s("path", { d: u })
			}), /* @__PURE__ */ s("span", { className: o.dash })]
		})]
	});
});
export { p as Checkbox, l as checkboxSizes };

//# sourceMappingURL=Checkbox.js.map