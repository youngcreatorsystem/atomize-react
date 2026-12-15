"use client";
import { KeyboardKey as e } from "../KeyboardKey/KeyboardKey.js";
import t from "./Keyboard.module.css.js";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
// src/components/Keyboard/KeyboardSpacebar.tsx
var i = (e) => e != null && e !== !1 && e !== "";
function a({ secondKey: a, thirdKey: o }) {
	return /* @__PURE__ */ r("span", {
		className: t.spacebar,
		children: [
			/* @__PURE__ */ n(e, {
				className: t.grow,
				"data-key": "space"
			}),
			i(a) ? /* @__PURE__ */ n(e, {
				className: t.square,
				children: a
			}) : null,
			i(o) ? /* @__PURE__ */ n(e, {
				className: t.square,
				children: o
			}) : null
		]
	});
}
export { a as KeyboardSpacebar };

//# sourceMappingURL=KeyboardSpacebar.js.map