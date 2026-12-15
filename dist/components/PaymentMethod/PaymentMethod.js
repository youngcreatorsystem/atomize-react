"use client";
import { forwardRef as e } from "react";
import t from "clsx";
import { paymentArt as n } from "../../assets/generated/payment.js";
import r from "./PaymentMethod.module.css.js";
import { jsx as i } from "react/jsx-runtime";
// src/components/PaymentMethod/PaymentMethod.tsx
var a = Object.keys(n), o = {
	"apple-pay": "Apple Pay",
	"g-pay": "Google Pay",
	mastercard: "Mastercard",
	visa: "Visa"
}, s = e(function({ name: e, label: a = o[e], className: s, style: c, ...l }, u) {
	let d = n[e], f = {
		"--_art-height": `${d.box[1] / 16}rem`,
		...c
	};
	return /* @__PURE__ */ i("span", {
		ref: u,
		className: t(r.root, s),
		style: f,
		"data-method": e,
		...a ? {
			role: "img",
			"aria-label": a
		} : { "aria-hidden": !0 },
		...l,
		children: /* @__PURE__ */ i(d, { className: r.art })
	});
});
export { s as PaymentMethod, o as paymentMethodLabels, a as paymentMethodNames };

//# sourceMappingURL=PaymentMethod.js.map