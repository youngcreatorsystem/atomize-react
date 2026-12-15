import { Fragment as e, forwardRef as t, useId as n } from "react";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
// src/assets/createArt.tsx
function a({ id: t, box: n, effects: a }) {
	return /* @__PURE__ */ i("filter", {
		id: t,
		x: -64,
		y: -64,
		width: n[0] + 128,
		height: n[1] + 128,
		filterUnits: "userSpaceOnUse",
		colorInterpolationFilters: "sRGB",
		children: [a.map((t, n) => {
			let a = `e${n}`, o = t.t === "i", s = t.s ?? 0;
			return /* @__PURE__ */ i(e, { children: [
				s ? /* @__PURE__ */ r("feMorphology", {
					in: "SourceAlpha",
					operator: (o ? s < 0 : s > 0) ? "dilate" : "erode",
					radius: Math.abs(s),
					result: `${a}a`
				}) : null,
				/* @__PURE__ */ r("feOffset", {
					in: s ? `${a}a` : "SourceAlpha",
					dx: t.x,
					dy: t.y,
					result: `${a}b`
				}),
				/* @__PURE__ */ r("feGaussianBlur", {
					in: `${a}b`,
					stdDeviation: t.b / 2,
					result: `${a}c`
				}),
				o ? /* @__PURE__ */ r("feComposite", {
					in: "SourceAlpha",
					in2: `${a}c`,
					operator: "out",
					result: `${a}c`
				}) : null,
				/* @__PURE__ */ r("feFlood", {
					style: { floodColor: t.c },
					result: `${a}d`
				}),
				/* @__PURE__ */ r("feComposite", {
					in: `${a}d`,
					in2: `${a}c`,
					operator: "in",
					result: a
				})
			] }, n);
		}), /* @__PURE__ */ i("feMerge", { children: [
			a.map((e, t) => e.t === "d" ? /* @__PURE__ */ r("feMergeNode", { in: `e${t}` }, t) : null),
			/* @__PURE__ */ r("feMergeNode", { in: "SourceGraphic" }),
			a.map((e, t) => e.t === "i" ? /* @__PURE__ */ r("feMergeNode", { in: `e${t}` }, t) : null)
		] })]
	});
}
function o(o, s, c, l = [], u = []) {
	let d = t(function({ label: t, style: o, ...d }, f) {
		let p = n();
		return /* @__PURE__ */ i("svg", {
			ref: f,
			xmlns: "http://www.w3.org/2000/svg",
			viewBox: `0 0 ${s[0]} ${s[1]}`,
			focusable: "false",
			...t ? {
				role: "img",
				"aria-label": t
			} : { "aria-hidden": !0 },
			...d,
			style: {
				display: "block",
				overflow: "visible",
				flexShrink: 0,
				...o
			},
			children: [/* @__PURE__ */ i("defs", { children: [l.map((e, t) => {
				let n = {
					id: `${p}g${t}`,
					gradientUnits: "userSpaceOnUse",
					gradientTransform: `matrix(${e.m.join(" ")})`
				}, i = e.s.map(([e, t], n) => /* @__PURE__ */ r("stop", {
					offset: e,
					style: { stopColor: t }
				}, n));
				return e.k === "r" ? /* @__PURE__ */ r("radialGradient", {
					...n,
					cx: .5,
					cy: .5,
					r: .5,
					children: i
				}, t) : /* @__PURE__ */ r("linearGradient", {
					...n,
					x1: 0,
					y1: .5,
					x2: 1,
					y2: .5,
					children: i
				}, t);
			}), c.map((e, t) => e.fx ? /* @__PURE__ */ r(a, {
				id: `${p}f${t}`,
				box: s,
				effects: e.fx
			}, t) : null)] }), c.map((t, n) => /* @__PURE__ */ r("g", {
				filter: t.fx ? `url(#${p}f${n})` : void 0,
				children: t.s.map((t, a) => {
					let o = t.i === void 0 ? void 0 : u[t.i];
					if (o) {
						let s = `${p}c${n}-${a}`;
						return /* @__PURE__ */ i(e, { children: [/* @__PURE__ */ r("clipPath", {
							id: s,
							children: /* @__PURE__ */ r("path", {
								d: t.d,
								clipRule: t.r ? "evenodd" : void 0
							})
						}), /* @__PURE__ */ r("image", {
							href: o.h,
							x: o.b[0],
							y: o.b[1],
							width: o.b[2],
							height: o.b[3],
							preserveAspectRatio: o.st ? "none" : "xMidYMid slice",
							clipPath: `url(#${s})`,
							opacity: t.o
						})] }, a);
					}
					return /* @__PURE__ */ r("path", {
						d: t.d,
						fill: t.g === void 0 ? void 0 : `url(#${p}g${t.g})`,
						fillRule: t.r ? "evenodd" : void 0,
						clipRule: t.r ? "evenodd" : void 0,
						opacity: t.o,
						style: t.f ? { fill: t.f } : void 0
					}, a);
				})
			}, n))]
		});
	});
	return d.displayName = o, Object.assign(d, { box: s });
}
export { o as createArt };

//# sourceMappingURL=createArt.js.map