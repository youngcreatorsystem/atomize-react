"use client";
import { Fragment as e } from "react";
import t from "./Keyboard.module.css.js";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
// src/components/Keyboard/KeyboardAutocorrection.tsx
function i({ suggestions: i }) {
	return /* @__PURE__ */ n("div", {
		className: t.autocorrection,
		children: i.map((i, a) => /* @__PURE__ */ r(e, { children: [a > 0 ? /* @__PURE__ */ n("span", { className: t.divider }) : null, /* @__PURE__ */ n("span", {
			className: t.suggestion,
			children: i
		})] }, a))
	});
}
export { i as KeyboardAutocorrection };

//# sourceMappingURL=KeyboardAutocorrection.js.map