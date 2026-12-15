"use client";
import { forwardRef as e } from "react";
import t from "clsx";
import { ListItem as n } from "../ListItem/ListItem.js";
import { Wallet as r } from "../Wallet/Wallet.js";
import i from "./WalletSelection.module.css.js";
import { jsx as a } from "react/jsx-runtime";
// src/components/WalletSelection/WalletSelection.tsx
var o = e(function({ wallet: e, lead: o, children: s, action: c = "Connect", className: l, type: u = "button", ...d }, f) {
	let p = c != null && c !== !1 && c !== "";
	return /* @__PURE__ */ a(n, {
		asChild: !0,
		size: "md",
		className: t(i.root, l),
		lead: o ?? (e ? /* @__PURE__ */ a(r, { name: e }) : void 0),
		right: p ? /* @__PURE__ */ a("span", {
			className: i.action,
			children: c
		}) : void 0,
		children: /* @__PURE__ */ a("button", {
			ref: f,
			type: u,
			...d,
			children: s
		})
	});
});
export { o as WalletSelection };

//# sourceMappingURL=WalletSelection.js.map