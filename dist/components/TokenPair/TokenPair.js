"use client";
import { forwardRef as e } from "react";
import t from "clsx";
import n from "./TokenPair.module.css.js";
import { jsx as r } from "react/jsx-runtime";
// src/components/TokenPair/TokenPair.tsx
var i = [
	"xs",
	"sm",
	"md",
	"lg",
	"xl"
], a = e(function({ size: e = "md", className: i, children: a, ...o }, s) {
	return /* @__PURE__ */ r("span", {
		ref: s,
		className: t(n.root, n[e], i),
		...o,
		children: a
	});
});
export { a as TokenPair, i as tokenPairSizes };

//# sourceMappingURL=TokenPair.js.map