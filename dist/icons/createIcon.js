import { forwardRef as e, useId as t } from "react";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
// src/icons/createIcon.tsx
var i = "var(--az-icon-size, 1.5rem)";
function a(a, o, s = [24, 24], c) {
	let l = e(function({ size: e, label: a, style: l, ...u }, d) {
		let f = t(), p = e === void 0 ? i : typeof e == "number" ? `${e}px` : e;
		return /* @__PURE__ */ r("svg", {
			ref: d,
			xmlns: "http://www.w3.org/2000/svg",
			viewBox: `0 0 ${s[0]} ${s[1]}`,
			fill: "currentColor",
			focusable: "false",
			...a ? {
				role: "img",
				"aria-label": a
			} : { "aria-hidden": !0 },
			...u,
			style: {
				width: p,
				height: p,
				flexShrink: 0,
				display: "block",
				...l
			},
			children: [c ? /* @__PURE__ */ n("defs", { children: c.map((e, t) => /* @__PURE__ */ n("linearGradient", {
				id: `${f}-${t}`,
				gradientUnits: "userSpaceOnUse",
				x1: e.p[0],
				y1: e.p[1],
				x2: e.p[2],
				y2: e.p[3],
				children: e.s.map(([e, t]) => /* @__PURE__ */ n("stop", {
					offset: e,
					style: { stopColor: t }
				}, e))
			}, t)) }) : null, o.map((e, t) => /* @__PURE__ */ n("path", {
				d: e.d,
				fill: e.g === void 0 ? void 0 : `url(#${f}-${e.g})`,
				fillRule: e.r ? "evenodd" : void 0,
				clipRule: e.r ? "evenodd" : void 0,
				opacity: e.o,
				style: e.f ? { fill: e.f } : void 0
			}, t))]
		});
	});
	return l.displayName = a, l;
}
export { a as createIcon };

//# sourceMappingURL=createIcon.js.map