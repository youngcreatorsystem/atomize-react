"use client";
import { forwardRef as e } from "react";
import t from "clsx";
import n from "./TokenWithNetwork.module.css.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
// src/components/TokenWithNetwork/TokenWithNetwork.tsx
var a = [
	"xs",
	"sm",
	"md",
	"lg",
	"xl"
], o = (e) => e != null && e !== !1 && e !== "", s = e(function({ size: e = "md", network: a, className: s, children: c, ...l }, u) {
	return /* @__PURE__ */ i("span", {
		ref: u,
		className: t(n.root, n[e], s),
		...l,
		children: [c, o(a) ? /* @__PURE__ */ r("span", {
			className: n.badge,
			children: a
		}) : null]
	});
});
export { s as TokenWithNetwork, a as tokenWithNetworkSizes };

//# sourceMappingURL=TokenWithNetwork.js.map