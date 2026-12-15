"use client";
import { forwardRef as e } from "react";
import t from "clsx";
import { KeyboardAsteriskArt as n, KeyboardEmojiArt as r, KeyboardEmojiSolidArt as i, KeyboardHashArt as a, KeyboardPlusArt as o } from "../../assets/generated/mobile.js";
import s from "./KeyboardKey.module.css.js";
import { jsx as c, jsxs as l } from "react/jsx-runtime";
// src/components/KeyboardKey/KeyboardKey.tsx
var u = [
	"default",
	"small",
	"small-blue",
	"numeric-abc",
	"symbols",
	"emoji",
	"key-emoji",
	"key-emoji-solid"
], d = {
	default: s.default,
	small: s.small,
	"small-blue": s.smallBlue,
	"numeric-abc": s.numericAbc,
	symbols: s.symbols,
	emoji: s.emoji,
	"key-emoji": s.keyEmoji,
	"key-emoji-solid": s.keyEmojiSolid
}, f = (e) => /* @__PURE__ */ c(e, { style: {
	inlineSize: `${e.box[0] / 16}rem`,
	blockSize: `${e.box[1] / 16}rem`
} }, e.displayName), p = {
	symbols: [
		f(o),
		f(n),
		f(a)
	],
	"key-emoji": f(r),
	"key-emoji-solid": f(i)
}, m = (e) => e != null && e !== !1 && e !== "", h = e(function({ variant: e = "default", secondaryText: n, className: r, children: i, ...a }, o) {
	let u = m(i) ? i : p[e];
	return /* @__PURE__ */ l("span", {
		ref: o,
		className: t(s.root, d[e], r),
		"data-variant": e,
		...a,
		children: [m(u) ? /* @__PURE__ */ c("span", {
			className: s.primary,
			children: u
		}) : null, e === "numeric-abc" && m(n) ? /* @__PURE__ */ c("span", {
			className: s.secondary,
			children: n
		}) : null]
	});
});
export { h as KeyboardKey, u as keyboardKeyVariants };

//# sourceMappingURL=KeyboardKey.js.map