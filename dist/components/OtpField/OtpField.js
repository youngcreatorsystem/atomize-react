"use client";
import { Fragment as e, forwardRef as t, useEffect as n, useRef as r, useState as i } from "react";
import a from "clsx";
import { DigitInput as ee, digitInputSizes as o, digitInputSurfaces as s } from "../DigitInput/DigitInput.js";
import { FieldFrame as c, useFieldWiring as l } from "../TextField/fieldFrame.js";
import u from "./OtpField.module.css.js";
import { jsx as d, jsxs as f } from "react/jsx-runtime";
// src/components/OtpField/OtpField.tsx
var p = o, m = s, h = (e, t = 1e400) => e.replace(/\D/g, "").slice(0, t), g = (e, t) => `Digit ${e} of ${t}`, _ = t(function({ length: t = 6, value: o, defaultValue: s, onValueChange: p, onComplete: m, size: _ = "md", surface: te = "default", separator: ne = !0, invalid: v = !1, disabled: y = !1, required: b = !1, name: x, form: S, autoFocus: C = !1, autoComplete: w = "one-time-code", cellLabel: T = g, label: E, labelSupportText: re, labelIcon: ie, labelSize: ae, hint: D, hintSupportText: O, hintIcon: oe, hintSize: se, error: k, className: A, style: j, "aria-labelledby": M, "aria-describedby": N, ...P }, F) {
	let I = Math.max(1, Math.floor(t)), L = o !== void 0, [R, z] = i(() => h(s ?? "", I)), B = h(L ? o : R, I), V = Math.min(B.length, I - 1), H = l({
		hint: D,
		hintSupportText: O,
		error: k,
		describedBy: N
	}), U = E != null && E !== !1 && E !== "", W = r([]), G = r(!1), [K, q] = i(null), J = (e) => {
		let t = W.current[Math.max(0, Math.min(e, I - 1))];
		t && (G.current = !0, t.focus(), G.current = !1, t.select());
	}, Y = (e) => {
		e !== B && (L || z(e), p?.(e), e.length === I && m?.(e));
	}, X = (e, t) => {
		if (t.length >= I) {
			Y(t.slice(0, I)), J(I - 1);
			return;
		}
		let n = Math.min(e, B.length);
		Y((B.slice(0, n) + t + B.slice(n + t.length)).slice(0, I)), J(n + t.length);
	}, Z = (e) => Y(B.slice(0, e) + B.slice(e + 1)), ce = (e) => (t) => {
		let n = t.currentTarget.value, r = B[e] ?? "";
		if (n === "") {
			r && Z(e);
			return;
		}
		let i = n;
		r && i.length > 1 && h(i).length < I && (i.startsWith(r) ? i = i.slice(1) : i.endsWith(r) && (i = i.slice(0, -1)));
		let a = h(i);
		a && X(e, a);
	}, le = (e) => (t) => {
		if (!(t.altKey || t.ctrlKey || t.metaKey)) switch (t.key) {
			case "Backspace":
				t.preventDefault(), B[e] ? Z(e) : e > 0 && (Z(e - 1), J(e - 1));
				break;
			case "Delete":
				t.preventDefault(), B[e] && Z(e);
				break;
			case "ArrowLeft":
				t.preventDefault(), J(e - 1);
				break;
			case "ArrowRight":
				t.preventDefault(), J(Math.min(e + 1, V));
				break;
			case "Home":
				t.preventDefault(), J(0);
				break;
			case "End": t.preventDefault(), J(V);
		}
	}, ue = (e) => (t) => {
		t.preventDefault();
		let n = h(t.clipboardData.getData("text"));
		n && X(e, n);
	}, Q = (e) => (t) => {
		t.button !== 0 || e <= V || (t.preventDefault(), J(V));
	}, de = (e) => (t) => {
		!G.current && e > V ? J(V) : (q(e), t.currentTarget.select());
	}, fe = r(B), $ = r(() => {});
	n(() => {
		$.current = () => {
			let e = h(fe.current, I);
			e !== B && (L || z(e), p?.(e));
		};
	}), n(() => {
		let e = W.current[0]?.form;
		if (!e) return;
		let t = () => $.current();
		return e.addEventListener("reset", t), () => e.removeEventListener("reset", t);
	}, [S]);
	let pe = v || H.hasError, me = Math.ceil(I / 2), he = Math.min(K ?? V, I - 1);
	return /* @__PURE__ */ d(c, {
		wiring: H,
		label: E,
		labelSupportText: re,
		labelIcon: ie,
		labelSize: ae ?? (_ === "lg" ? "lg" : "md"),
		hint: D,
		hintSupportText: O,
		hintIcon: oe,
		hintSize: se,
		error: k,
		disabled: y,
		className: a(u[_], A),
		style: j,
		children: /* @__PURE__ */ f("div", {
			ref: F,
			role: "group",
			dir: "ltr",
			"aria-labelledby": M ?? (U ? H.labelId : void 0),
			"aria-describedby": H.describedBy,
			...P,
			className: u.code,
			children: [Array.from({ length: I }, (t, n) => /* @__PURE__ */ f(e, { children: [ne && I > 1 && n === me ? /* @__PURE__ */ d("span", {
				className: u.separator,
				"aria-hidden": "true",
				children: "-"
			}) : null, /* @__PURE__ */ d(ee, {
				ref: (e) => {
					W.current[n] = e;
				},
				id: n === 0 ? H.controlId : void 0,
				className: u.cell,
				size: _,
				surface: te,
				invalid: pe,
				value: B[n] ?? "",
				maxLength: I,
				autoComplete: n === 0 ? w : "off",
				autoFocus: C && n === V,
				tabIndex: n === he ? 0 : -1,
				disabled: y,
				required: b,
				form: S,
				"aria-label": T(n + 1, I),
				"aria-errormessage": H.errorMessage,
				onInput: ce(n),
				onKeyDown: le(n),
				onPaste: ue(n),
				onMouseDown: Q(n),
				onFocus: de(n),
				onBlur: () => q(null)
			})] }, n)), x ? /* @__PURE__ */ d("input", {
				type: "hidden",
				name: x,
				value: B,
				form: S,
				disabled: y
			}) : null]
		})
	});
});
export { _ as OtpField, p as otpFieldSizes, m as otpFieldSurfaces };

//# sourceMappingURL=OtpField.js.map