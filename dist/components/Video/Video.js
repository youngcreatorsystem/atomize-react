"use client";
import { forwardRef as e, useCallback as t, useEffect as n, useRef as r, useState as i } from "react";
import a from "clsx";
import { IconPlay as o } from "../../icons/generated/icons.js";
import { IconButton as s } from "../IconButton/IconButton.js";
import c from "./Video.module.css.js";
import { jsx as l, jsxs as u } from "react/jsx-runtime";
// src/components/Video/Video.tsx
var d = ["sm", "md"], f = {
	sm: "md",
	md: "xl"
};
function p() {
	return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function m(e) {
	e.play()?.catch(() => void 0);
}
var h = e(function({ size: e = "md", autoPlay: d = !1, playing: h, onPlayingChange: g, playLabel: _ = "Play video", className: v, style: y, children: b, onPlay: x, onPause: S, onEmptied: C, ...w }, T) {
	let E = r(null), D = r(null), [O, k] = i(!1), [A, j] = i(!1), M = r(!1), N = h !== void 0, P = t((e) => {
		D.current = e, typeof T == "function" ? T(e) : T && (T.current = e);
	}, [T]);
	return n(() => {
		!d || N || p() || D.current?.paused && m(D.current);
	}, [d, N]), n(() => {
		let e = D.current;
		e && h !== void 0 && h !== A && (h ? m(e) : e.pause());
	}, [h, A]), n(() => {
		O && M.current && (M.current = !1, D.current?.focus({ preventScroll: !0 }));
	}, [O]), /* @__PURE__ */ u("div", {
		ref: E,
		className: a(c.root, c[e], v),
		style: y,
		"data-state": O ? "started" : "poster",
		children: [/* @__PURE__ */ l("video", {
			ref: P,
			className: c.video,
			controls: O,
			onPlay: (e) => {
				!O && E.current?.contains(document.activeElement) && (M.current = !0), k(!0), j(!0), x?.(e), g?.(!0);
			},
			onPause: (e) => {
				j(!1), S?.(e), g?.(!1);
			},
			onEmptied: (e) => {
				k(!1), j(!1), C?.(e);
			},
			...w,
			children: b
		}), O ? null : /* @__PURE__ */ l("div", {
			className: c.overlay,
			children: /* @__PURE__ */ l("span", {
				className: c.play,
				children: /* @__PURE__ */ l("span", {
					className: c.buttonWrap,
					children: /* @__PURE__ */ l(s, {
						variant: "neutral",
						size: f[e],
						"aria-label": _,
						onClick: () => {
							D.current && m(D.current);
						},
						children: /* @__PURE__ */ l(o, {})
					})
				})
			})
		})]
	});
});
export { h as Video, d as videoSizes };

//# sourceMappingURL=Video.js.map